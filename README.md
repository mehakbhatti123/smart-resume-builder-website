# Smart Resume Builder Pro

A full-stack resume builder with multiple templates, user authentication, resume CRUD, PDF export, and contact email sending. Built with React (Vite) + Tailwind on the frontend and Node.js + Express + MongoDB on the backend.

## Features

- Multiple resume templates (Modern, Classic, Minimal)
- Live preview with structured sections (Personal, Summary, Experience, Education, Skills)
- Save, edit, delete resumes with user-specific storage
- Dashboard showing saved resumes and quick actions
- PDF export that handles long pages with slicing and margins
- Contact form that emails the site admin (uses Gmail SMTP or Ethereal fallback)
- JWT-protected API routes

## Tech Stack

- Frontend: React 19, Vite 7, Tailwind CSS, Framer Motion
- Export: html2canvas, jsPDF
- Backend: Node.js, Express, Mongoose (MongoDB)
- Auth: JSON Web Tokens (JWT)
- Email: Nodemailer (Gmail SMTP or Ethereal)

## Monorepo Structure

```
Smart-Resume-Builder/
├─ backend/
│  ├─ server.js
│  ├─ routes/
│  │  ├─ userRoutes.js
│  │  ├─ resumeRoutes.js
│  │  └─ contactRoutes.js
│  ├─ models/
│  │  ├─ user.js
│  │  └─ resume.js
│  ├─ config/
│  │  └─ db.js
│  ├─ .env.example
│  └─ package.json
└─ Smart-Resume-Builder/
   └─ smart-resume/
      ├─ src/
      │  ├─ Components/
      │  ├─ Context/
      │  └─ Layouts/
      ├─ .env.example
      └─ package.json
```

## Prerequisites

- Node.js 18+ and npm
- MongoDB running locally or in the cloud
- For real email sending: Gmail account with 2-Step Verification ON and an App Password

## Backend Setup

1. Navigate to backend:
   ```bash
   cd Smart-Resume-Builder/backend
   npm install
   ```
2. Create a `.env` file based on `.env.example`:
   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/ai_resume
   PORT=5000
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_SECURE=false
   SMTP_USER=yourgmail@gmail.com
   SMTP_PASS=your-16-char-gmail-app-password
   CONTACT_TO=yourgmail@gmail.com
   ```
3. Start backend (auto-restarts on changes):
   ```bash
   npm run dev
   ```
4. API base will be `http://localhost:5000` unless the port is auto-shifted (5001/5002/… if busy).

## Frontend Setup

1. Navigate to frontend:
   ```bash
   cd Smart-Resume-Builder/Smart-Resume-Builder/smart-resume
   npm install
   ```
2. Create a `.env` file:
   ```env
   VITE_API_BASE=http://localhost:5000
   ```
3. Start frontend:
   ```bash
   npm run dev
   ```
4. Open the URL shown by Vite (usually `http://localhost:5173`).

## Usage

- Sign up / log in to get a token stored in localStorage
- Fill in resume sections (Personal, Summary, Experience, Education, Skills)
- Pick a template from Templates/Builder page
- Save resume (syncs to backend), edit later from Dashboard
- Delete resumes from Dashboard (removes from backend too)
- Download PDF from the Builder page

## API Overview

- Authenticated routes expect `Authorization: Bearer <token>`

Resumes:
- `GET /api/resumes` — list your resumes
- `POST /api/resumes` — create new resume `{ templateId, data }`
- `PUT /api/resumes/:id` — update a resume
- `DELETE /api/resumes/:id` — delete a resume

User:
- `GET /api/users/me` — get profile info (usedTemplates, resumesCreated, etc.)

Contact:
- `POST /api/contact` — sends an email to the admin, returns `{ success: true }`
  - If SMTP not configured, uses Ethereal and returns `{ success: true, previewUrl }` for testing

## Environment Notes

- Gmail requires an App Password when 2-Step Verification is enabled. Regular password will fail with `Application-specific password required`.
- Frontend must point `VITE_API_BASE` to the actual backend port (5000 or the shifted port).

## PDF Export Tips

- Some modern CSS (gradients, oklch) is sanitized before capture to avoid glitches.
- Export uses an offscreen DOM clone with A4 width, margins, and page slicing to prevent clipping.
- If a specific template still clips text, reduce content density or adjust section spacing.

## Scripts

Backend:
- `npm run dev` — start backend with nodemon
- `npm start` — start backend once

Frontend:
- `npm run dev` — start Vite dev server
- `npm run build` — build production assets
- `npm run preview` — preview production build

## Troubleshooting

- 404 or HTML returned instead of JSON: ensure backend is running and `VITE_API_BASE` is correct.
- Save/fetch failing with token errors: log in again; token might be expired.
- Email fails with 534 error: use a Gmail App Password (not your regular password).

## License

Proprietary — for personal or organizational use within this project.

