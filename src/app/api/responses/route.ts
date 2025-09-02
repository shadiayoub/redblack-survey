import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import connectDB from '@/lib/mongodb';
import Response from '@/lib/models/Response';
import Survey from '@/lib/models/Survey';

// POST /api/responses - Submit survey response
export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'No token provided' },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7);
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any;

    const { surveyId, answers } = await request.json();

    if (!surveyId || !answers || !Array.isArray(answers)) {
      return NextResponse.json(
        { error: 'Survey ID and answers array are required' },
        { status: 400 }
      );
    }

    await connectDB();

    // Check if survey exists and is active
    const survey = await Survey.findById(surveyId);
    if (!survey) {
      return NextResponse.json(
        { error: 'Survey not found' },
        { status: 404 }
      );
    }

    if (!survey.isActive) {
      return NextResponse.json(
        { error: 'Survey is not active' },
        { status: 400 }
      );
    }

    // Check if user has already submitted a response for this survey
    const existingResponse = await Response.findOne({
      userId: decoded.userId,
      surveyId,
    });

    if (existingResponse) {
      return NextResponse.json(
        { error: 'Response already submitted for this survey' },
        { status: 409 }
      );
    }

    // Validate that all required questions are answered
    const requiredQuestions = survey.questions.filter(q => q.required);
    const answeredQuestionIds = answers.map(a => a.questionId);
    
    for (const question of requiredQuestions) {
      if (!answeredQuestionIds.includes(question._id.toString())) {
        return NextResponse.json(
          { error: `Required question "${question.question}" is not answered` },
          { status: 400 }
        );
      }
    }

    // Create response
    const response = new Response({
      userId: decoded.userId,
      surveyId,
      answers,
    });

    await response.save();

    return NextResponse.json({
      message: 'Response submitted successfully',
      response,
    }, { status: 201 });
  } catch (error) {
    console.error('Failed to submit response:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// GET /api/responses - Get user's responses (admin can get all)
export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'No token provided' },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7);
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any;

    await connectDB();

    let responses;
    if (decoded.role === 'admin') {
      // Admin can see all responses
      responses = await Response.find()
        .populate('userId', 'name email')
        .populate('surveyId', 'title');
    } else {
      // Regular users can only see their own responses
      responses = await Response.find({ userId: decoded.userId })
        .populate('surveyId', 'title');
    }

    return NextResponse.json({ responses });
  } catch (error) {
    console.error('Failed to fetch responses:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
