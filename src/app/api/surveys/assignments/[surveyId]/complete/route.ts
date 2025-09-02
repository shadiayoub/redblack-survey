import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import connectDB from '@/lib/mongodb';
import SurveyAssignment from '@/lib/models/SurveyAssignment';

// PUT /api/surveys/assignments/[surveyId]/complete - Mark assignment as completed
export async function PUT(
  request: NextRequest,
  { params }: { params: { surveyId: string } }
) {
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

    // Find and update the assignment
    const assignment = await SurveyAssignment.findOneAndUpdate(
      {
        userId: decoded.userId,
        surveyId: params.surveyId,
      },
      {
        status: 'completed',
        completedAt: new Date(),
      },
      { new: true }
    );

    if (!assignment) {
      return NextResponse.json(
        { error: 'Assignment not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: 'Assignment marked as completed',
      assignment,
    });
  } catch (error) {
    console.error('Failed to complete assignment:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
