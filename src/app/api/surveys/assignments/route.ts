import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import connectDB from '@/lib/mongodb';
import SurveyAssignment from '@/lib/models/SurveyAssignment';
import Survey from '@/lib/models/Survey';

// GET /api/surveys/assignments - Get user's survey assignments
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

    // Get user's survey assignments
    const assignments = await SurveyAssignment.find({ userId: decoded.userId })
      .populate({
        path: 'surveyId',
        select: 'title description questions isActive',
      });

    // Filter out inactive surveys
    const activeAssignments = assignments.filter(
      (assignment: any) => assignment.surveyId && assignment.surveyId.isActive
    );

    return NextResponse.json({ assignments: activeAssignments });
  } catch (error) {
    console.error('Failed to fetch assignments:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/surveys/assignments - Assign survey to user (admin only)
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

    if (decoded.role !== 'admin') {
      return NextResponse.json(
        { error: 'Admin access required' },
        { status: 403 }
      );
    }

    const { userId, surveyId } = await request.json();

    if (!userId || !surveyId) {
      return NextResponse.json(
        { error: 'User ID and Survey ID are required' },
        { status: 400 }
      );
    }

    await connectDB();

    // Check if assignment already exists
    const existingAssignment = await SurveyAssignment.findOne({
      userId,
      surveyId,
    });

    if (existingAssignment) {
      return NextResponse.json(
        { error: 'Survey already assigned to this user' },
        { status: 409 }
      );
    }

    const assignment = new SurveyAssignment({
      userId,
      surveyId,
      status: 'assigned',
    });

    await assignment.save();

    return NextResponse.json({
      message: 'Survey assigned successfully',
      assignment,
    }, { status: 201 });
  } catch (error) {
    console.error('Failed to assign survey:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
