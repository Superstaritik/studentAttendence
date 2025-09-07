# Attendance Server (Express + MongoDB)

## Setup
1. Copy `.env.example` to `.env` and set values:
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/attendance_db
JWT_SECRET=supersecret_jwt_key_change_me
CLIENT_ORIGIN=http://localhost:3000
GOOGLE_CLIENT_ID=YOUR_GOOGLE_CLIENT_ID
```
2. Install deps:
```
npm install
```
3. (Optional) Seed demo data:
```
npm run seed
```
4. Run the API:
```
npm run dev
```

## API
- `POST /api/auth/signup` {name,email,password}
- `POST /api/auth/login` {email,password}
- `POST /api/auth/google` {idToken}
- `GET /api/students?className=Class%20A` (auth required)
- `POST /api/attendance` {date, className, records[]} (auth required)
- `GET /api/attendance/summary?className=Class%20A` (auth required)
