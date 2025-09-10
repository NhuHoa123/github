# Barbershop Management System

A full-stack barbershop management system built with React frontend and Node.js backend, integrated with SQL Server database.

## 🚀 Features

- **Service Management**: Create, read, update, delete barbershop services
- **Barber Management**: Manage barber profiles and specialties
- **Booking System**: Schedule appointments with barbers
- **User Authentication**: Secure login and registration
- **Real-time Data Sync**: Frontend and backend data synchronization
- **CORS Support**: Cross-origin requests for MGX platform integration

## 🛠 Tech Stack

### Backend
- **Node.js** with Express.js
- **SQL Server** database with Sequelize ORM
- **JWT** authentication
- **CORS** enabled for cross-origin requests
- **Rate limiting** and security middleware

### Frontend
- **React** with TypeScript
- **Shadcn/ui** component library
- **Tailwind CSS** for styling
- **Vite** for build tooling
- **React Router** for navigation

## 📁 Project Structure

```
/workspace/
├── server.js                 # Backend server entry point
├── package.json              # Backend dependencies
├── .env                      # Environment variables
├── src/                      # Backend source code
│   ├── controllers/          # API controllers
│   ├── models/              # Database models
│   ├── routes/              # API routes
│   ├── middleware/          # Custom middleware
│   └── services/            # Business logic
└── shadcn-ui/               # Frontend React app
    ├── src/
    │   ├── components/      # React components
    │   ├── pages/           # Page components
    │   ├── lib/             # Utilities and API client
    │   └── hooks/           # Custom React hooks
    ├── package.json         # Frontend dependencies
    └── vite.config.ts       # Vite configuration
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- SQL Server database
- Git

### Backend Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/NhuHoa123/github.git
   cd github
   ```

2. **Install backend dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create a `.env` file in the root directory:
   ```env
   # Database Configuration
   DB_HOST=your_sql_server_host
   DB_PORT=1433
   DB_NAME=your_database_name
   DB_USER=your_username
   DB_PASSWORD=your_password
   
   # Server Configuration
   PORT=5000
   NODE_ENV=development
   
   # JWT Configuration
   JWT_SECRET=your_jwt_secret_key
   JWT_EXPIRE=30d
   
   # Rate Limiting
   RATE_LIMIT_WINDOW_MS=900000
   RATE_LIMIT_MAX_REQUESTS=100
   ```

4. **Start the backend server**
   ```bash
   npm start
   ```
   Server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd shadcn-ui
   ```

2. **Install frontend dependencies**
   ```bash
   pnpm install
   ```

3. **Start the development server**
   ```bash
   pnpm run dev
   ```
   Frontend will run on `http://localhost:3002`

## 🔧 API Endpoints

### Health Check
- `GET /api/health` - Check API status

### Services
- `GET /api/services` - Get all services
- `POST /api/services` - Create new service
- `GET /api/services/:id` - Get service by ID
- `PUT /api/services/:id` - Update service
- `DELETE /api/services/:id` - Delete service

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Barbers
- `GET /api/barbers` - Get all barbers
- `POST /api/barbers` - Create new barber
- `GET /api/barbers/:id` - Get barber by ID
- `PUT /api/barbers/:id` - Update barber
- `DELETE /api/barbers/:id` - Delete barber

### Bookings
- `GET /api/bookings` - Get all bookings
- `POST /api/bookings` - Create new booking
- `GET /api/bookings/:id` - Get booking by ID
- `PUT /api/bookings/:id` - Update booking
- `DELETE /api/bookings/:id` - Cancel booking

## 🌐 CORS Configuration

The backend is configured to allow requests from:
- `http://localhost:3000-3002` (local development)
- `https://*.app.mgx.dev` (MGX platform)
- `https://*.mgx.dev` (MGX domains)

## 🗄 Database Schema

### Users Table
- id (UUID, Primary Key)
- name (String)
- email (String, Unique)
- password (String, Hashed)
- phone (String)
- role (Enum: 'customer', 'barber', 'admin')

### Services Table
- id (UUID, Primary Key)
- name (String)
- description (Text)
- price (Decimal)
- duration (Integer, minutes)
- category (String)

### Barbers Table
- id (UUID, Primary Key)
- name (String)
- email (String)
- phone (String)
- specialties (JSON Array)
- experience (Integer, years)
- bio (Text)
- avatar (String, URL)

### Bookings Table
- id (UUID, Primary Key)
- barberId (UUID, Foreign Key)
- serviceId (UUID, Foreign Key)
- customerId (UUID, Foreign Key)
- appointmentDate (Date)
- appointmentTime (Time)
- status (Enum: 'pending', 'confirmed', 'completed', 'cancelled')
- notes (Text)

## 🧪 Testing

### Test API Integration
Visit the test page at `/test-api` to:
- Test API connection
- Add new services
- View existing services
- Delete services
- Monitor real-time data synchronization

## 🚀 Deployment

### Backend Deployment
1. Set production environment variables
2. Configure production database
3. Deploy to your preferred hosting service (Heroku, AWS, etc.)

### Frontend Deployment
1. Build the production version:
   ```bash
   cd shadcn-ui
   pnpm run build
   ```
2. Deploy the `dist` folder to your hosting service

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions, please open an issue in the GitHub repository.

---

**Built with ❤️ using MGX Platform**