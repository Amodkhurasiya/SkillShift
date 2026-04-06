# SkillSift - Project Setup Guide

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18.x or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v6.x or higher) - [Download](https://www.mongodb.com/try/download/community)
- **Git** - [Download](https://git-scm.com/downloads)
- **Code Editor** (VS Code recommended) - [Download](https://code.visualstudio.com/)

---

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/skillsift.git
cd skillsift
```

### 2. Setup Backend

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create .env file
cp .env.example .env
```

Edit `.env` with your credentials:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/skillsift
JWT_SECRET=your_super_secret_jwt_key_here
GOOGLE_API_KEY=your_google_gemini_api_key
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_gmail_app_password
```

### 3. Setup Frontend

```bash
# Navigate to client directory (from project root)
cd client

# Install dependencies
npm install
```

### 4. Start MongoDB

**Windows:**
```bash
# Start MongoDB service
net start MongoDB
```

**Mac/Linux:**
```bash
mongod
```

### 5. Run the Application

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
# Server runs on http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
# Client runs on http://localhost:5173
```

---

## 🔑 Getting API Keys

### Google Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Click "Create API Key"
3. Copy the key and paste it in `.env` as `GOOGLE_API_KEY`

### Gmail App Password (for email verification)

1. Enable 2-Factor Authentication on your Google Account
2. Go to [App Passwords](https://myaccount.google.com/apppasswords)
3. Select "Mail" and "Other (Custom name)"
4. Generate password
5. Copy the 16-character password to `.env` as `SMTP_PASS`

---

## 📁 Project Structure

```
SkillSift/
├── client/                  # React frontend
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   │   ├── Logo.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── Toast.jsx
│   │   │   └── InstructionsModal.jsx
│   │   ├── context/         # React Context
│   │   │   └── AuthContext.jsx
│   │   ├── hooks/           # Custom hooks
│   │   │   └── useScrollReveal.js
│   │   ├── pages/           # Page components
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── TestPage.jsx
│   │   │   ├── ResultPage.jsx
│   │   │   ├── HistoryPage.jsx
│   │   │   └── ReviewPage.jsx
│   │   ├── utils/           # Utilities
│   │   │   └── api.js
│   │   ├── App.jsx          # Main app component
│   │   ├── index.css        # Global styles
│   │   └── main.jsx         # Entry point
│   ├── package.json
│   └── vite.config.js
│
├── server/                  # Node.js backend
│   ├── controllers/         # Route controllers
│   │   ├── authController.js
│   │   ├── resumeController.js
│   │   └── testController.js
│   ├── middleware/          # Custom middleware
│   │   └── auth.js
│   ├── models/              # Mongoose models
│   │   ├── User.js
│   │   └── Test.js
│   ├── routes/              # API routes
│   │   ├── auth.js
│   │   ├── resume.js
│   │   └── test.js
│   ├── utils/               # Utilities
│   │   └── sendEmail.js
│   ├── index.js             # Server entry point
│   ├── package.json
│   └── .env
│
├── README.md                # Project documentation
├── INTERVIEW_GUIDE.md       # Interview preparation
└── SETUP.md                 # This file
```

---

## 🧪 Testing the Application

### 1. Test User Registration
1. Navigate to `http://localhost:5173/signup`
2. Create an account with your email
3. Check your email for verification link
4. Click the verification link

### 2. Test Resume Upload
1. Login to your account
2. Upload a PDF resume (sample resumes in `/test-data/`)
3. Click "Parse Resume"
4. Verify resume text is displayed

### 3. Test Question Generation
1. Configure test settings (difficulty, duration, etc.)
2. Click "Start Assessment"
3. Accept terms in the instructions modal
4. Wait for AI to generate questions
5. Complete the test

### 4. Test Review Feature
1. Go to History page
2. Click "Review" on a completed test
3. Verify correct/incorrect answers are highlighted

---

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Ensure MongoDB is running
```bash
# Windows
net start MongoDB

# Mac/Linux
sudo systemctl start mongod
```

### Gemini API Error
```
Error: API key not valid
```
**Solution**: 
1. Verify your API key in `.env`
2. Check if you have API quota remaining
3. Ensure no extra spaces in the key

### Email Not Sending
```
Error: Invalid login
```
**Solution**:
1. Enable 2FA on Gmail
2. Generate App Password (not your Gmail password)
3. Use the 16-character app password in `.env`

### Port Already in Use
```
Error: Port 5000 is already in use
```
**Solution**:
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

### Vite Build Error
```
Error: Cannot find module '@tailwindcss/vite'
```
**Solution**:
```bash
cd client
rm -rf node_modules package-lock.json
npm install
```

---

## 📦 Dependencies Explained

### Backend
- **express**: Web framework
- **mongoose**: MongoDB ODM
- **jsonwebtoken**: JWT authentication
- **bcryptjs**: Password hashing
- **multer**: File upload handling
- **pdf-parse**: PDF text extraction
- **@langchain/google-genai**: Gemini AI integration
- **nodemailer**: Email sending
- **dotenv**: Environment variables
- **cors**: Cross-origin requests

### Frontend
- **react**: UI library
- **react-router-dom**: Routing
- **axios**: HTTP client
- **tailwindcss**: Styling
- **vite**: Build tool

---

## 🔧 Development Tips

### Hot Reload
Both frontend and backend support hot reload:
- Frontend: Vite automatically reloads on file changes
- Backend: Using `nodemon` for auto-restart

### Debugging
**Backend:**
```javascript
// Add console.logs in controllers
console.log('Request body:', req.body);
```

**Frontend:**
```javascript
// Use React DevTools
// Add console.logs in components
console.log('State:', state);
```

### Database Inspection
```bash
# Connect to MongoDB shell
mongosh

# Use database
use skillsift

# View collections
show collections

# Query users
db.users.find().pretty()

# Query tests
db.tests.find().pretty()
```

---

## 🚀 Deployment

### Backend (Render/Railway)
1. Push code to GitHub
2. Connect repository to hosting platform
3. Set environment variables
4. Deploy

### Frontend (Vercel/Netlify)
1. Push code to GitHub
2. Connect repository
3. Set build command: `npm run build`
4. Set output directory: `dist`
5. Deploy

### Database (MongoDB Atlas)
1. Create free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Get connection string
3. Update `MONGODB_URI` in production `.env`

---

## 📝 Sample Data

Create a sample resume PDF for testing or use this text:

```
John Doe
Full Stack Developer

EXPERIENCE:
- Built e-commerce platform using React, Node.js, MongoDB
- Implemented JWT authentication and payment integration
- Deployed on AWS with Docker containers

SKILLS:
JavaScript, React, Node.js, Express, MongoDB, PostgreSQL,
Docker, AWS, Git, REST APIs, GraphQL

EDUCATION:
B.Tech in Computer Science
XYZ University, 2020-2024
```

---

## 🆘 Getting Help

If you encounter issues:
1. Check this guide's troubleshooting section
2. Review error messages carefully
3. Check browser console (F12) for frontend errors
4. Check terminal for backend errors
5. Verify all environment variables are set correctly

---

## ✅ Checklist

Before running the application:
- [ ] Node.js installed
- [ ] MongoDB installed and running
- [ ] Backend dependencies installed (`npm install`)
- [ ] Frontend dependencies installed (`npm install`)
- [ ] `.env` file created with all variables
- [ ] Google Gemini API key obtained
- [ ] Gmail app password generated
- [ ] MongoDB connection string configured

---

**Happy Coding! 🎉**
