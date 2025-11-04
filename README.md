# FinTrack - Personal Expense Manager

A full-stack MERN application for managing personal expenses with authentication and detailed expense tracking.

## Features

- User authentication (signup/login)
- Expense tracking with categories
- Expense analytics and reporting
- Secure API with JWT authentication
- Responsive Material-UI design

## Tech Stack

- MongoDB: Database
- MySQL: Database (using Sequelize)
- Express.js: Backend framework
- React.js: Frontend library
- Node.js: Runtime environment
- TypeScript: Type checking
- Material-UI: UI components

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas URI)
- npm or yarn package manager

## Getting Started

1. Clone the repository:
```bash
git clone <repository-url>
cd FinTrack-Personal-Expense-Manager
```

2. Install dependencies:

For the backend:
```bash
cd server
npm install
```

For the frontend:
```bash
cd client
npm install
```

3. Configure environment variables:
- Create a `.env` file in the server directory
- Add the following variables for MySQL:
  ```
  PORT=3001
  DB_HOST=127.0.0.1
  DB_PORT=3306
  DB_NAME=fintrack
  DB_USER=root
  DB_PASS=your_db_password
  JWT_SECRET=your_jwt_secret
  ```

4. Run the application:

Backend:
```bash
cd server
npm run dev
```

Frontend:
```bash
cd client
npm start
```

The application will be available at `http://localhost:3000`

## Project Structure

```
FinTrack-Personal-Expense-Manager/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── contexts/      # React contexts
│   │   ├── pages/        # Page components
│   │   ├── services/     # API services
│   │   └── types/        # TypeScript types
│   └── package.json
│
├── server/                # Backend Node.js application
│   ├── models/           # MongoDB models
│   ├── routes/           # Express routes
│   ├── controllers/      # Route controllers
│   ├── middleware/       # Express middleware
│   ├── server.js         # Server entry point
│   └── package.json
│
└── README.md
```

## Contributing

1. Fork the repository
2. Create a new branch
3. Make your changes
4. Submit a pull request

## License

MIT License