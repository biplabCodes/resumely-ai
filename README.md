# resumely-ai
AI-powered Resume ATS Analyzer with intelligent recommendations, skill matching, and interactive analytics.
# Resumely AI – AI-Powered Resume Analyzer

Resumely AI is a full-stack web application that uses Artificial Intelligence to analyze resumes against job descriptions. It helps job seekers understand how well their resumes match a target role and how they can improve them.

## Features

- User registration and secure login using JWT authentication.
- Upload resumes in PDF format.
- AI-powered resume analysis using Google Gemini.
- Resume matching score.
- Matching and missing skills identification.
- Resume strengths and improvement suggestions.
- Personalized recommendations.
- Analysis history.
- User profile management.
- Admin dashboard with user and analysis statistics.

## Tech Stack

**Frontend**
- React.js
- Vite
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB Atlas

**AI Integration**
- Google Gemini API

**Authentication**
- JSON Web Token (JWT)

## Project Structure

```text
RESUMELY-AI/
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd RESUMELY-AI
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file in the backend folder and configure your environment variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

Start the backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Future Improvements

- Improve the user interface and experience.
- Add more advanced resume analysis features.
- Deploy the application online.
- Add additional AI-powered career assistance features.

## Disclaimer

AI-generated resume scores and suggestions are estimates and should be used as guidance, not as a guarantee of job selection.

## Author

Developed as a full-stack development project.
