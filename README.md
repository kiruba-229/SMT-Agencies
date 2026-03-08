# SMT Agencies Platform

This is a comprehensive agency management platform developed for SMT agencies in collaboration with Nestle. The application provides tools for managing agents, products, orders, sales tracking, inventory, compliance, and import/export functionalities.

## Project Structure

```
consultancy_project/
├── frontend/
│   └── SMT-Academic-Consultancy-Frontend/
│       ├── src/
│       │   ├── components/
│       │   │   ├── common/
│       │   │   ├── dashboard/
│       │   │   ├── sales/
│       │   │   └── import-export/
│       │   ├── pages/
│       │   │   ├── dashboard/
│       │   │   ├── sales/
│       │   │   ├── import-export/
│       │   │   ├── AcademicServicesPage.jsx
│       │   │   ├── StudentsPage.jsx
│       │   │   └── CoursesPage.jsx
│       │   ├── hooks/
│       │   ├── services/
│       │   ├── contexts/
│       │   ├── styles/
│       │   └── utils/
│       ├── package.json
│       └── ...
└── backend/
    ├── controllers/
    ├── models/
    │   ├── User.js
    │   ├── Student.js
    │   └── Sales.js
    ├── routes/
    │   ├── auth.js
    │   ├── students.js
    │   ├── courses.js
    │   ├── services.js
    │   └── sales.js
    ├── middleware/
    ├── services/
    ├── config/
    ├── utils/
    ├── server.js
    ├── package.json
    └── .env
```

## Features

### Frontend (React)
- **Dashboard**: Overview of key metrics and quick actions
- **Sales Tracking**: Monitor and manage sales with filtering and search
- **Import/Export**: Data import/export functionality with drag-and-drop interface
- **Product Management**: Manage Nestlé food products
- **Agent Management**: Manage partner agents
- **Training Programs**: Organize and manage training programs
- **Inventory Management**: Track product inventory levels
- **Order Management**: Handle orders from agents
- **Performance Analytics**: Track agent and product performance
- **Compliance Tracking**: Monitor food safety and regulatory compliance
- **Responsive Design**: Works on desktop and mobile devices

### Backend (Node.js/Express/MongoDB)
- **Authentication System**: JWT-based user authentication
- **Agent Management**: CRUD operations for agent records
- **Product Management**: Manage product catalog
- **Sales Tracking**: Comprehensive sales management with status tracking
- **Database Integration**: MongoDB for persistent data storage
- **RESTful APIs**: Well-structured API endpoints

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or cloud service)
- npm or yarn

### Frontend Setup
1. Navigate to the frontend directory:
   ```
   cd frontend/SMT-Academic-Consultancy-Frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm run dev
   ```

### Backend Setup
1. Navigate to the backend directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file in the backend directory (sample provided in the project):
   ```
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/smt-nestle-db
   JWT_SECRET=smt_nestle_secret_key
   JWT_EXPIRE=30d
   BCRYPT_ROUNDS=12
   ```

4. Start the server:
   ```
   npm run dev
   ```

## Technology Stack

### Frontend
- React (with Hooks)
- React Router DOM (Navigation)
- TanStack Query (Data fetching and caching)
- Styled Components (Styling)
- Vite (Build tool)

### Backend
- Node.js
- Express.js
- MongoDB (Database)
- Mongoose (ODM)
- JWT (Authentication)
- Bcrypt (Password hashing)

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile

### Students
- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get a specific student
- `POST /api/students` - Create a new student
- `PUT /api/students/:id` - Update a student
- `DELETE /api/students/:id` - Delete a student

### Sales
- `GET /api/sales` - Get all sales
- `GET /api/sales/:id` - Get a specific sale
- `POST /api/sales` - Create a new sale
- `PUT /api/sales/:id` - Update a sale
- `DELETE /api/sales/:id` - Delete a sale

## Key Benefits for SMT Agency & Nestle Collaboration

1. **Efficient Student Management**: Centralized platform to track student information
2. **Sales Tracking**: Monitor revenue and sales performance
3. **Data Import/Export**: Easy data migration and reporting
4. **Academic Services**: Streamlined service offering management
5. **Scalability**: Designed to grow with business needs

## Development Guidelines

- Use descriptive variable and function names
- Write modular, reusable components
- Follow consistent code formatting
- Include error handling in all API calls
- Validate inputs on both frontend and backend
- Document significant code changes

## Future Enhancements

- Advanced reporting and analytics
- Email notification system
- Payment gateway integration
- Mobile application development
- Advanced user role management
- Integration with external academic systems