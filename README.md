# QuickBuckv2

A job platform where employers post openings and job seekers search and apply.
This is a rebuilt, improved version of my original QuickBuck project.

![Demo](docs/demo.gif)

**Live demo:**  https://quick-buck-v2.vercel.app

## Features
**Authentication**
- Secure JWT-based sessions
- Single sign-on with Google via Auth0

**For employers (job providers)**
- Create, edit, and delete job posts
- Pause a post to hide it from the job feed, and reactivate it anytime
- Specify required skills for each job
- Build custom screening questions: choose the question type and mark each as required or optional

**For job seekers**
- Search jobs by title
- Apply and answer the employer's screening questions

**Real-time chat (Socket.IO)**
- Employers can message candidates who applied to their jobs
- Seekers can reply in real time
- Unread message counter in the navbar



## Tech Stack
- **Frontend:** Angular 22
- **Backend:** Node.js (Express)
- **Database:** MongoDB with Mongoose

## What's New in v2
- The Performance has been optimized greatly in compare to v1 which had older version of Angular as well also created reusable components that enhanced the site's rendering on front end.
- The chatting system has been greatly overhauled in compare to v1 which had a lot of visual and logical errors and bugs, as well as fixing connection issues.
- The site has been redesigned to suit the site's main aesthetic and to create a more visually appealing job platform.

## Getting Started
  **Live demo:** https://quick-buck-v2.vercel.app
  **Demo accounts**
  | Role | Email | Password |
  |------|-------|----------|
  | Job provider | JobProvider@demo.com | beshoyEdwar@22 |
  | Job seeker | JobSeeker@demo.com | beshoyEdwar@22 |

  > The backend runs on a free tier, so the first request may take a few seconds to wake up.
  > Token expires within an hour.
### Prerequisites
- Node.js and npm
- MongoDB (local or Atlas)

### Setup
```bash
git clone https://github.com/your-username/QuickBuckv2.git
cd QuickBuckv2

# Backend
cd server
npm install
cp .env.example .env   # add your MongoDB URI and JWT secret
npm start

# Frontend (in a new terminal)
cd client
npm install
npm start
```

The app runs at http://localhost:4200

## What I Learned
- Dealing with MongoDB felt like a true eye-opening experience and trying to optimize the response time for each query and request was quite challenging and knowing your way around Mongoose as well was not easy to master as it comes with a huge set of options.
- Learned the importance of reusable components and functions as well in both Node and Angular and that proven to be way more essential than just being lazy.
- The true challenge was optimizing the response time for each request.

## Roadmap
**For employers (job providers)**
- Review applicants and update each application's status (pending, accepted, or rejected)
- Sending job offers. 

**For job seekers**
- Track the status of each application (pending, accepted, or rejected)

## License
MIT
