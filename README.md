# 🩸 Blood Donation Management Platform

A full-stack MERN emergency blood donation and donor-matching platform that connects patients with compatible blood donors in real time, featuring urgency-ranked requests, donor eligibility tracking, one-click emergency outreach, and an admin approval dashboard.

## 🌐 Live Demo

- **Frontend (Vercel):** [https://blooddonation-platform.vercel.app](https://blooddonation-platform.vercel.app)
- **Backend API (Render):** [https://blooddonation-platform.onrender.com](https://blooddonation-platform.onrender.com)
- **Health Check:** [https://blooddonation-platform.onrender.com/](https://blooddonation-platform.onrender.com/)

> **Note for Recruiter / Demo Testing:** On the `/admin-login` page, click **Try 1-Click Demo Admin** to explore the approval workflow in Demo Mode without creating credentials. *(Because the backend runs on Render's free tier, the very first request after ~15 minutes of inactivity may take ~30–50 seconds to wake up.)*

---

## ✨ Key Features

- **Blood Group Compatibility Matching:** Filters active requests using medical donor-to-recipient compatibility rules (`COMPATIBLE_RECIPIENTS`) so donors immediately see patients they can actually help.
- **Urgency-Ranked Emergency Feed:** Prioritizes blood requests automatically from `emergency` down to `normal`, displaying required **units**, location, and hospital details.
- **90-Day Donor Cooldown Validation:** Tracks `lastDonationDate` and validates whole-blood donation eligibility (`isEligibleToDonate()`) with a 90-day cooldown window.
- **Real-Time Timestamps:** Displays exact submission timestamps alongside human-readable relative indicators (e.g., *2 hours ago*).
- **One-Click Call & WhatsApp Sharing:** Built-in `tel:` dialer links and pre-filled WhatsApp emergency sharing messages for rapid coordination.
- **Admin Approval Dashboard & Demo Mode:** JWT-protected admin panel to review, approve, and manage incoming blood requests, plus a 1-click `demoLogin` mode with a navbar `DEMO MODE` badge for safe showcase testing.
- **Production Security & Hygiene:** Environment-variable configuration (`REACT_APP_API_URL`, `MONGO_URI`, `JWT_SECRET`, `FRONTEND_URL`), strict CORS allowlisting, and clean `.gitignore` rules keeping secrets and `node_modules/` out of version control.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React.js (Create React App), Bootstrap 5, Axios, React Router |
| **Backend** | Node.js, Express.js, JWT Authentication, CORS, dotenv |
| **Database** | MongoDB Atlas (Mongoose) |
| **Deployment** | Vercel (Frontend), Render (Backend API) |

---

## 📁 Project Structure

```text
blooddonation-platform/
├── client/                 # React frontend (deployed on Vercel)
│   ├── public/             # index.html, favicon, static assets
│   └── src/
│       ├── components/     # Navbar, RequestCard, etc.
│       ├── pages/          # Home, BloodRequest, DonorDashboard, AdminLogin, AdminDashboard
│       └── services/       # api.js (Axios instance using REACT_APP_API_URL)
├── server/                 # Express/MongoDB backend (deployed on Render)
│   ├── controllers/        # adminController.js, donorController.js
│   ├── models/             # Mongoose schemas
│   ├── routes/             # API endpoints
│   └── server.js           # Entry point, CORS, MongoDB connection
└── .gitignore
