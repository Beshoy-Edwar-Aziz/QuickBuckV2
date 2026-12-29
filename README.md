QuickBuckv2

A job platform where employers post openings and job seekers search and apply, with real-time chat, notifications, live video interviews and an AI applicant summary. This is a rebuilt, improved version of my original QuickBuck graduation project.

Demo

Live demo: https://quick-buck-v2.vercel.app

Features

Authentication

Secure JWT-based sessions
Single sign-on with Google via Auth0

For employers (job providers)

Create, edit, and delete job posts
Pause a post to hide it from the job feed, and reactivate it anytime
Specify required skills for each job
Build custom screening questions: choose the question type and mark each as required or optional
Review applicants and their screening answers in a dashboard
Update each application's status (pending, accepted, or rejected)
Generate an AI applicant summary (Gemini) to review candidates faster
Schedule live video interviews with candidates

For job seekers

Search jobs by title
Apply with a resume and answer the employer's screening questions
Track the status of each application
Get notified when an application status changes or an interview is scheduled
Join the scheduled video interview

Real-time chat (Socket.IO)

Employers can message candidates who applied to their jobs
Seekers can reply in real time
Conversations are private between the two people involved
Unread message counter in the navbar

Notifications

Employers are notified when someone applies to their job
Seekers are notified when their application status changes or an interview is scheduled
Tech Stack
Frontend: Angular 22
Backend: Node.js (Express), see the backend README
Database: MongoDB with Mongoose
Real-time: Socket.IO
AI: Google Gemini API (called from the backend only)
Auth: JWT and Auth0 (Google sign-in)
What's New in v2
Performance: moved to a newer Angular version and built reusable components, which improved rendering on the front end compared to v1.
Chat: the chat system was overhauled. v1 had visual and logical bugs and connection issues, and messages could appear in the wrong users' chats. v2 keeps conversations private and fixes the connection issues.
New features: notifications, live video interviews and the AI applicant summary were not in v1.
Design: the site was redesigned to give the platform a more consistent and visually appealing look.
Getting Started

Live demo: https://quick-buck-v2.vercel.app

Demo accounts

Role	Email	Password
Job provider	JobProvider@demo.com	beshoyEdwar@22
Job seeker	JobSeeker@demo.com	beshoyEdwar@22

The backend runs on a free tier, so the first request may take a few seconds to wake up. The login token expires within an hour.

Prerequisites
Node.js and npm
MongoDB (local or Atlas)
A Gemini API key (only needed for the AI applicant summary)
Setup
bash
git clone https://github.com/your-username/QuickBuckv2.git
cd QuickBuckv2

# Backend
cd server
npm install
cp .env.example .env   # add your MongoDB URI, JWT secret and Gemini API key
npm start

# Frontend (in a new terminal)
cd client
npm install
npm start

The app runs at http://localhost:4200

What I Learned
MongoDB and Mongoose: working with MongoDB was eye-opening. Optimizing the response time of each query and request was challenging, and Mongoose comes with a huge set of options that took time to learn.
Reusable code: reusable components and functions, in both Angular and Node, turned out to be far more essential than I expected, and they save time instead of adding work.
Performance: the real challenge was optimizing the response time of each request.
Using an LLM API safely: keeping the API key on the server, caching responses to avoid repeat calls, and rate limiting the endpoint.
Roadmap
Send job offers to candidates
License

MIT
