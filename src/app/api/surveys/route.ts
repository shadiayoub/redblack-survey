import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import connectDB from '@/lib/mongodb';
import Survey from '@/lib/models/Survey';

// GET /api/surveys - List all surveys (admin only)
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

    if (decoded.role !== 'admin') {
      return NextResponse.json(
        { error: 'Admin access required' },
        { status: 403 }
      );
    }

    await connectDB();
    const surveys = await Survey.find().populate('createdBy', 'name email');

    return NextResponse.json({ surveys });
  } catch (error) {
    console.error('Failed to fetch surveys:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/surveys - Create a new survey (admin only)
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

    const { title, description, questions, isActive, startDate, endDate } = await request.json();

    if (!title || !description || !questions || !Array.isArray(questions)) {
      return NextResponse.json(
        { error: 'Title, description, and questions array are required' },
        { status: 400 }
      );
    }

    await connectDB();

    const survey = new Survey({
      title,
      description,
      questions: questions.map((q: any, index: number) => ({
        ...q,
        order: index + 1,
      })),
      createdBy: decoded.userId,
      isActive: isActive ?? true,
      startDate,
      endDate,
    });

    await survey.save();

    return NextResponse.json({
      message: 'Survey created successfully',
      survey,
    }, { status: 201 });
  } catch (error) {
    console.error('Failed to create survey:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
