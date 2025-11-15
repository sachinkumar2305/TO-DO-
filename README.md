# Todo List Application

A full-stack todo application that lets you manage your daily tasks. Sign up, create todos, mark them complete, and organize your work. Built with React and Node.js.

## What You Can Do

### Account Management
- Create a new account with your email
- Login to access your todos
- Reset your password if you forget it
- Stay logged in across browser sessions

### Todo Management  
- Create a new todo with a title and optional notes
- See all your todos in a clean list
- Edit a todo's title or description anytime
- Mark todos as done with a simple checkbox
- Delete todos you no longer need
- Quick view of how many todos you have vs. what's done

## How It's Built

### Backend (Node.js)
- Express.js handles the API
- MongoDB stores your data
- Password protection with bcryptjs
- JWT tokens for secure login
- Email reset support ready to use
- All errors are tracked and logged

### Frontend (React)
- React Router handles navigation
- Zustand keeps your auth and todo data
- React Query manages data from the API
- React Hook Form handles all the forms
- Zod validates your form inputs
- Axios talks to the backend API

## Getting Started

### Requirements
- Node.js (version 16+)
- A free MongoDB Atlas account
- npm or yarn installed

### Installation

**1. Set up the backend**

```bash
cd backend
npm install
```

Create a `.env` file:
```
PORT=5000
MONGODB_URI=mongodb+srv://sk4327419_erdb_us:wa7HCjgShylugV6M@cluster0.ww6d5zj.mongodb.net/todoapp?retryWrites=true&w=majority
JWT_SECRET=W8mvVpdxiAaYIwsKXuyFeEofH0Pzct7O
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

Start the backend:
```bash
npm run dev
```

You should see: `✓ Server running on http://localhost:5000`

**2. Set up the frontend**

```bash
cd frontend
npm install
```

Create a `.env` file:
```
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:
```bash
npm run dev
```

Open your browser to `http://localhost:3000`

## Using the App

1. **Sign up** - Create an account with your email
2. **Login** - Enter your email and password
3. **Add a todo** - Type a title and optional description, click "Add Todo"
4. **Check it off** - Click the checkbox when you finish a todo
5. **Edit it** - Click "Edit" to change the title or description
6. **Delete it** - Click "Delete" to remove it
7. **Logout** - Click the logout button when done

## API Endpoints

### Auth Routes
- `POST /api/auth/signup` - Create account
- `POST /api/auth/login` - Login
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset with new password

### Todo Routes  
- `POST /api/todos` - Create a todo
- `GET /api/todos` - Get all your todos
- `PUT /api/todos/:id` - Update a todo
- `DELETE /api/todos/:id` - Delete a todo
- `PATCH /api/todos/:id/toggle` - Mark done/undone

## Database Collections

**users** - Stores user accounts
- email, password (hashed), first name, last name

**todos** - Stores your tasks
- linked to your user account
- title, description, done status, created date

**errorlogs** - Tracks any problems
- error messages, stack traces, which endpoint failed
- helps us fix bugs

## Troubleshooting

**"MongoDB connection failed"**
- Check your MONGODB_URI in the .env file
- Make sure MongoDB Atlas IP whitelist includes your location

**"Login failed"**
- Double-check your email and password
- Make sure you created an account first

**Blank screen after login**
- Hard refresh your browser (Ctrl+F5)
- Check browser console for errors (F12)

**Backend not responding**
- Make sure backend is running on port 5000
- Check that MONGODB_URI is correct

## Project Layout

Backend handles the data and business logic. Frontend is what you see and interact with.

```
Backend (Node.js + TypeScript)
├── Controllers - Business logic
├── Models - Database schemas  
├── Routes - API endpoints
├── Middleware - Auth & error handling
└── Utils - Helper functions

Frontend (React + TypeScript)
├── Pages - Login, Todo dashboard, etc.
├── Components - Reusable UI pieces
├── Services - API communication
├── Stores - Shared app state
└── Schemas - Form validation rules
```

## Build for Production

**Backend:**
```bash
cd backend
npm run build
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
```

This creates optimized files ready to deploy.

## Notes

- Your login stays active even after closing the browser (saved in localStorage)
- All your todos are private - only you can see your list
- Passwords are encrypted with bcryptjs before storing
- Every API request checks your JWT token to make sure you're allowed

## Support

If something doesn't work:
1. Check that both backend and frontend are running
2. Look at the terminal output for error messages
3. Clear your browser cache and try again
4. Make sure MongoDB connection is working
    └── vite.config.ts
```

## Setup Instructions

### Backend Setup

1. **Navigate to backend folder**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file** (copy from .env.example)
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables** in `.env`:
   ```
   PORT=5000
   MONGODB_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_secret_key_change_in_production
   JWT_EXPIRE=7d
   FRONTEND_URL=http://localhost:3000
   NODE_ENV=development
   ```

5. **MongoDB Setup**:
   - Create a free account on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
   - Create a cluster and database named "todoapp"
   - Get your connection string and add it to `.env`
   - The application will automatically create the necessary collections (User, Todo, ErrorLog)

6. **Start development server**
   ```bash
   npm run dev
   ```
   Backend will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend folder** (in a new terminal)
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file** (if needed)
   ```bash
   VITE_API_URL=http://localhost:5000/api
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```
   Frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication Endpoints

**POST `/api/auth/signup`**
- Create a new user account
- Body: `{ email, password, firstName, lastName }`
- Returns: `{ success, message, token, user }`

**POST `/api/auth/login`**
- Login with email and password
- Body: `{ email, password }`
- Returns: `{ success, message, token, user }`

**POST `/api/auth/forgot-password`**
- Request password reset
- Body: `{ email }`
- Returns: `{ success, message }`

**POST `/api/auth/reset-password`**
- Reset password with token
- Body: `{ resetToken, newPassword }`
- Returns: `{ success, message }`

### Todo Endpoints (All require JWT authentication)

**POST `/api/todos`**
- Create a new todo
- Header: `Authorization: Bearer {token}`
- Body: `{ title, description? }`
- Returns: `{ success, message, todo }`

**GET `/api/todos`**
- Get all todos for authenticated user
- Header: `Authorization: Bearer {token}`
- Returns: `{ success, count, todos }`

**PUT `/api/todos/:id`**
- Update a todo
- Header: `Authorization: Bearer {token}`
- Body: `{ title?, description?, completed? }`
- Returns: `{ success, message, todo }`

**DELETE `/api/todos/:id`**
- Delete a todo
- Header: `Authorization: Bearer {token}`
- Returns: `{ success, message }`

**PATCH `/api/todos/:id/toggle`**
- Toggle todo completion status
- Header: `Authorization: Bearer {token}`
- Returns: `{ success, message, todo }`

## Error Handling

All backend errors are automatically logged to the MongoDB `ErrorLog` collection with:
- Error message
- Stack trace
- HTTP status code
- Request path and method
- User ID (if authenticated)
- Timestamp

Development mode includes stack traces in error responses.

## Key Assumptions

1. **Email Service**: Email functionality (forgot password) is optional. In development mode, reset tokens are returned in the response for testing.

2. **CORS**: Backend is configured to accept requests from `http://localhost:3000` in development.

3. **Token Expiration**: JWT tokens expire after 7 days by default.

4. **Password Requirements**: Minimum 6 characters (can be configured).

5. **Todo Title**: Required field, maximum 100 characters.

6. **Todo Description**: Optional field, maximum 500 characters.

7. **User Isolation**: Each user can only see and modify their own todos and error logs are associated with user ID.

## Data Validation

### Frontend Validation (Zod + React Hook Form)
- Email format validation
- Password minimum length
- Required field checks
- Character length limits
- Real-time error display

### Backend Validation (express-validator)
- All inputs re-validated
- MongoDB document validation
- Ownership verification for protected resources

## Security Features

- Passwords are hashed using bcryptjs (10 salt rounds)
- JWT tokens for stateless authentication
- Protected routes requiring valid tokens
- Request validation on all endpoints
- CORS enabled for specific origin
- Error messages don't expose sensitive information

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Responsive design for mobile, tablet, and desktop

## Development Tips

1. **Check MongoDB Connection**: Verify your connection string in .env
2. **Clear localStorage**: If facing authentication issues, clear browser storage
3. **API Testing**: Use Postman or similar tool to test backend endpoints
4. **Network Tab**: Check browser DevTools network tab for API requests

## Troubleshooting

**Backend won't start**
- Check if port 5000 is already in use: `lsof -i :5000`
- Verify MongoDB connection string in .env
- Ensure all npm packages are installed

**Frontend build issues**
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check Node version: Should be v16 or higher

**Cannot login**
- Verify backend is running on port 5000
- Check if MongoDB is accessible
- Look for errors in browser console and terminal

**Todos not loading**
- Check if you're logged in (token in localStorage)
- Verify backend /api/todos endpoint
- Check network tab in DevTools

## Deployment Notes

**Before deploying to production:**
- Update JWT_SECRET to a strong random string
- Set NODE_ENV=production
- Configure proper CORS origin
- Update FRONTEND_URL to production domain
- Set up proper email service for forgot password
- Enable MongoDB authentication
- Use HTTPS for API communication
- Set up proper error monitoring

## Future Enhancements

- Todo categories/tags
- Due dates and reminders
- Recurring todos
- Todo sharing with other users
- Dark mode
- Mobile app version
- Real-time updates with WebSockets
- Advanced filtering and search

## License

This project is provided for educational purposes.
