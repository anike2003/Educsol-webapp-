# Educesol Backend Microservices - Complete API Endpoints Reference

## Overview
This document contains a comprehensive list of all API endpoints across all Educesol backend microservices.

**Total Endpoints Count:**
- **Auth Service**: 10 endpoints
- **Notification Service**: 1 endpoint
- **Payment Service**: 16 endpoints
- **School Service**: 30+ endpoints (including 20+ custom actions)
- **User Service**: 10+ endpoints (including 4 custom actions)
- **Grand Total**: 67+ endpoints

## Service Architecture
- **API Gateway**: Express Gateway (Port 8080) - Routes and load balancing
- **Auth Service**: Node.js/Express (Port 4042) - Authentication & authorization
- **Notification Service**: Node.js/Hono (Port 4041) - Notification management
- **Payment Service**: Go/Gin (Port 4040) - Payment processing & transactions
- **School Service**: Django/DRF (Port 4044) - School data management
- **User Service**: Django/DRF (Port 4043) - User management

## API Gateway Routes
The API Gateway routes requests to different services based on path prefixes:
- `/api/auth*` → auth-service (Port 4042)
- `/api/users*` → user-service (Port 4043)
- `/api/notifications*` → notification-service (Port 4041)
- `/api/schools*` → school-service (Port 4044)
- `/api/payment*` → payment-service (Port 4040)

---

## 1. Auth Service (Port 4042)
**Base Path:** `/api/auth`

### Authentication Endpoints
- `POST /api/auth/signup` - User registration
- `POST /api/auth/signin` - User login
- `POST /api/auth/token` - Token renewal
- `POST /api/auth/logout` - User logout

### Password Management
- `POST /api/auth/reset-password/request` - Request password reset
- `POST /api/auth/reset-password/verify` - Verify reset code
- `POST /api/auth/reset-password/confirm` - Confirm password reset
- `POST /api/auth/change-password` - Change password

### History & Audit
- `GET /api/auth/histories` - Get login histories
- `GET /api/auth/histories/:id` - Get user login histories

---

## 2. Notification Service (Port 4041)
**Base Path:** `/api/notifications`

### Notification Management
- `POST /api/notifications/` - Create notification

---

## 3. Payment Service (Port 4040)
**Base Path:** `/api/payment`

### Account Management
- `GET /api/payment/accounts/` - Get all virtual accounts
- `POST /api/payment/accounts/` - Create account
- `GET /api/payment/accounts/user` - Get user account

### Payment Operations
- `POST /api/payment/payments/` - Create payment
- `GET /api/payment/payments/:id` - Get single payment
- `GET /api/payment/payments/` - Get all payments
- `GET /api/payment/payments/users/school` - Get payments for school
- `GET /api/payment/payments/users/guardian` - Get user payments
- `GET /api/payment/payments/users/student/:id` - Get student payments

### Transaction Management
- `POST /api/payment/transactions/webhook` - Transaction webhook
- `GET /api/payment/transactions/` - Fetch all transactions
- `GET /api/payment/transactions/account/user` - Fetch user transactions
- `GET /api/payment/transactions/:id` - Fetch transaction by ID

### School Account Management
- `POST /api/payment/school_accounts/` - Create school account
- `PATCH /api/payment/school_accounts/:id` - Update school account
- `GET /api/payment/school_accounts/:id` - Get account by ID
- `GET /api/payment/school_accounts/school/account` - Get school account

---

## 4. School Service (Port 4044)
**Base Path:** `/api/schools`

### Health Check
- `GET /api/schools/health/` - Health check

### Core Academic Entities (All support full CRUD operations)
- `/api/schools/terms/` - Terms management
- `/api/schools/school-information/` - School information
- `/api/schools/fees/` - Fees management
- `/api/schools/classes/` - Classes management
- `/api/schools/subjects/` - Subjects management
  - `GET /api/schools/subjects/filter-by-class-level/` - Filter subjects by class level
- `/api/schools/results/` - Results management
  - `GET /api/schools/results/filter-by-class-and-term/` - Filter results by class and term
  - `GET /api/schools/results/filter-by-student-name/` - Filter results by student name
- `/api/schools/result-subjects/` - Result subjects
- `/api/schools/schools/` - Schools management
- `/api/schools/assignments/` - Assignments management
  - `GET /api/schools/assignments/filter-by-class-and-term/` - Filter assignments by class and term
  - `GET /api/schools/assignments/filter-by-student/` - Filter assignments by student
  - `GET /api/schools/assignments/filter-submitted-by-student/` - Filter submitted assignments by student
  - `GET /api/schools/assignments/filter-submitted-by-class-and-term/` - Filter submitted assignments by class and term

### Cache Management
- `/api/schools/students_cache/` - Students cache
  - `GET /api/schools/students_cache/{id}/teacher-classes/` - Get student's teacher classes
  - `GET /api/schools/students_cache/{id}/subjects-count/` - Get student's subjects count
  - `GET /api/schools/students_cache/{id}/teachers-count/` - Get student's teachers count
  - `GET /api/schools/students_cache/{id}/subjects-with-teachers/` - Get student's subjects with teachers
  - `GET /api/schools/students_cache/{id}/assignments/` - Get student's assignments
  - `GET /api/schools/students_cache/{id}/results/{term_id}/` - Get student's results for specific term
  - `GET /api/schools/students_cache/{id}/full-details/` - Get student's full details
  - `GET /api/schools/students_cache/{id}/guardians/` - Get student's guardians
  - `GET /api/schools/students_cache/{id}/school-details/` - Get student's school details
  - `GET /api/schools/students_cache/{id}/fees/` - Get student's fees
  - `GET /api/schools/students_cache/{id}/payments/` - Get student's payment summary
  - `GET /api/schools/students_cache/{id}/terms/` - Get student's school terms
- `/api/schools/teachers_cache/` - Teachers cache
- `/api/schools/users_cache/` - Users cache
- `/api/schools/admins_cache/` - Admins cache
- `/api/schools/data_sync_log/` - Data sync log

### API Documentation
- `GET /api/schools/api/schema/` - API schema (OpenAPI)
- `GET /api/schools/api/docs/` - Swagger UI
- `GET /api/schools/api/docs/redoc/` - ReDoc documentation

---

## 5. User Service (Port 4043)
**Base Path:** `/api/users`

### User Management (All support full CRUD operations)
- `/api/users/users/` - Users management
  - `GET /api/users/users/user_count/{school_id}/` - Get user counts for school
- `/api/users/students/` - Students management
- `/api/users/teachers/` - Teachers management
- `/api/users/admins/` - Admins management
- `/api/users/guardians/` - Guardians management
  - `POST /api/users/guardians/{id}/link-student/` - Link guardian to student
  - `GET /api/users/guardians/my-students/` - Get authenticated guardian's students
  - `GET /api/users/guardians/test-students/` - Test endpoint for students (no auth)
- `/api/users/school_cache/` - School cache

### Auth Coordination
- `POST /api/auth-request/create-user/` - Create user account
- `GET /api/auth-request/user/<uuid:user_id>/` - Get user account
- `GET /api/auth-request/health/` - Health check

### API Documentation
- `GET /api/users/api/schema/` - API schema (OpenAPI)
- `GET /api/users/api/docs/swagger/` - Swagger UI
- `GET /api/users/api/docs/redoc/` - ReDoc documentation

---

## Standard CRUD Operations
For Django REST Framework services (School & User), standard endpoints include:
- `GET /resource/` - List all items
- `POST /resource/` - Create new item
- `GET /resource/{id}/` - Retrieve specific item
- `PUT /resource/{id}/` - Update specific item (full update)
- `PATCH /resource/{id}/` - Partial update specific item
- `DELETE /resource/{id}/` - Delete specific item

## Authentication & Authorization
- Most endpoints require authentication
- Payment service uses custom middleware for role-based access
- Auth service endpoints have varying permission requirements
- API Gateway provides CORS and rate limiting

## Data Formats
- All services accept and return JSON
- File uploads supported where applicable
- Standard HTTP status codes used
- Error responses include descriptive messages

## Development Notes
- Services run in Docker containers
- API Gateway handles load balancing and routing
- Database connections are service-specific
- Redis/MongoDB used for caching and notifications
- PostgreSQL used for relational data

---
*Last updated: December 11, 2025*
*Generated from source code analysis of all microservices*
