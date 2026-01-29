# Educesol School Web Application 🏫

A comprehensive web-based school management platform built with Next.js, designed to streamline educational administration and enhance collaboration between administrators, teachers, and parents.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [API Integration](#api-integration)
- [Authentication](#authentication)
- [Dashboard Features](#dashboard-features)
- [Development](#development)
- [Deployment](#deployment)
- [Testing](#testing)
- [Contributing](#contributing)
- [Support](#support)
- [License](#license)

## 🎯 Overview

Educesol School Web App is a modern, responsive web application that serves as the administrative interface for the Educesol educational ecosystem. It provides school administrators, teachers, and staff with powerful tools to manage academic operations, student data, financial transactions, and communication channels.

The application integrates seamlessly with the Educesol backend microservices architecture, providing a unified web experience for school management operations.

## ✨ Features

### 🏢 Administrative Management
- **Multi-role User Management**: Support for administrators, teachers, students, and parents
- **School Profile Management**: Comprehensive school information and settings
- **Staff Directory**: Teacher and administrator profiles with contact information
- **Academic Session Management**: Configure terms, sessions, and academic years

### 👨‍🎓 Student Management
- **Student Profiles**: Complete student information with guardian details
- **Class Organization**: Multi-class support with form teachers and class assignments
- **Student Code Generation**: Automated unique student identification codes
- **Bulk Operations**: Import/export student data and bulk updates

### 📚 Academic Management
- **Subject Management**: Curriculum tracking and teacher assignments
- **Lesson Notes**: Digital lesson planning and resource sharing
- **Assignment Management**: Create, distribute, and track assignments
- **Academic Calendar**: Term dates, holidays, and important academic events

### 📊 Results & Assessment
- **Result Management**: Comprehensive academic result tracking
- **Grade Management**: Automated grading systems with customizable scales
- **Performance Analytics**: Student progress tracking and reporting
- **Subject-wise Analysis**: Detailed performance breakdown by subject

### 💰 Financial Management
- **Fee Structure Management**: Configure school fees and payment schedules
- **Payment Processing**: Integration with payment gateways
- **Transaction History**: Complete financial transaction tracking
- **Outstanding Balance Management**: Monitor and track unpaid fees

### 🔔 Communication & Notifications
- **Multi-channel Notifications**: Email, SMS, and in-app notifications
- **Push Notifications**: Real-time updates via Expo push service
- **Announcement System**: School-wide and targeted announcements
- **Parent-Teacher Communication**: Direct messaging and updates

### 🔐 Security & Authentication
- **JWT-based Authentication**: Secure token-based login system
- **Two-Factor Authentication**: Enhanced security with 2FA support
- **Role-based Access Control**: Granular permissions for different user types
- **Password Security**: Advanced password policies and reset functionality

### 📱 Responsive Design
- **Mobile-First Approach**: Optimized for all device sizes
- **Progressive Web App**: Installable PWA with offline capabilities
- **Modern UI/UX**: Clean, intuitive interface with smooth animations
- **Accessibility**: WCAG compliant design for inclusive access

## 🛠️ Technology Stack

### Frontend Framework
- **Next.js 15.1.7**: React framework with App Router
- **React 19.0.0**: Latest React with concurrent features
- **TypeScript 5.0**: Type-safe JavaScript development

### Styling & UI
- **Tailwind CSS 3.4.1**: Utility-first CSS framework
- **Framer Motion 12.23.6**: Animation library for smooth transitions
- **Heroicons 2.2.0**: Beautiful hand-crafted SVG icons

### State Management & Data
- **React Context**: Built-in state management for authentication
- **Axios 1.10.0**: HTTP client for API communication
- **use-debounce 10.0.4**: Optimized search and input handling

### Development Tools
- **ESLint 9.0**: Code linting and quality assurance
- **PostCSS 8.0**: CSS processing and optimization
- **TypeScript Compiler**: Advanced type checking

### Build & Deployment
- **Docker**: Containerized deployment
- **Fly.io**: Cloud deployment platform
- **Next.js Build System**: Optimized production builds

## 📋 Prerequisites

Before running this application, ensure you have the following installed:

- **Node.js**: Version 18.0 or higher
- **npm/yarn/pnpm**: Package manager
- **Git**: Version control system
- **Docker**: For containerized deployment (optional)
- **Backend Services**: Educesol backend microservices running

### System Requirements
- **RAM**: Minimum 4GB, recommended 8GB
- **Storage**: 500MB free space
- **Network**: Stable internet connection for API calls

## 🚀 Installation

### 1. Clone the Repository
```bash
git clone https://github.com/your-organization/educesol-web-frontend.git
cd educesol-web-frontend/school-web-app
```

### 2. Install Dependencies
```bash
# Using npm
npm install

# Using yarn
yarn install

# Using pnpm
pnpm install
```

### 3. Environment Setup
Create a `.env.local` file in the root directory:
```env
# API Configuration
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080/api
NEXT_PUBLIC_WEBSOCKET_URL=ws://localhost:8080/ws

# Authentication
NEXT_PUBLIC_JWT_SECRET=your-jwt-secret-key
NEXT_PUBLIC_REFRESH_TOKEN_SECRET=your-refresh-token-secret

# Push Notifications (Optional)
EXPO_ACCESS_TOKEN=your-expo-access-token

# Development
NODE_ENV=development
NEXT_PUBLIC_APP_ENV=development
```

### 4. Start Development Server
```bash
# Using npm
npm run dev

# Using yarn
yarn dev

# Using pnpm
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

## ⚙️ Configuration

### Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `NEXT_PUBLIC_API_BASE_URL` | Backend API base URL | Yes | - |
| `NEXT_PUBLIC_WEBSOCKET_URL` | WebSocket URL for real-time features | No | - |
| `NEXT_PUBLIC_JWT_SECRET` | JWT signing secret | Yes | - |
| `EXPO_ACCESS_TOKEN` | Expo push notification token | No | - |
| `NODE_ENV` | Environment mode | Yes | development |

### Build Configuration

The application uses Next.js configuration with the following key settings:

```typescript
// next.config.ts
const nextConfig = {
  experimental: {
    turbo: true, // Turbopack for faster builds
  },
  images: {
    domains: ['api.educesol.com', 'localhost'],
  },
  eslint: {
    ignoreDuringBuilds: false,
  },
};

export default nextConfig;
```

### Switching Between Local and Remote Backend

The application supports switching between local and remote backend APIs:

1. **Copy the example file:**
```bash
   cp .env.example .env.local
```

2. **Edit `.env.local` and set:**
   - `NEXT_PUBLIC_USE_REMOTE=false` - Use local backend (http://localhost:8080)
   - `NEXT_PUBLIC_USE_REMOTE=true` - Use remote backend (https://api.educesol.com)

3. **Restart the development server:**
```bash
   npm run dev
```

### Tailwind Configuration

Custom Tailwind configuration for Educesol branding:

```typescript
// tailwind.config.ts
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#1f2937',
        secondary: '#3b82f6',
        accent: '#10b981',
      },
      fontFamily: {
        sans: ['var(--font-poppins)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
```

## 💻 Usage

### First-Time Setup

1. **Access the Application**: Navigate to `http://localhost:3000`
2. **Administrator Registration**: Create the first admin account
3. **School Configuration**: Set up school profile and basic settings
4. **User Onboarding**: Add teachers, students, and parents

### Daily Operations

#### For Administrators
1. **Dashboard Overview**: Monitor school statistics and activities
2. **User Management**: Add/edit teachers, students, and staff
3. **Academic Setup**: Configure classes, subjects, and sessions
4. **Financial Management**: Set up fees and monitor payments

#### For Teachers
1. **Class Management**: View assigned classes and students
2. **Lesson Planning**: Create and share lesson notes
3. **Assignment Creation**: Design and distribute assignments
4. **Result Entry**: Record and manage student assessments

#### For Students/Parents
1. **Academic Tracking**: View grades, assignments, and progress
2. **Fee Management**: Monitor payments and outstanding balances
3. **Communication**: Receive notifications and announcements

## 📁 Project Structure

```
school-web-app/
├── app/                          # Next.js App Router
│   ├── (overview)/              # Dashboard overview page
│   ├── auth/                     # Authentication pages
│   │   ├── login/               # Login page
│   │   ├── forgot-password/     # Password reset
│   │   └── two-factor/          # 2FA verification
│   ├── dashboard/               # Main dashboard
│   │   ├── admin/              # Admin management
│   │   ├── classes/            # Class management
│   │   ├── fees/               # Fee management
│   │   ├── notifications/      # Notification center
│   │   ├── payment/            # Payment processing
│   │   ├── profile/            # User profiles
│   │   ├── result/             # Academic results
│   │   ├── subjects/           # Subject management
│   │   ├── teacher/            # Teacher dashboard
│   │   └── users/              # User management
│   ├── constants/               # Application constants
│   │   ├── classes.ts          # Class configurations
│   │   └── sessions.ts         # Academic sessions
│   ├── contexts/                # React contexts
│   │   └── AuthContext.tsx     # Authentication context
│   ├── lib/                     # Utility libraries
│   ├── ui/                      # UI components
│   │   ├── Auth/               # Authentication components
│   │   ├── dashboard/          # Dashboard components
│   │   ├── Home/               # Landing page
│   │   └── fonts.ts            # Font configurations
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout
│   ├── loading.tsx             # Loading component
│   └── page.tsx                # Home page
├── public/                      # Static assets
├── .env.example                 # Environment template
├── docker-compose.yml           # Docker configuration
├── Dockerfile                   # Docker build file
├── eslint.config.mjs           # ESLint configuration
├── fly.toml                    # Fly.io deployment
├── next.config.ts              # Next.js configuration
├── package.json                # Dependencies
├── tailwind.config.ts          # Tailwind configuration
└── tsconfig.json               # TypeScript configuration
```

## 🔗 API Integration

The application integrates with Educesol backend microservices:

### Service Endpoints

| Service | Base URL | Purpose |
|---------|----------|---------|
| API Gateway | `/api` | Request routing and authentication |
| Auth Service | `/api/auth*` | User authentication and authorization |
| User Service | `/api/users*` | User profile management |
| School Service | `/api/schools*` | Academic data and operations |
| Notification Service | `/api/notifications*` | Communication and alerts |
| Payment Service | `/api/payment*` | Financial transactions |

### Key API Features

- **RESTful Design**: Standard HTTP methods and status codes
- **JWT Authentication**: Bearer token-based security
- **Rate Limiting**: API protection against abuse
- **Caching**: Redis-backed response caching
- **Real-time Updates**: WebSocket integration for live data

## 🔐 Authentication

### Authentication Flow

1. **Login**: Username/password authentication
2. **Token Generation**: JWT access and refresh tokens
3. **Session Management**: Secure token storage and renewal
4. **Two-Factor Authentication**: Optional 2FA for enhanced security

### Security Features

- **Password Hashing**: bcrypt-based password security
- **Token Expiration**: Automatic token refresh and expiration
- **Session Monitoring**: Active session tracking and management
- **Security Logging**: Comprehensive audit trails

## 📊 Dashboard Features

### Overview Dashboard
- **Key Metrics**: Student count, teacher count, revenue statistics
- **Recent Activities**: Latest system activities and updates
- **Quick Actions**: Fast access to common tasks
- **Charts & Graphs**: Visual data representation

### Administrative Features
- **User Management**: CRUD operations for all user types
- **System Configuration**: School settings and preferences
- **Data Import/Export**: Bulk data operations
- **Audit Logs**: System activity monitoring

### Academic Features
- **Curriculum Management**: Subject and syllabus management
- **Class Organization**: Student-class assignments
- **Assessment Tools**: Quiz and exam management
- **Progress Tracking**: Student performance analytics

### Financial Features
- **Fee Configuration**: Dynamic fee structure setup
- **Payment Gateway Integration**: Secure payment processing
- **Invoice Generation**: Automated billing system
- **Financial Reporting**: Revenue and expense tracking

## 🧪 Development

### Development Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint

# Type checking
npm run type-check
```

### Code Quality

- **ESLint**: Automated code linting and formatting
- **TypeScript**: Strict type checking
- **Pre-commit Hooks**: Code quality enforcement
- **Testing**: Unit and integration test coverage

### Development Guidelines

1. **Component Structure**: Modular, reusable components
2. **State Management**: Context API for global state
3. **Error Handling**: Comprehensive error boundaries
4. **Performance**: Optimized rendering and lazy loading

## 🚀 Deployment

### Production Build

```bash
# Create production build
npm run build

# Start production server
npm start
```

### Docker Deployment

```bash
# Build Docker image
docker build -t educesol-school-web .

# Run container
docker run -p 3000:3000 educesol-school-web
```

### Fly.io Deployment

```bash
# Deploy to Fly.io
fly deploy
```

### Environment Setup for Production

```env
# Production Environment Variables
NEXT_PUBLIC_API_BASE_URL=https://api.educesol.com
NEXT_PUBLIC_WEBSOCKET_URL=wss://api.educesol.com/ws
NEXT_PUBLIC_APP_ENV=production
NODE_ENV=production
```

## 🧪 Testing

### Testing Framework

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run specific test file
npm test -- path/to/test/file
```

### Test Categories

- **Unit Tests**: Component and utility function testing
- **Integration Tests**: API integration and workflow testing
- **E2E Tests**: End-to-end user journey testing
- **Performance Tests**: Load and stress testing

## 🤝 Contributing

We welcome contributions to the Educesol School Web App! Please follow these guidelines:

### Development Workflow

1. **Fork the Repository**: Create your own fork
2. **Create Feature Branch**: `git checkout -b feature/your-feature-name`
3. **Make Changes**: Implement your feature or fix
4. **Add Tests**: Ensure adequate test coverage
5. **Commit Changes**: Use descriptive commit messages
6. **Push Branch**: Push to your forked repository
7. **Create Pull Request**: Submit PR with detailed description

### Code Standards

- **TypeScript**: Strict typing for all components
- **ESLint**: Follow established linting rules
- **Component Naming**: PascalCase for components
- **File Naming**: kebab-case for files
- **Commit Messages**: Conventional commit format

### Pull Request Guidelines

- **Title**: Clear, descriptive title
- **Description**: Detailed explanation of changes
- **Screenshots**: UI changes with before/after screenshots
- **Testing**: Instructions for testing the changes
- **Breaking Changes**: Clearly marked if any

## 🆘 Support

### Documentation
- [API Documentation](./docs/api.md)
- [User Guide](./docs/user-guide.md)
- [Developer Guide](./docs/developer-guide.md)

### Getting Help
- **Issues**: [GitHub Issues](https://github.com/your-organization/educesol-web-frontend/issues)
- **Discussions**: [GitHub Discussions](https://github.com/your-organization/educesol-web-frontend/discussions)
- **Email**: support@educesol.com

### Community
- **Slack**: Join our [Slack community](https://educesol.slack.com)
- **Forum**: [Community Forum](https://forum.educesol.com)
- **Newsletter**: Subscribe for updates and tips

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**Educesol School Web App** - Empowering Education Through Technology 🏫✨

For more information, visit [educesol.com](https://educesol.com) or contact our support team.
