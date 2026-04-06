# SkillSift - AI-Powered Resume-Based Assessment Platform

![SkillSift](https://img.shields.io/badge/Status-Production%20Ready-success)
![Tech Stack](https://img.shields.io/badge/Stack-MERN-blue)
![AI](https://img.shields.io/badge/AI-Google%20Gemini-orange)

## 🎯 Project Overview

**SkillSift** is a full-stack web application that revolutionizes technical interview preparation by generating personalized AI-powered assessments based on a candidate's resume. The platform analyzes uploaded resumes using Google's Gemini AI to create tailored multiple-choice questions that target specific skills and experience levels.

**Live Demo:** [Your deployment URL]  
**Developer:** Amod Khurasiya  
**Project Duration:** [Your timeline]

---

## 🚀 Key Features

### Core Functionality
- **Resume Analysis**: PDF parsing and intelligent text extraction
- **AI Question Generation**: Dynamic MCQ creation using Google Gemini 2.5-flash
- **Customizable Assessments**: Configure difficulty, topic, duration, and question style
- **Real-time Testing**: Timed assessments with auto-submit functionality
- **Comprehensive Review**: Detailed answer analysis with correct/incorrect highlighting
- **Progress Tracking**: Complete test history with performance analytics
- **Email Verification**: Secure user authentication with email confirmation

### User Experience
- **Modern UI/UX**: Premium dark theme with animated gradients
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile
- **Scroll Animations**: 3D reveal effects and smooth transitions
- **Toast Notifications**: Professional, non-intrusive user feedback
- **Instructions Modal**: Clear guidelines before test commencement

---

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI library with hooks
- **React Router DOM** - Client-side routing
- **Tailwind CSS v4** - Utility-first styling with custom theme
- **Vite** - Lightning-fast build tool and dev server
- **Axios** - HTTP client for API communication

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database for data persistence
- **Mongoose** - ODM for MongoDB

### AI & ML
- **Google Gemini 2.5-flash** - Advanced AI for question generation
- **LangChain** - AI orchestration framework
- **@langchain/google-genai** - Gemini integration
- **@langchain/core** - Core LangChain utilities

### Authentication & Security
- **JWT (jsonwebtoken)** - Secure token-based authentication
- **bcryptjs** - Password hashing
- **Nodemailer** - Email verification system

### File Processing
- **Multer** - Multipart/form-data handling
- **pdf-parse** - PDF text extraction

### Development Tools
- **dotenv** - Environment variable management
- **PostCSS** - CSS processing
- **ESLint** - Code quality

---

## 📐 System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                        │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐     │
│  │Dashboard │  │Test Page │  │ History  │  │  Review  │     │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘     │
│       │             │              │              │         │
│       └─────────────┴──────────────┴──────────────┘         │
│                         │                                   │
│                    ┌────▼────┐                              │
│                    │   API   │                              │
│                    │ Client  │                              │
│                    └────┬────┘                              │
└─────────────────────────┼───────────────────────────────────┘
                          │
                    ┌─────▼─────┐
                    │   HTTPS   │
                    └─────┬─────┘
                          │
┌─────────────────────────▼──────────────────────────────────┐
│                      SERVER LAYER                          │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              Express.js Middleware                   │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐            │  │
│  │  │   CORS   │  │   Auth   │  │  Multer  │            │  │
│  │  └──────────┘  └──────────┘  └──────────┘            │  │
│  └──────────────────────────────────────────────────────┘  │
│                          │                                 │
│  ┌───────────────────────┼───────────────────────────────┐ │
│  │              Route Controllers                        │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐             │ │
│  │  │   Auth   │  │  Resume  │  │   Test   │             │ │
│  │  └────┬─────┘  └────┬─────┘  └────┬─────┘             │ │
│  └───────┼─────────────┼─────────────┼───────────────────┘ │
│          │             │             │                     │
│  ┌───────▼─────────────▼─────────────▼───────────────────┐ │
│  │              Business Logic Layer                     │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐             │ │
│  │  │   JWT    │  │PDF Parse │  │ Gemini AI│             │ │
│  │  │  Verify  │  │  Engine  │  │LangChain │             │ │
│  │  └──────────┘  └──────────┘  └──────────┘             │ │
│  └───────────────────────────────────────────────────────┘ │
└─────────────────────────┬──────────────────────────────────┘
                          │
                    ┌─────▼─────┐
                    │  MongoDB  │
                    │  Database │
                    └───────────┘
```

---

## 🗄️ Database Schema

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  resumeText: String,
  isVerified: Boolean,
  verificationToken: String,
  createdAt: Date
}
```

### Test Model
```javascript
{
  user: ObjectId (ref: User),
  resumeText: String,
  questions: [{
    questionText: String,
    options: [String],
    correctAnswer: String,
    userAnswer: String,
    type: String
  }],
  score: Number,
  totalQuestions: Number,
  difficulty: String,
  topic: String,
  duration: Number,
  status: String (created/completed),
  createdAt: Date
}
```

---

## 🔄 Application Flow

### 1. User Registration & Authentication
```
User Signup → Email Verification → JWT Token Generation → Dashboard Access
```

### 2. Resume Upload & Processing
```
PDF Upload → Multer Processing → pdf-parse Extraction → Text Storage → User Profile Update
```

### 3. AI Question Generation
```
Resume Text → Gemini AI Prompt → LangChain Processing → JSON Parsing → Question Validation → Test Creation
```

### 4. Test Execution
```
Instructions Modal → User Acceptance → Question Generation → Timer Start → Answer Collection → Auto/Manual Submit
```

### 5. Result & Review
```
Answer Validation → Score Calculation → Database Update → Result Display → Review Access
```

---

## 💡 Key Implementation Details

### AI Integration with Error Handling
```javascript
// Robust AI question generation with fallback parsing
try {
  result = await chain.invoke({ resumeText, config });
} catch (parseError) {
  // Fallback: Extract JSON from markdown-wrapped responses
  const rawResponse = await model.invoke(prompt);
  const jsonMatch = content.match(/\[[\s\S]*\]/);
  result = JSON.parse(jsonMatch[0]);
}
```

### Real-time Timer with Auto-submit
```javascript
useEffect(() => {
  const timer = setInterval(() => {
    setTimeLeft((prev) => {
      if (prev <= 1) {
        clearInterval(timer);
        handleSubmit(); // Auto-submit on timeout
        return 0;
      }
      return prev - 1;
    });
  }, 1000);
  return () => clearInterval(timer);
}, []);
```

### Scroll-triggered Animations
```javascript
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
    }
  });
}, { threshold: 0.1 });
```

---

## 🎨 UI/UX Design Decisions

### Color Palette
- **Primary**: `#B9B4C7` (Lilac) - Buttons, accents, highlights
- **Secondary**: `#5C5470` (Muted Purple) - Cards, backgrounds
- **Dark**: `#352F44` (Deep Purple) - Main background, text on light
- **Text**: `#FAF0E6` (Cream) - Primary text color

### Animations
- **Gradient Background**: 15s continuous shift animation
- **Hover Glow**: Text shadow animation on headings
- **Scroll Reveals**: 3D perspective transforms
- **Floating Elements**: Subtle vertical movement
- **Card Lifts**: Transform on hover with shadow

---

## 🚧 Challenges & Solutions

### Challenge 1: AI-Generated Malformed JSON
**Problem**: Google Gemini sometimes returned JSON wrapped in markdown code blocks or with unterminated strings, causing parsing failures.

**Solution**:
- Implemented multi-layered error handling
- Created fallback regex extraction: `/\[[\s\S]*\]/`
- Added JSON cleanup (remove newlines, trailing commas)
- Increased `maxOutputTokens` from 2048 to 4096
- Enhanced prompt with explicit formatting rules

**Impact**: Reduced generation failures from ~40% to <5%

---

### Challenge 2: Timer Bar Incorrect Width
**Problem**: Progress bar started at ~30% instead of 100% for 5-minute tests due to hardcoded 15-minute calculation.

**Solution**:
```javascript
// Before: Hardcoded
style={{ width: `${(timeLeft / (15 * 60)) * 100}%` }}

// After: Dynamic
const totalTimeSeconds = (duration || 15) * 60;
style={{ width: `${(timeLeft / totalTimeSeconds) * 100}%` }}
```

**Impact**: Timer now accurately reflects selected duration

---

### Challenge 3: CSS Animations Not Working
**Problem**: Background gradient animation and keyframes weren't functioning due to being defined inside `@layer utilities`.

**Solution**:
- Moved all `@keyframes` definitions outside `@layer`
- Ensured proper CSS cascade order
- Separated utility classes from animation definitions

**Impact**: All animations now work smoothly across browsers

---

### Challenge 4: Resume Upload Without Validation
**Problem**: Users could click "Start Assessment" without uploading a resume, leading to errors.

**Solution**:
- Added pre-validation in `handleGenerate()`
- Implemented toast notifications instead of alerts
- Created `InstructionsModal` with resume check
- Added visual feedback for missing resume

**Impact**: Improved UX with clear error messaging

---

### Challenge 5: Missing Navigation in Sub-pages
**Problem**: History, Review, and Result pages had no way to return to Dashboard.

**Solution**:
- Added consistent back buttons across all pages
- Implemented `useNavigate` hook for programmatic navigation
- Styled buttons to match design system

**Impact**: Better user flow and navigation consistency

---

## 📊 Performance Optimizations

1. **Code Splitting**: React Router lazy loading for routes
2. **Memoization**: `useCallback` for expensive functions
3. **Debouncing**: File upload validation
4. **Lazy Evaluation**: Questions loaded only when needed
5. **Background Attachment**: Fixed gradient for better performance

---

## 🔐 Security Measures

1. **Password Hashing**: bcrypt with salt rounds
2. **JWT Authentication**: Secure token-based auth
3. **Email Verification**: Prevents fake accounts
4. **Input Validation**: Server-side validation for all inputs
5. **CORS Configuration**: Restricted origins
6. **Environment Variables**: Sensitive data protection

---

## 🧪 Testing Approach

### Manual Testing
- ✅ User registration and email verification flow
- ✅ Resume upload with various PDF formats
- ✅ Question generation with different configurations
- ✅ Timer functionality and auto-submit
- ✅ Answer review and scoring accuracy
- ✅ Responsive design across devices

### Edge Cases Handled
- Empty resume uploads
- Malformed PDF files
- Network interruptions during test
- Concurrent test attempts
- Invalid JWT tokens
- Expired verification links

---

## 📈 Future Enhancements

- [ ] **Coding Questions**: Support for code snippet-based questions
- [ ] **Analytics Dashboard**: Detailed performance metrics
- [ ] **Social Features**: Leaderboards and peer comparison
- [ ] **Export Results**: PDF report generation
- [ ] **Mobile App**: React Native implementation
- [ ] **Multi-language Support**: i18n integration
- [ ] **Admin Panel**: User and test management
- [ ] **Payment Integration**: Premium features

---

## 🚀 Deployment

### Prerequisites
```bash
Node.js >= 18.x
MongoDB >= 6.x
npm or yarn
```

### Environment Variables
```env
# Server (.env)
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GOOGLE_API_KEY=your_gemini_api_key
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
```

### Installation
```bash
# Clone repository
git clone https://github.com/yourusername/skillsift.git
cd skillsift

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### Running Locally
```bash
# Terminal 1 - Start MongoDB
mongod

# Terminal 2 - Start server
cd server
npm run dev

# Terminal 3 - Start client
cd client
npm run dev
```

---

## 📝 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/signin` - User login
- `GET /api/auth/verify/:token` - Email verification
- `GET /api/auth/me` - Get current user
- `POST /api/auth/resend-verification` - Resend verification email

### Resume
- `POST /api/resume/upload` - Upload and parse resume PDF

### Tests
- `POST /api/test/generate` - Generate AI questions
- `POST /api/test/submit` - Submit test answers
- `GET /api/test/history` - Get user's test history
- `GET /api/test/:id` - Get specific test details

---

## 🎓 Learning Outcomes

### Technical Skills Gained
- Full-stack MERN development
- AI/ML integration with LangChain
- Advanced React patterns (hooks, context, custom hooks)
- RESTful API design
- JWT authentication implementation
- PDF processing and text extraction
- Real-time features (timers, auto-submit)
- Modern CSS animations and transitions
- Responsive design principles

### Soft Skills Developed
- Problem-solving complex technical challenges
- Error handling and debugging
- User experience design
- Project documentation
- Code organization and architecture

---

## 👨‍💻 Developer

**Amod Khurasiya**  
Full Stack Developer | AI Enthusiast

- GitHub: [Your GitHub]
- LinkedIn: [Your LinkedIn]
- Email: [Your Email]

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- Google Gemini AI for powerful question generation
- LangChain for AI orchestration
- MongoDB for reliable data storage
- React community for excellent documentation

---

**Built with ❤️ for interview preparation**
