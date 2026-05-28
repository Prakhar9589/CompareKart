# 🛒 CompareKart — Premium Price Comparison Platform

CompareKart is a state-of-the-art, full-stack MERN (MongoDB, Express, React, Node) application that compares real-time products across top e-commerce platforms like **Amazon** and **Flipkart**. It features an elegant glassmorphic user interface, intelligent tokenized search, seasonal collections, secure user authentication, and persistent wishlists.

---

## ✨ Features

*   **⚡ Real-Time Price Comparison**: Side-by-side pricing from Amazon and Flipkart with custom **"✓ Best Price"** badges.
*   **🔍 Intelligent Search**: Advanced search algorithm that matches queries across product descriptions and categories.
*   **🎉 Cultural & Seasonal Curation**: Specialized product recommendations filtered dynamically for festivals (Holi, Diwali, Makar Sankranti) and seasons (Winter Warmers).
*   **❤️ Persistent Wishlist**: Quick-save favorite items directly from product cards with interactive toggle states.
*   **🔒 Secure Accounts**: JWT-based stateless user registration and login portals.
*   **📱 Glassmorphic UI**: Ultra-premium UI designed with custom smooth micro-animations and full responsive layouts.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React (v19), Vite, TailwindCSS, React Router DOM, Axios |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB, Mongoose |
| **Security** | JSON Web Tokens (JWT), bcryptjs hashing |

---

## 📁 Project Structure

```text
├── backend/
│   ├── middleware/        # Authentication & security checks
│   ├── models/            # MongoDB schema models (User, Products)
│   ├── routes/            # REST API Routes (auth, registry)
│   └── server.js          # Express server configuration
│
└── frontend/
    ├── public/            # Public static resources
    └── src/
        ├── assets/        # Visual components and UI assets
        ├── context/       # Auth & Wishlist context providers
        ├── data/          # Product datasets
        ├── pages/         # View layers (Main, Wishlist, Login, Register, Dashboard)
        ├── App.jsx        # Routing configuration
        └── main.jsx       # Client-side React hydration
```

---

## 🚀 Local Installation & Setup

Follow these simple steps to run CompareKart locally on your computer.

### 📋 Prerequisites
Make sure you have [Node.js](https://nodejs.org/) and [MongoDB](https://www.mongodb.com/) installed.

### 1. Setup the Backend API
1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install the necessary packages:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend/` directory:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_super_secret_jwt_key
   ```
4. Start the backend dev server:
   ```bash
   npm run dev
   ```

### 2. Setup the Frontend Web App
1. Open a new terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install the frontend dependencies:
   ```bash
   npm install
   ```
3. Start the Vite local server:
   ```bash
   npm run dev
   ```
4. Click the local link displayed in your terminal (usually `http://localhost:5173`) to launch CompareKart!

---

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).
