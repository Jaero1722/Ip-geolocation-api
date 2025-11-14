# IP Geolocation API

Node.js Express API for IP geolocation web app with user authentication.

## Installation

```bash
npm install
```

## Setup

1. Create `.env` file with configuration:
```
PORT=8000
NODE_ENV=development
DB_PATH=./database/geolocation.db
JWT_SECRET=your_jwt_secret_key_change_this_in_production
```

2. Seed test users:
```bash
npm run seed
```

3. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/login` - Login with email and password
- `GET /api/user` - Get current user info (requires token)

### Search History
- `POST /api/history/save` - Save IP search to history
- `GET /api/history` - Get all search history
- `DELETE /api/history` - Delete specific history items
- `DELETE /api/history/clear/all` - Clear all history

## Test Credentials

Email: `test@example.com`
Password: `password123`

or

Email: `demo@example.com`
Password: `demo123`

## Database

Uses SQLite3 with two tables:
- `users` - User accounts with hashed passwords
- `search_history` - IP geolocation search history
