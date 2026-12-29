# InternTrack

InternTrack helps students track applications from every job site, get mentor guidance and tailor resumes with an AI agent.

> Status: the frontend works on its own. Accounts and applications are saved in the browser until the backend is built.

## Working Now

- **Find internships:** live listings from [Youth4work](https://www.cos.youth4work.com/jobs) (India) and [Arbeitnow](https://www.arbeitnow.com/) (Europe), through their public APIs
- **Match my resume:** finds the skills in a PDF, Word or text resume and ranks live internships by them. The file is read in the browser and never uploaded
- **Website directory:** 73 internship websites, some opened with the same search words. Students add the ones they use, or any other website
- **Accounts:** separate student and mentor pages to create an account and log in, saved in one browser with a salted password hash
- **Dashboard:** saved applications with stages, dates, notes and a progress chart

## Planned Features

- **Role-based accounts on every device:** separate dashboards for students, mentors and an administrator
- **Mentor selection:** browse verified mentors by qualification and send requests
- **Mentor dashboard:** accept requests, view shared applications and give feedback
- **AI agent:** compare resumes with job descriptions, draft tailored resumes and cover letters, and update the tracker after student approval

Students always submit applications themselves on the original website.

## Tech Stack

| Part | Technology |
|---|---|
| Frontend | React, Vite, React Router |
| Styling | Tailwind CSS |
| Backend | Node.js, Express |
| Database | PostgreSQL |
| Authentication | JWT with hashed passwords |
| AI | Gemini API |
| Deployment | Vercel (frontend), Render (backend) |

## Folder Structure

```
InternTrack/
├── frontend/   # React app
├── backend/    # Express API
├── .gitignore
└── README.md
```

## Setup

You need Node.js 22 or newer.

```bash
git clone https://github.com/Shalini25sristi/InternTrack.git
cd InternTrack/frontend
npm install
npm run dev
```

Then open http://localhost:5173. Backend setup steps are coming soon.
