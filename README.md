# PureAir Website

A full-stack web application for PureAir, a nonprofit organization focused on environmental initiatives. The website includes public pages for information and donations, plus a volunteer portal with admin and volunteer dashboards for managing CSV data submissions.

## Table of Contents
- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running the Application](#running-the-application)
- [Frontend Details](#frontend-details)
  - [Pages & Routes](#pages--routes)
  - [Key Dependencies](#key-dependencies)
  - [Theming](#theming)
- [Backend Details](#backend-details)
  - [API Endpoints](#api-endpoints)
  - [Authentication](#authentication)
  - [Data Storage](#data-storage)
- [User Roles & Permissions](#user-roles--permissions)
- [Features](#features)
- [Development Workflow](#development-workflow)
- [Troubleshooting](#troubleshooting)

## Project Overview

PureAir is a nonprofit website that provides:
- **Public Pages**: Information about the organization, mission, impact, and donation opportunities
- **Volunteer Portal**: Secure login system for volunteers to submit CSV data files
- **Admin Dashboard**: Management interface for administrators to review submissions and manage users

## Tech Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool and development server
- **React Router 6** - Client-side routing
- **Material-UI (MUI)** - Component library
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **EmailJS** - Contact form integration
- **Recharts** - Data visualization
- **React PDF** - PDF viewing

### Backend
- **Flask** - Python web framework
- **Flask-CORS** - Cross-origin resource sharing
- **bcrypt** - Password hashing
- **JSON** - File-based data storage

## Project Structure

```
PureAirBackandFront/
├── frontend/                    # React frontend application
│   ├── src/
│   │   ├── Pages/              # Page components
│   │   │   ├── Home/           # Landing page
│   │   │   ├── AboutUs/        # About page
│   │   │   ├── OurMission/     # Mission and values
│   │   │   ├── Impact/         # Impact metrics
│   │   │   ├── JoinUs/         # Join/volunteer info
│   │   │   ├── Donate/         # Donation page
│   │   │   ├── DonationPage/   # Donation embed
│   │   │   ├── Contacts/       # Contact page
│   │   │   ├── VolunteerPortal/ # Login and dashboards
│   │   │   └── GlobalComponents/ # Shared components
│   │   ├── assets/             # Images and static files
│   │   ├── pdfs/               # PDF documents
│   │   ├── App.jsx             # Main app component with routing
│   │   ├── main.jsx            # Entry point
│   │   └── theme.js            # MUI theme configuration
│   ├── public/                 # Public assets
│   ├── index.html              # HTML template
│   ├── package.json            # Dependencies
│   ├── vite.config.js          # Vite configuration
│   └── tailwind.config.js      # Tailwind configuration
│
└── backend/                    # Flask backend server
    ├── main.py                 # Main API server
    ├── create_admin.py         # Admin account creation script
    ├── requirements.txt        # Python dependencies
    └── private/                # Private data directory
        ├── users.json          # User accounts database
        ├── submissions.json    # CSV submissions metadata
        └── uploads/            # Uploaded CSV files (created on first upload)
```

## Getting Started

### Prerequisites

- **Node.js** (v16 or higher) and npm
- **Python 3.8+**
- **Git**

### Installation

#### 1. Clone the Repository
```bash
git clone <repository-url>
cd PureAirBackandFront
```

#### 2. Frontend Setup
```bash
cd frontend
npm install
```

#### 3. Backend Setup
```bash
cd ../backend
pip install -r requirements.txt
```

#### 4. Create Required Files

The backend requires two JSON files in the `private/` directory:

**`backend/private/users.json`:**
```json
{
  "users": []
}
```

**`backend/private/submissions.json`:**
```json
{
  "submissions": []
}
```

#### 5. Create Admin Account

Run the admin creation script to create your first admin account:
```bash
cd backend
python create_admin.py
```

Follow the prompts to enter:
- Admin username
- Password (minimum 6 characters)
- Admin name

### Running the Application

You need to run both frontend and backend servers simultaneously.

#### Terminal 1 - Backend Server
```bash
cd backend
python main.py
```
The API server will start on `http://localhost:5000`

#### Terminal 2 - Frontend Development Server
```bash
cd frontend
npm run dev
```
The website will be available at `http://localhost:5173`

## Frontend Details

### Pages & Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | Home | Landing page with welcome banner and news |
| `/about-us` | AboutUs | Organization history and story |
| `/our-mission` | OurMission | Mission statement and values |
| `/impact` | Impact | Impact metrics and achievements |
| `/join-us` | JoinUs | Volunteer and partnership opportunities |
| `/donate` | Donate | Donation information and FAQ |
| `/donation-page` | DonationPage | Embedded donation form |
| `/contacts` | Contacts | Contact form and team information |
| `/volunteer-portal` | VolunteerPortal | Login page (no navbar) |
| `/volunteer-portal/volunteer` | VolunteerDashboard | Volunteer dashboard for CSV uploads |
| `/volunteer-portal/admin` | AdminDashboard | Admin dashboard for managing users and submissions |

### Key Dependencies

- **@mui/material** - UI components (buttons, cards, forms, etc.)
- **react-router-dom** - Page navigation
- **emailjs-com** - Contact form email integration
- **framer-motion** - Smooth animations
- **recharts** - Dashboard charts
- **react-slick** / **swiper** - Carousels
- **lucide-react** - Icon library

### Theming

The application uses a custom Material-UI theme defined in `src/theme.js`:

**Color Palette:**
- Primary Green: `#3d7042` (dark green), `#71B793` (light green)
- Secondary Purple: `#8A1B6A`, `#f8c1f8` (light purple)
- Text: Dark green and purple shades

All components automatically inherit these theme colors.

## Backend Details

### API Endpoints

#### Authentication
- **POST** `/api/login` - User login (returns session cookie)
- **GET** `/api/validate` - Validate session token
- **POST** `/api/logout` - User logout (clears session)
- **POST** `/api/change-password` - Change user password

#### User Management (Admin Only)
- **GET** `/api/users` - Get all users
- **POST** `/api/users` - Create new user
- **DELETE** `/api/users/<username>` - Delete user

#### Volunteers (Admin Only)
- **GET** `/api/volunteers` - Get all volunteer users with submission counts
- **GET** `/api/volunteers/<user_id>/submissions` - Get submissions for specific volunteer

#### Submissions
- **POST** `/api/upload` - Upload CSV file
- **GET** `/api/submissions` - Get submissions (user's own or all if admin)
- **GET** `/api/submissions/<id>` - Get CSV file content
- **GET** `/api/submissions/<id>/download` - Download CSV file
- **PATCH** `/api/submissions/<id>/status` - Update status (admin only)
- **DELETE** `/api/submissions/<id>` - Delete submission

#### Statistics
- **GET** `/api/stats` - Get dashboard statistics (role-specific)

### Authentication

The backend uses **session-based authentication** with HTTP-only cookies:

1. User logs in with username/password
2. Server validates credentials against hashed passwords in `users.json`
3. Server creates a session token (random 32-byte hex)
4. Token stored in HTTP-only cookie (24-hour expiration)
5. Client automatically sends cookie with subsequent requests
6. Server validates token on protected routes

**Security Features:**
- Passwords hashed with bcrypt
- HTTP-only cookies (not accessible via JavaScript)
- Session expiration (24 hours)
- Role-based access control (admin vs volunteer)

### Data Storage

The backend uses **JSON files** for data persistence:

#### `users.json` Structure
```json
{
  "users": [
    {
      "id": 123456,
      "username": "admin",
      "password": "$2b$12$...",  // bcrypt hash
      "name": "Admin User",
      "role": "admin",           // "admin" or "volunteer"
      "created_at": "2026-01-25 10:00",
      "last_login": "2026-01-25 14:30"
    }
  ]
}
```

#### `submissions.json` Structure
```json
{
  "submissions": [
    {
      "id": 789012,
      "filename": "abc123def456.csv",  // Random UUID
      "display_name": "username-2026-01-25",
      "user_id": 123456,
      "status": 1,                     // 1=pending, 2=approved, 3=rejected
      "row_count": 150,
      "submitted_at": "2026-01-25 14:30"
    }
  ]
}
```

## User Roles & Permissions

### Volunteer Role
- Upload CSV files
- View own submissions
- Download own CSV files
- Delete own submissions
- Change own password
- View personal statistics

### Admin Role
**All volunteer permissions plus:**
- View all users
- Create new users (admin or volunteer)
- Delete users (except root admin)
- View all submissions from all users
- Approve/reject submissions
- Download any CSV file
- Reset any user's password
- View comprehensive statistics

## Features

### Public Website Features
- **Responsive Design** - Mobile-friendly layout
- **Navigation** - Smooth routing with conditional navbar
- **Contact Form** - EmailJS integration for inquiries
- **Donation Integration** - Embedded donation forms
- **Content Pages** - Mission, impact, team information
- **Image Carousels** - Visual content presentation

### Volunteer Portal Features
- **Secure Login** - Session-based authentication
- **CSV Upload** - File validation (max 5MB, UTF-8, valid CSV)
- **File Preview** - View uploaded CSV data
- **Submission Tracking** - Track pending/approved/rejected status
- **Statistics Dashboard** - Personal submission metrics

### Admin Dashboard Features
- **User Management** - Create, view, delete users
- **Volunteer Overview** - See all volunteers and submission counts
- **Submission Review** - View all CSVs from all users
- **Status Management** - Approve/reject submissions
- **CSV Viewer** - Preview CSV content in browser
- **Download Center** - Download any CSV file
- **Statistics** - System-wide metrics and recent activity

## Development Workflow

### Frontend Development

**Start dev server:**
```bash
cd frontend
npm run dev
```

**Build for production:**
```bash
npm run build
```

**Lint code:**
```bash
npm run lint
```

**Preview production build:**
```bash
npm run preview
```

### Backend Development

**Run development server:**
```bash
cd backend
python main.py
```
Debug mode is enabled by default (auto-reload on file changes)

**Create admin accounts:**
```bash
python create_admin.py
```

### File Validation Rules (CSV Upload)
- File must be `.csv` extension
- Maximum size: 5MB
- Encoding: UTF-8
- Must have header row
- Must have at least one data row
- Columns cannot be empty

### Database Maintenance
- User IDs and Submission IDs are randomly generated 6-byte integers
- Files are stored with UUID filenames to prevent conflicts
- Display names follow format: `{username}-{YYYY-MM-DD}`

## Troubleshooting

### Common Issues

**Frontend won't start:**
- Ensure Node.js is installed: `node --version`
- Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check port 5173 isn't already in use

**Backend won't start:**
- Ensure Python 3.8+ is installed: `python --version`
- Install requirements: `pip install -r requirements.txt`
- Check port 5000 isn't already in use
- Verify `private/users.json` and `private/submissions.json` exist

**Login not working:**
- Check browser console for errors
- Verify backend is running on port 5000
- Check CORS configuration in `main.py`
- Ensure cookies are enabled in browser
- Verify user exists in `users.json`

**CSV upload fails:**
- Check file is valid CSV format
- Ensure file is under 5MB
- Verify file has UTF-8 encoding
- Check backend logs for specific error

**CORS errors:**
- Backend CORS is configured for `http://localhost:5173`
- If using different port, update CORS origins in `main.py`:
  ```python
  CORS(app, supports_credentials=True, origins=['http://localhost:YOUR_PORT'])
  ```

**Session expires immediately:**
- Check system clock is correct
- Verify cookie settings in browser
- Ensure `secure=False` in development (no HTTPS)

### Production Deployment Notes

When deploying to production:

1. **Frontend:**
   - Run `npm run build` to create optimized build
   - Serve `dist/` folder with static file server
   - Update API URLs if backend on different domain

2. **Backend:**
   - Set `debug=False` in `main.py`
   - Use production WSGI server (gunicorn, waitress)
   - Update CORS origins to production domain
   - Set `secure=True` for cookies (requires HTTPS)
   - Use proper database instead of JSON files
   - Implement Redis for session storage
   - Add proper logging
   - Implement rate limiting
   - Add SSL/TLS certificates

3. **Security:**
   - Enable HTTPS
   - Use environment variables for sensitive config
   - Implement CSRF protection
   - Add input sanitization
   - Regular security audits
   - Backup user data and submissions

## Additional Resources

- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [Material-UI Documentation](https://mui.com/)
- [Flask Documentation](https://flask.palletsprojects.com/)
- [React Router Documentation](https://reactrouter.com/)

---

**Note:** This project currently uses JSON files for data storage, which is suitable for development and small-scale deployment. For production use with many users, consider migrating to a proper database (PostgreSQL, MySQL, MongoDB, etc.).
