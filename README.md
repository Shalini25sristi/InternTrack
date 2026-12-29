# InternTrack

InternTrack helps students track applications from every job site, get mentor guidance and tailor resumes with an AI agent.

> Status: the frontend skeleton is running with sample data. The features below are planned, not built yet.

## Planned Features

- **Role-based login:** separate dashboards for students, mentors and an administrator
- **Application tracker:** status, deadlines and replies for every website in one place
- **Apply hub:** open listings on Internshala, Naukri or Indeed and save them to the tracker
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
