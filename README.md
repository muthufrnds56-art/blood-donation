# Blood & Organ Donation Network

**Live Frontend (GitHub Pages):** https://muthufrnds56-art.github.io/blood-donation/

A full-stack MERN application connecting donors, hospitals, and admins for blood and organ donation management, built from the provided ER diagram.

> **Note:** GitHub Pages hosts the static React frontend (`client/`). To enable login, registration, and live data, deploy the Express + MongoDB backend (`server/`) separately (e.g. Render/Railway + MongoDB Atlas) and set the GitHub repository variable `VITE_API_URL` to your deployed API URL (e.g. `https://your-api.onrender.com/api`).

## Tech Stack
- **Frontend:** React (Vite), React Router, Axios, Recharts, React-Leaflet, Tailwind CSS
- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT Auth, bcrypt

## Structure
```
blood-organ-donation-network/
├── client/    # React frontend
└── server/    # Express + MongoDB backend
```

## Getting Started

### 1. Backend
```bash
cd server
cp .env.example .env   # fill in MONGO_URI and JWT_SECRET
npm install
npm run dev             # http://localhost:5000
```

### 2. Frontend
```bash
cd client
npm install
npm run dev              # http://localhost:5173
```

## Roles
- **Admin** — manages users, hospitals, views reports & notifications
- **Hospital** — creates blood/organ requests, views donation history
- **Donor** — registers availability, views/accepts requests near them

## Database (matches ER diagram)
Admin, User, Hospital, Donor, DonationHistory, BloodRequest, OrganRequest, Report, Notification — see `server/models/`.

## API Overview
| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register user (donor/hospital/admin) |
| POST | /api/auth/login | Login, returns JWT |
| GET/POST | /api/donors | List / register donor profile |
| PUT | /api/donors/:id | Update donor availability |
| GET/POST | /api/hospitals | List / register hospital |
| GET/POST | /api/requests/blood | Blood requests |
| PUT | /api/requests/blood/:id | Update blood request status |
| GET/POST | /api/requests/organ | Organ requests |
| GET/POST | /api/donations | Donation history |
| GET | /api/reports | Admin reports/stats |
| GET/POST | /api/notifications | Notifications |
