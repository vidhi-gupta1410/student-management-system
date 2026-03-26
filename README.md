# 🎓 EduTrack — Student Management System (MERN Stack)

A full-stack, production-ready Student Management System built with MongoDB, Express.js, React, and Node.js.

---

## 📁 Project Structure

```
student-management/
├── backend/
│   ├── config/
│   │   └── db.js                  # MongoDB Atlas connection
│   ├── controllers/
│   │   ├── authController.js      # Register, login, profile
│   │   ├── studentController.js   # Student CRUD
│   │   ├── classController.js     # Class CRUD
│   │   └── dashboardController.js # Aggregated stats
│   ├── middleware/
│   │   ├── auth.js                # JWT protect + role guard
│   │   └── validate.js            # express-validator handler
│   ├── models/
│   │   ├── User.js                # Admin/user schema
│   │   ├── Student.js             # Student schema
│   │   └── Class.js               # Class schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── studentRoutes.js
│   │   ├── classRoutes.js
│   │   └── dashboardRoutes.js
│   ├── utils/
│   │   └── generateToken.js       # JWT generation
│   ├── .env.example
│   ├── package.json
│   └── server.js                  # Express app entry point
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── common/
    │   │   │   ├── Badge.js
    │   │   │   ├── ConfirmDialog.js
    │   │   │   ├── LoadingSpinner.js
    │   │   │   ├── Modal.js
    │   │   │   ├── ProtectedRoute.js
    │   │   │   └── StatCard.js
    │   │   ├── layout/
    │   │   │   ├── AppLayout.js
    │   │   │   └── Sidebar.js
    │   │   └── student/
    │   │       └── StudentForm.js
    │   ├── context/
    │   │   └── AuthContext.js     # Global auth state (Context API)
    │   ├── pages/
    │   │   ├── auth/
    │   │   │   ├── LoginPage.js
    │   │   │   └── RegisterPage.js
    │   │   ├── admin/
    │   │   │   ├── DashboardPage.js
    │   │   │   ├── ClassesPage.js
    │   │   │   └── ProfilePage.js
    │   │   ├── student/
    │   │   │   ├── StudentsPage.js
    │   │   │   ├── AddStudentPage.js
    │   │   │   └── StudentDetailPage.js
    │   │   └── NotFoundPage.js
    │   ├── services/
    │   │   └── api.js             # Axios instance + all API calls
    │   ├── App.js                 # React Router setup
    │   └── index.js
    ├── .env.example
    ├── tailwind.config.js
    └── package.json
```

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🔐 JWT Authentication | Secure login/register with bcrypt password hashing |
| 👥 Role-Based Access | Admin (full CRUD) and User (read-only) roles |
| 📊 Dashboard | Live stats — total/active students, class breakdown, gender chart |
| 🧑‍🎓 Student CRUD | Add, view, edit, delete students with full profile |
| 🏫 Class Management | Create classes, assign students, see class rosters |
| 🔍 Search & Filter | Search by name/email/roll, filter by status/gender/class |
| 📄 Pagination | Server-side pagination for scalability |
| 📱 Responsive UI | Works beautifully on mobile, tablet, and desktop |
| 🔔 Notifications | Toast notifications for all user actions |
| ⚡ Loading States | Spinners and skeleton loading throughout |

---

## 🚀 Local Setup

### Prerequisites
- Node.js v18+
- npm or yarn
- MongoDB Atlas account (free tier works)

---

### 1. Clone the repository

```bash
git clone https://github.com/your-username/student-management.git
cd student-management
```

---

### 2. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env`:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster0.xxxxx.mongodb.net/student-management
JWT_SECRET=change_this_to_a_long_random_string_at_least_32_chars
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:3000
```

Start the backend:
```bash
npm run dev       # development (nodemon)
# or
npm start         # production
```

Backend runs on: `http://localhost:5000`

---

### 3. Frontend setup

```bash
cd ../frontend
npm install
cp .env.example .env
```

Edit `frontend/.env`:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

Start the frontend:
```bash
npm start
```

Frontend runs on: `http://localhost:3000`

---

### 4. Create your first admin

1. Open `http://localhost:3000/register`
2. Fill in your details, select **Admin** role
3. You'll be redirected to the dashboard

---

## 🌐 Deployment

### Backend → Render

1. Push your code to GitHub
2. Go to [render.com](https://render.com) → New Web Service
3. Connect your repo, set:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
4. Add all environment variables from `.env.example`
5. Set `FRONTEND_URL` to your Vercel URL

### Frontend → Vercel

1. Go to [vercel.com](https://vercel.com) → New Project
2. Connect your repo, set:
   - **Root Directory**: `frontend`
   - **Framework**: Create React App
3. Add environment variable:
   - `REACT_APP_API_URL` = your Render backend URL + `/api`
4. Deploy!

---

## 🔗 API Reference

### Auth
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/auth/register` | Public | Register new user |
| POST | `/api/auth/login` | Public | Login & get JWT |
| GET | `/api/auth/me` | Private | Get current user |
| PUT | `/api/auth/update-profile` | Private | Update name/password |

### Students
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/students` | Private | List with search/filter/pagination |
| GET | `/api/students/:id` | Private | Get one student |
| POST | `/api/students` | Admin | Create student |
| PUT | `/api/students/:id` | Admin | Update student |
| DELETE | `/api/students/:id` | Admin | Delete student |

### Classes
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/classes` | Private | List all classes |
| GET | `/api/classes/:id` | Private | Get class + students |
| POST | `/api/classes` | Admin | Create class |
| PUT | `/api/classes/:id` | Admin | Update class |
| DELETE | `/api/classes/:id` | Admin | Delete + unassign |

### Dashboard
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/dashboard/stats` | Private | Aggregated stats |

---

## 🛡️ Security Features

- Passwords hashed with **bcrypt** (12 salt rounds)
- JWT tokens with configurable expiry
- Role-based middleware on every protected route
- Input validation with **express-validator** (backend)
- Frontend form validation before API calls
- CORS configured to specific frontend URL
- Passwords never returned in API responses (`select: false`)

---

## 🧰 Tech Stack

**Backend**
- Node.js + Express.js
- MongoDB + Mongoose ODM
- JWT + bcryptjs
- express-validator
- morgan (logging)

**Frontend**
- React 18 + React Router v6
- Tailwind CSS (custom design system)
- Axios (with interceptors)
- Context API (global auth state)
- react-hot-toast (notifications)
- lucide-react (icons)
- Custom fonts: Syne + Plus Jakarta Sans

---

## 📝 License

MIT — feel free to use and modify for your projects.
