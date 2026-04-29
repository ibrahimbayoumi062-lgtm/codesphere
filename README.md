# CodeSphere 🌐

A full-featured multi-skill learning platform built with **Next.js 16**, **TypeScript**, **Tailwind CSS**, and **Prisma**. CodeSphere transforms traditional programming education into a complete digital career ecosystem with 15+ courses, AI-powered assistance, and gamification.

## Features

### 🎓 15+ Courses Across 14 Categories
- **Programming**: Python, JavaScript, C++, HTML/CSS, Advanced Python
- **Design**: UI/UX Design (Figma, Design Principles)
- **Data**: Data Science & Analysis (Excel, Python, Visualization, Statistics)
- **AI**: AI & Machine Learning, AI in Real Life (AI Tools, Automation)
- **Career**: Freelancing & Making Money (Fiverr, Upwork, Portfolio)
- **Skills**: Soft Skills (Problem Solving, Critical Thinking, Time Management)
- **Games**: Game Development (Unity, 2D/3D Games)
- **Security**: Cybersecurity (Ethical Hacking, Password Security)
- **Mobile**: App Development (Flutter, Dart)
- **Content**: Content Creation (Script Writing, Video Editing, Social Media)

### 🔓 All Content is Free & Unlocked
No paywalls, no locked content. Every course, lesson, and video is accessible to everyone.

### 🤖 AI-Powered Learning
- **AI Chat Assistant**: Ask questions, get explanations with code examples
- **AI Code Reviewer**: Paste your code and get instant feedback on quality, bugs, and improvements

### 💻 Built-in Code Editor
- Monaco Editor (VS Code engine) supporting Python, JavaScript, and C++
- Code execution with output panel
- Syntax highlighting and auto-completion

### 🏆 Gamification
- XP points for completing lessons, quizzes, and tasks
- Level system with progress tracking
- Achievement badges (First Steps, Quick Learner, Code Warrior, etc.)
- Global leaderboard

### 🗺️ Career Roadmaps
- Web Developer path
- AI Engineer path
- Data Analyst path
- Game Developer path
- Freelancer path
- Cybersecurity Specialist path
- Content Creator path

### 👥 Community
- Discussion forum
- Ask questions and share projects
- Like and reply to posts

### 📜 Certificates
- Earn certificates upon course completion
- Download and share certificates

### 🌍 Multi-Language Support
- English
- العربية (Arabic) with RTL support
- Deutsch (German)

### 🎨 Theming
- Dark mode, Light mode, System preference
- Modern, clean design with smooth animations
- Mobile-first responsive layout

### 👨‍💼 Admin Dashboard
- Overview with stats (users, courses, certificates)
- Course management
- User management

## Tech Stack

| Technology | Purpose |
|------------|---------|
| Next.js 16 | Full-stack React framework (App Router) |
| TypeScript | Type safety |
| Tailwind CSS | Utility-first styling |
| Prisma 7 | Database ORM |
| SQLite | Database (easily switchable to PostgreSQL) |
| Monaco Editor | Code editor component |
| bcryptjs | Password hashing |
| jsonwebtoken | JWT authentication |
| Lucide React | Icon library |

## Getting Started

### Prerequisites
- Node.js 18+ (recommended: 20+)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/ibrahimbayoumi062-lgtm/codesphere.git
cd codesphere

# Install dependencies
npm install

# Generate Prisma client
npx prisma generate

# Create and seed the database
npx prisma db push
npx prisma db seed

# Start the development server
npm run dev
```

The app will be available at `http://localhost:3000`.

### Demo Accounts
After seeding the database:
- **Admin**: admin@codesphere.com / admin123
- **Demo User**: demo@codesphere.com / demo123

## Project Structure

```
codesphere/
├── prisma/
│   ├── schema.prisma        # Database schema (15 models)
│   └── seed.ts              # Seed data (courses, badges, users)
├── src/
│   ├── app/
│   │   ├── (auth)/           # Login & Signup pages
│   │   ├── (main)/           # Dashboard, Courses, Editor, AI, etc.
│   │   ├── admin/            # Admin dashboard
│   │   ├── api/              # API routes (auth, courses, lessons, AI, code)
│   │   ├── globals.css       # Global styles + dark mode
│   │   ├── layout.tsx        # Root layout
│   │   └── page.tsx          # Landing page
│   ├── components/
│   │   ├── layout/           # Sidebar, Header
│   │   └── ui/               # Button, Card, Input, Badge, Avatar, ProgressBar
│   ├── data/
│   │   ├── courses.ts        # All 15 courses with lessons, quizzes, tasks
│   │   └── translations.ts   # EN/AR/DE translations
│   ├── hooks/
│   │   ├── use-locale.ts     # Multi-language hook
│   │   └── use-theme.ts      # Dark/light mode hook
│   ├── lib/
│   │   ├── auth.ts           # NextAuth configuration
│   │   ├── prisma.ts         # Prisma client singleton
│   │   └── utils.ts          # Utility functions
│   └── types/
│       └── index.ts          # TypeScript interfaces
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## API Documentation

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register new user |
| POST | `/api/auth/login` | Login with email/password |

### Courses
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/courses` | List all published courses |
| GET | `/api/courses/[courseId]` | Get course with lessons |

### Lessons
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/lessons/[lessonId]` | Get lesson with quizzes and tasks |

### AI Assistant
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/ai` | Chat with AI or request code review |

### Code Execution
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/code/run` | Execute code (Python/JS/C++) |

## Environment Variables

Create a `.env` file in the root:

```env
# Database (SQLite default, change for PostgreSQL)
DATABASE_URL="file:./dev.db"

# Auth
JWT_SECRET="your-secret-key-change-in-production"

# OAuth (optional - for Google/Microsoft login)
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
MICROSOFT_CLIENT_ID=""
MICROSOFT_CLIENT_SECRET=""

# AI (optional - for AI assistant)
OPENAI_API_KEY=""
```

## Deployment Guide

### Option 1: Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
# Switch DATABASE_URL to a hosted PostgreSQL (e.g., Neon, Supabase)
```

### Option 2: Docker
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npx prisma generate
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### Option 3: Self-hosted (VPS)
```bash
# On your server
git clone <repo-url>
cd codesphere
npm install
npx prisma generate
npx prisma db push
npx prisma db seed
npm run build
npm start  # or use PM2: pm2 start npm --name codesphere -- start
```

### Switching to PostgreSQL
1. Update `prisma/schema.prisma`: change `provider = "sqlite"` to `provider = "postgresql"`
2. Update `DATABASE_URL` to your PostgreSQL connection string
3. Run `npx prisma db push`
4. Run `npx prisma db seed`

## Video Download / Offline Access

Videos can be downloaded for offline access. The download button on lesson pages triggers a browser download. Downloaded files are standard video files that can be:
- Stored in your device's file manager
- Transferred to other devices via USB, cloud storage, or sharing
- Played with any standard media player

## License

MIT
