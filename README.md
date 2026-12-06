# Smart Mall Parking

A real-time parking management system for a multi-level shopping mall. Drivers book and pay for a slot from their phone, guards see every slot update live on the floor, and admins get a full dashboard of occupancy, revenue, fines and staff.

Live demo: [smart-mall-parking.vercel.app](https://smart-mall-parking.vercel.app/)

---

## Features

### Driver Portal
- Register and log in with a phone number
- Browse all 51 slots across Level A, B and C (Standard, Premium and EV)
- Book a slot for a chosen duration (KSh 1 per minute, KSh 60 per hour)
- Live countdown of remaining parking time
- Check out and view any overstay fines
- Forgot-password flow with OTP verification
- Update profile and password

### Guard (Watchman) Portal
- Live grid of every slot on the floor, updated in real time
- Toggle a slot between available and occupied
- See which driver and plate is in each slot and when it expires
- Record fines for overstaying vehicles
- Send messages to the admin

### Admin Dashboard
- Overview of occupancy, active bookings, revenue and fines
- Manage drivers
- Add, edit and remove guards, with photo upload and floor assignment
- Real-time fine alerts and guard messages

### Real-time Updates
All three portals are connected through Socket.IO, so a booking, checkout or guard toggle shows up on every screen instantly.

---

## Tech Stack

| Layer    | Tech |
|----------|------|
| Frontend | React 19, React Router 7, Tailwind CSS, Socket.IO client, Axios |
| Backend  | Node.js, Express 5, Socket.IO, Multer |
| Database | MongoDB |
| Payments | M-Pesa Daraja API (STK Push), sandbox |
| SMS      | Africa's Talking, sandbox |
| Hosting  | Vercel (frontend) |

---

## Project Structure

```
smart-mall-parking/
├── backend/
│   ├── server.js                 Express and Socket.IO server, main API
│   ├── seedSlots.js              Seeds the 51 parking slots
│   ├── models/                   User model
│   ├── routes/                   auth, admin-auth, slots, fines, admin
│   └── utils/
│       ├── calculateFine.js
│       ├── mpesa.js
│       ├── sms.js
│       ├── seedAdmin.js          Creates the admin account
│       └── resetAdminPassword.js Changes the admin password
└── frontend/
    ├── public/
    └── src/
        ├── App.js                Routing, login, registration, password reset
        └── pages/
            ├── LandingPage.jsx
            ├── driver/DriverPortal.jsx
            ├── watchman/GuardPortal.jsx
            └── admin/
                ├── AdminLogin.jsx
                └── AdminDashboard.jsx
```

---

## Getting Started

### Prerequisites
- Node.js 18 or later
- A MongoDB database (local or MongoDB Atlas)

### 1. Clone the repository

```bash
git clone https://github.com/Rerry21/smart-mall-parking.git
cd smart-mall-parking
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` folder:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=a_long_random_string

ADMIN_USERNAME=your_admin_username
ADMIN_PASSWORD=a_strong_password

MPESA_CONSUMER_KEY=
MPESA_CONSUMER_SECRET=
MPESA_SHORTCODE=
MPESA_PASSKEY=
MPESA_API_URL=https://sandbox.safaricom.co.ke
MPESA_CALLBACK_URL=

AFRICAS_TALKING_USERNAME=sandbox
AFRICAS_TALKING_API_KEY=

TEST_PHONE_NUMBER=
```

Generate a value for `JWT_SECRET`:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Seed the parking slots and the admin account, then start the server:

```bash
node seedSlots.js
node utils/seedAdmin.js
npm run dev
```

The API runs on `http://localhost:5000`. Health check: `GET /api/health`.

To change the admin password later, update `ADMIN_PASSWORD` in `.env` and run:

```bash
node utils/resetAdminPassword.js
```

### 3. Frontend setup

```bash
cd ../frontend
npm install
```

Create a `.env` file in the `frontend` folder:

```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_SOCKET_URL=http://localhost:5000
```

Start the app:

```bash
npm start
```

The app opens at `http://localhost:3000`.

---

## App Routes

| Route          | Page |
|----------------|------|
| `/`            | Landing page |
| `/login`       | Driver and guard login, registration |
| `/driver`      | Driver portal |
| `/watchman`    | Guard portal |
| `/admin-login` | Admin login |
| `/admin`       | Admin dashboard |

---

## Pricing and Fines

- Parking costs KSh 1 per minute of the booked duration.
- A driver who checks out after the booking expires receives a KSh 300 overstay fine. The fine appears in the driver portal and is sent live to the admin dashboard.

Payments currently run in demo mode, so bookings are marked as paid immediately. The M-Pesa STK Push integration is set up for the Safaricom sandbox.

---

## Roadmap

- [ ] Switch bookings from demo mode to live M-Pesa payments
- [ ] Protect admin and guard API routes with JWT middleware
- [ ] SMS reminders before a booking expires
- [ ] Advance slot reservations

---

## Author

<<<<<<< HEAD
Elias Rerimoi - [@Rerry21](https://github.com/Rerry21)
=======
Elias Rerimoi - [@Rerry21](https://github.com/Rerry21)
>>>>>>> d927d956313c522f966422c85f0a42e565008944
