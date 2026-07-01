# 🔧 Job Portal — Backend

A RESTful API built with **Node.js + Express**, powering a full-stack job portal with JWT authentication, role-based access control, Cloudinary resume uploads, and MongoDB Atlas as the database.

🔗 **Live API:** [Deployed on Render](https://job-portal-backend-b74u.onrender.com)  
🔗 **Frontend Repo:** [job-portal-frontend](https://github.com/kranthikumar33/job-portal-frontend)  
🌐 **Live App:** [job-portal-frontend-seven-neon.vercel.app](https://job-portal-frontend-seven-neon.vercel.app)

---

## ✨ Features

- JWT authentication stored in **HTTP-only cookies**
- **Role-based access control** — Student vs Recruiter routes protected via middleware
- **18 REST API endpoints** across users, jobs, companies, and applications
- Resume upload to **Cloudinary** via Multer memory storage
- **IDOR vulnerability fix** — recruiters can only modify their own jobs/companies
- Dynamic **CORS** configured via `CLIENT_URL` environment variable
- Input validation using **express-validator**
- Login persistence via `/me` endpoint

---

## 🛠️ Tech Stack

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![Cloudinary](https://img.shields.io/badge/Cloudinary-3448C5?style=for-the-badge&logo=cloudinary&logoColor=white)
![Render](https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=white)

---

## 📁 Project Structure

```
Backend/
├── config/
│   └── cloudinary.js         # Cloudinary configuration
├── controllers/
│   ├── application.controller.js  # Apply, get applicants, update status
│   ├── company.controller.js      # Register, get, update company
│   ├── job.controller.js          # Post, get, edit, delete jobs
│   └── user.controller.js         # Register, login, logout, /me
├── middleware/
│   ├── isAuthenticated.js    # JWT cookie verification
│   └── validators.js         # express-validator rules
├── models/
│   ├── application.model.js  # Application schema (student + job ref)
│   ├── company.model.js      # Company schema
│   ├── job.model.js          # Job schema with timestamps
│   └── user.model.js         # User schema (role: student | recruiter)
├── routes/
│   ├── application.routes.js
│   ├── company.routes.js
│   ├── job.routes.js
│   └── user.routes.js
├── utils/
│   └── db.js                 # MongoDB Atlas connection
├── .env
├── index.js                  # Express app entry point
└── package.json
```

---

## 🔌 API Endpoints

### 👤 User
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/user/register` | Register as student or recruiter | ❌ |
| POST | `/api/user/login` | Login and receive JWT cookie | ❌ |
| GET | `/api/user/logout` | Clear JWT cookie | ✅ |
| GET | `/api/user/me` | Get logged-in user (login persistence) | ✅ |
| PUT | `/api/user/profile/update` | Update profile + resume upload | ✅ |

### 🏢 Company
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/company/register` | Register a company | ✅ Recruiter |
| GET | `/api/company/get` | Get recruiter's companies | ✅ Recruiter |
| GET | `/api/company/get/:id` | Get single company | ✅ Recruiter |
| PUT | `/api/company/update/:id` | Update company (IDOR protected) | ✅ Recruiter |

### 💼 Job
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/job/post` | Post a new job | ✅ Recruiter |
| GET | `/api/job/get` | Get all jobs (student browse) | ✅ |
| GET | `/api/job/getadminjobs` | Get recruiter's own jobs | ✅ Recruiter |
| GET | `/api/job/get/:id` | Get single job detail | ✅ |
| PUT | `/api/job/edit/:id` | Edit job (IDOR protected) | ✅ Recruiter |
| DELETE | `/api/job/delete/:id` | Delete job | ✅ Recruiter |

### 📋 Application
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/application/apply/:jobId` | Apply for a job | ✅ Student |
| GET | `/api/application/get` | Get student's applications | ✅ Student |
| GET | `/api/application/:jobId/applicants` | Get applicants for a job | ✅ Recruiter |
| PUT | `/api/application/status/:id/update` | Accept or reject applicant | ✅ Recruiter |

---

## ⚙️ Getting Started

### Prerequisites
- Node.js v18+
- MongoDB Atlas account
- Cloudinary account

### Installation

```bash
# Clone the repo
git clone https://github.com/kranthikumar33/job-portal-backend.git
cd job-portal-backend

# Install dependencies
npm install
```

### Environment Variables

Create a `.env` file in the root:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Run Locally

```bash
node index.js
```

API runs at `http://localhost:5000`

---

## 🔐 Security Highlights

- JWT stored in **HTTP-only cookies** — not accessible via JavaScript
- `sameSite: "none"` + `secure: true` in production for cross-domain cookie support
- **IDOR fix** — ownership check before any update/delete on jobs and companies
- Dynamic CORS via `CLIENT_URL` env variable — no hardcoded origins
- Input validation on all auth routes via express-validator

---

## 🚀 Deployment

Deployed on **Render** (free tier). Environment variables configured in Render dashboard.

---

## 🔗 Related

- 🎨 [Frontend Repo (React + Vite)](https://github.com/kranthikumar33/job-portal-frontend)

---

## 👤 Author

**Kranthi Kumar**  
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=flat&logo=linkedin&logoColor=white)](https://linkedin.com/in/kranthi-kumar-chowdam)
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=flat&logo=github&logoColor=white)](https://github.com/kranthikumar33)
