# Smart Mall Parking

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)
![Socket.IO](https://img.shields.io/badge/Socket.IO-4-010101?logo=socketdotio&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green)

A real-time parking management system for a multi-level mall. Drivers book and pay for slots from their phones, guards track occupancy live, and administrators monitor revenue, fines and staff from a central dashboard.

## Features

**Driver portal**
- Phone number authentication with OTP password reset
- Browse 51 slots across Levels A, B and C
- Timed bookings with a live countdown and checkout
- Overstay fine visibility and profile management

**Guard portal**
- Live slot grid with manual availability control
- Driver-to-slot lookup
- Fine recording and direct messaging to administrators

**Admin dashboard**
- Occupancy and revenue overview
- Driver management
- Guard management with photos and floor assignments
- Real-time fine alerts and messages

**Real-time sync**
- All three portals stay in sync over Socket.IO with no page refreshes

## Architecture

```mermaid
flowchart LR
    D[Driver portal] --> F[React frontend]
    G[Guard portal] --> F
    A[Admin dashboard] --> F
    F -->|REST| B[Express API]
    F <-->|WebSocket| S[Socket.IO]
    S --- B
    B --> M[(MongoDB)]
    B --> P[M-Pesa Daraja]
    B --> T[Africa's Talking SMS]
```

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | React 19, React Router 7, Tailwind CSS, Socket.IO client, Axios |
| Backend | Node.js, Express 5, Socket.IO, Multer |
| Database | MongoDB |
| Security | JWT, bcrypt, Helmet, rate limiting, NoSQL injection sanitization, HPP |
| Integrations | M-Pesa Daraja (STK Push), Africa's Talking SMS |
| Hosting | Vercel (frontend) |

## Getting started

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- M-Pesa Daraja and Africa's Talking sandbox credentials

### Installation

```bash
git clone https://github.com/Rerry21/smart-mall-parking.git
cd smart-mall-parking
```

**Backend**

```bash
cd backend
npm install
cp .env.example .env
```

Generate a JWT secret and add it to `.env`:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Seed the parking slots and admin account, then start the server:

```bash
node seedSlots.js
node utils/seedAdmin.js
npm run dev
```

The API runs on http://localhost:5000. Health check: `GET /api/health`.

**Frontend**

```bash
cd frontend
npm install
cp .env.example .env
npm start
```

The app runs on http://localhost:3000.

## Configuration

### Backend

| Variable | Description |
| --- | --- |
| `PORT` | API port (default `5000`) |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign tokens |
| `ADMIN_USERNAME` | Seeded admin username |
| `ADMIN_PASSWORD` | Seeded admin password |
| `MPESA_*` | M-Pesa Daraja credentials |
| `AFRICAS_TALKING_USERNAME` | Africa's Talking username |
| `AFRICAS_TALKING_API_KEY` | Africa's Talking API key |
| `TEST_PHONE_NUMBER` | Phone number for sandbox testing |

To change the admin password, update `.env` and run:

```bash
node utils/resetAdminPassword.js
```

### Frontend

| Variable | Description |
| --- | --- |
| `REACT_APP_API_URL` | Backend API base URL |
| `REACT_APP_SOCKET_URL` | Socket.IO server URL |

## Pricing

| Item | Rate |
| --- | --- |
| Parking | KSh 1 per minute |
| Overstay fine | KSh 300 |

Fines appear in the driver portal and are pushed to the admin dashboard in real time.

> Payments currently run in sandbox mode, and bookings are confirmed without a live charge.

## Project structure

```
smart-mall-parking/
├── backend/
│   ├── models/              data models
│   ├── routes/              auth, bookings, slots, drivers, fines, admin
│   ├── utils/               fine calculation, M-Pesa, SMS, admin setup
│   ├── seedSlots.js         slot seeding
│   └── server.js            entry point
└── frontend/
    └── src/
        └── pages/
            ├── admin/       dashboard and login
            ├── driver/      driver portal
            ├── guard/       guard portal
            └── LandingPage.jsx
```

## Roadmap

- [ ] Live M-Pesa payments
- [ ] JWT protection for admin and guard routes
- [ ] SMS reminders before booking expiry
- [ ] Advance reservations

## License

<<<<<<< HEAD
[MIT](LICENSE)
=======
## Author

Elias Rerimoi - [@Rerry21](https://github.com/Rerry21)
=======
Elias Rerimoi - [@Rerry21](https://github.com/Rerry21)
>>>>>>> 67808b5d52924032a726abf07668a7450e7dd7b7
