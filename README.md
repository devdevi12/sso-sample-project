# 🔐 Google SSO Sample Project

This project demonstrates how to integrate **Google Login (OAuth 2.0)** with a **React frontend** and a **Node.js + Express backend** using **JWT authentication**.

---

## 🚀 Features

- Login using Google account  
- Secure JWT-based authentication  
- Protected dashboard page  
- Login / Logout flow  
- Separate frontend and backend setup  

---

## 🧩 Project Structure

sso-sample-project/
│
├── backend/
│ ├── controllers/auth.controller.js
│ ├── routes/auth.routes.js
│ ├── server.js
│ └── .env
│
├── frontend/
│ ├── src/components/GoogleLoginButton.jsx
│ ├── src/pages/LoginPage.jsx
│ ├── src/pages/DashboardPage.jsx
│ ├── src/services/auth.service.js
│ ├── src/utils/apiClient.js
│ ├── src/App.jsx
│ └── .env
│
└── .gitignore

---

## ⚙️ Setup Instructions

### 1️⃣ Create Google OAuth Client ID
1. Go to [Google Cloud Console](https://console.cloud.google.com/).  
2. Create a new project → Enable **OAuth consent screen**.  
3. Go to **Credentials → Create Credentials → OAuth Client ID**.  
4. Choose **Web application** and add:
   - **Authorized JavaScript origin:** `http://localhost:3000`
   - **Authorized redirect URI:** `http://localhost:3000`
5. Copy your **Client ID**.

---

### 2️⃣ Add Environment Files

**Frontend (.env)**
REACT_APP_GOOGLE_CLIENT_ID=your_google_client_id_here

**Backend (.env)**
PORT=5000
GOOGLE_CLIENT_ID=your_google_client_id_here
JWT_SECRET=your_jwt_secret_key_here

---

### 3️⃣ Install Dependencies

# Frontend
cd frontend
npm install

# Backend
cd ../backend
npm install
4️⃣ Run the Project

# Start backend
cd backend
npm start

# Start frontend (in another terminal)
cd ../frontend
npm start
Visit 👉 http://localhost:3000

🧠 How It Works (Simple Explanation)

1) You click the “Sign in with Google” button on the frontend.
2) Google shows a popup — you select your account and approve.
3) Google returns a token to your app.
4) The frontend sends that token to the backend.
5) The backend verifies it with Google servers to confirm it’s real.
6) Once verified, backend creates its own JWT token and sends it back.
7) The frontend stores this JWT in localStorage.
8) When visiting the dashboard, the JWT is checked for authentication.
9) On logout, the JWT is removed and you’re redirected to login.

🧰 Tech Stack
Frontend: React, Axios, @react-oauth/google
Backend: Node.js, Express, google-auth-library, jsonwebtoken, dotenv, cors

👩‍💻 Author
Devika Yalamati
Full Stack Software Engineer

📜 License
This project is open-source under the MIT License.
