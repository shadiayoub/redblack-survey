import mongoose from 'mongoose';

const surveyAssignmentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  surveyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Survey',
    required: true,
  },
  assignedAt: {
    type: Date,
    default: Date.now,
  },
  completedAt: Date,
  status: {
    type: String,
    enum: ['assigned', 'in-progress', 'completed'],
    default: 'assigned',
  },
}, {
  timestamps: true,
});

// Compound index to ensure unique user-survey assignments
surveyAssignmentSchema.index({ userId: 1, surveyId: 1 }, { unique: true });

export default mongoose.models.SurveyAssignment || mongoose.model('SurveyAssignment', surveyAssignmentSchema);
