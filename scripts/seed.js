const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/survey_app');

// Import models
const User = require('../src/lib/models/User');
const Survey = require('../src/lib/models/Survey');
const SurveyAssignment = require('../src/lib/models/SurveyAssignment');

async function seed() {
  try {
    console.log('🌱 Starting database seed...');

    // Clear existing data
    await User.deleteMany({});
    await Survey.deleteMany({});
    await SurveyAssignment.deleteMany({});

    console.log('🗑️  Cleared existing data');

    // Create admin user
    const adminPassword = await bcrypt.hash('admin123', 10);
    const adminUser = new User({
      name: 'Admin User',
      email: 'admin@surveyapp.com',
      password: adminPassword,
      role: 'admin',
    });
    await adminUser.save();
    console.log('👑 Created admin user: admin@surveyapp.com / admin123');

    // Create regular user
    const userPassword = await bcrypt.hash('user123', 10);
    const regularUser = new User({
      name: 'John Doe',
      email: 'user@surveyapp.com',
      password: userPassword,
      role: 'user',
    });
    await regularUser.save();
    console.log('👤 Created regular user: user@surveyapp.com / user123');

    // Create sample survey
    const sampleSurvey = new Survey({
      title: 'Employee Satisfaction Survey',
      description: 'Help us understand how to improve the workplace environment',
      questions: [
        {
          type: 'multiple-choice',
          question: 'How satisfied are you with your current role?',
          options: ['Very Satisfied', 'Satisfied', 'Neutral', 'Dissatisfied', 'Very Dissatisfied'],
          required: true,
          order: 1,
        },
        {
          type: 'text',
          question: 'What would you like to see improved in the workplace?',
          required: false,
          order: 2,
        },
        {
          type: 'rating',
          question: 'Rate the work-life balance (1-5)',
          options: ['1', '2', '3', '4', '5'],
          required: true,
          order: 3,
        },
        {
          type: 'checkbox',
          question: 'Which benefits are most important to you?',
          options: ['Health Insurance', 'Flexible Hours', 'Remote Work', 'Professional Development', 'Team Events'],
          required: true,
          order: 4,
        },
      ],
      createdBy: adminUser._id,
      isActive: true,
    });
    await sampleSurvey.save();
    console.log('📊 Created sample survey: Employee Satisfaction Survey');

    // Assign survey to regular user
    const assignment = new SurveyAssignment({
      userId: regularUser._id,
      surveyId: sampleSurvey._id,
      status: 'assigned',
    });
    await assignment.save();
    console.log('📋 Assigned survey to regular user');

    console.log('✅ Database seeding completed successfully!');
    console.log('\n📝 Login Credentials:');
    console.log('Admin: admin@surveyapp.com / admin123');
    console.log('User: user@surveyapp.com / user123');

  } catch (error) {
    console.error('❌ Seeding failed:', error);
  } finally {
    mongoose.connection.close();
  }
}

seed();
