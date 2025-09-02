# Survey Application

A comprehensive survey management platform built with Next.js, MongoDB, and Tailwind CSS. The application provides both admin and user interfaces for creating, managing, and taking surveys.

## Features

### Admin Panel
- **Survey Management**: Create, edit, and delete surveys with multiple question types
- **User Management**: Add, edit, and remove users from the system
- **Survey Assignment**: Assign surveys to specific users
- **Analytics**: View survey responses and completion rates

### User Dashboard
- **Survey List**: View assigned surveys with completion status
- **Survey Taking**: Interactive survey interface with various question types
- **Progress Tracking**: Monitor survey completion status
- **Response History**: View previously completed surveys

### Survey Types Supported
- Multiple Choice Questions
- Text Input Questions
- Rating Questions (1-5 scale)
- Checkbox Questions (multiple selections)

## Tech Stack

- **Frontend**: Next.js 14 with App Router, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, MongoDB with Mongoose
- **Authentication**: JWT-based authentication system
- **State Management**: React Context + Hooks
- **UI Components**: Lucide React icons, custom components

## Prerequisites

- Node.js 18+ 
- MongoDB (local or cloud instance)
- pnpm (recommended) or npm

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd survey
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Environment Setup**
   Create a `.env.local` file in the root directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/survey_app
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   NEXTAUTH_SECRET=your-nextauth-secret-key
   NEXTAUTH_URL=http://localhost:3000
   ```

4. **Database Setup**
   - Ensure MongoDB is running
   - The application will automatically create the database and collections

5. **Seed the Database** (Optional)
   ```bash
   node scripts/seed.js
   ```
   This creates sample data including:
   - Admin user: `admin@surveyapp.com` / `admin123`
   - Regular user: `user@surveyapp.com` / `user123`
   - Sample survey with various question types

## Running the Application

1. **Development Mode**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

2. **Build for Production**
   ```bash
   pnpm build
   pnpm start
   ```

3. **Access the Application**
   - Main app: http://localhost:3000
   - Admin panel: http://localhost:3000/admin
   - User dashboard: http://localhost:3000/dashboard

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── admin/             # Admin panel pages
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # User dashboard
│   └── api/               # API endpoints
├── components/             # Reusable UI components
├── contexts/               # React contexts
├── lib/                    # Database models and utilities
├── types/                  # TypeScript type definitions
└── hooks/                  # Custom React hooks
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user info

### Surveys
- `GET /api/surveys` - List all surveys (admin only)
- `POST /api/surveys` - Create new survey (admin only)
- `GET /api/surveys/assignments` - Get user's assigned surveys

### Users
- `GET /api/users` - List all users (admin only)
- `POST /api/users` - Create new user (admin only)

### Survey Assignments
- `POST /api/surveys/assignments` - Assign survey to user (admin only)

## Usage

### For Admins
1. Login with admin credentials
2. Access the admin panel at `/admin`
3. Create surveys with various question types
4. Add users to the system
5. Assign surveys to specific users
6. Monitor survey responses and completion rates

### For Users
1. Login with user credentials
2. Access the dashboard at `/dashboard`
3. View assigned surveys
4. Complete surveys with the interactive interface
5. Track progress and view completion status

## Future Enhancements

### Web3 Integration (Planned)
- **Admin Authentication**: Wallet-based admin access
- **Smart Contract Verification**: Survey creation with blockchain verification
- **Decentralized Storage**: Survey responses stored on IPFS
- **Token-gated Surveys**: Surveys accessible only with specific tokens

### Additional Features
- **Advanced Analytics**: Charts, graphs, and insights
- **Survey Templates**: Pre-built survey templates
- **Conditional Logic**: Dynamic question flow based on answers
- **Export Options**: CSV, PDF, and API exports
- **Real-time Collaboration**: Multiple admins working simultaneously

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository or contact the development team.

---

**Note**: This is a development version. For production use, ensure proper security measures, environment variables, and database configurations are in place.
