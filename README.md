# Campus Connector 🎓

Campus Connector is a modern, student-centric, peer-to-peer knowledge exchange platform. It enables students to share, discover, and monetize high-quality course notes, study guides, and educational resources. By facilitating direct collaboration, Campus Connector helps build an active learning community while letting student contributors earn rewards for their academic efforts.

---

## 🚀 Key Features

*   **Multilingual Support (i18n):** Ready for international campus deployment with fully integrated translations for English, Hindi (हिंदी), Tamil (தமிழ்), Telugu (తెలుగు), Malayalam (മലയാളം), Kannada (ಕನ್ನಡ), Arabic (العربية), German (Deutsch), French (Français), and Spanish (Español).
*   **Decentralized Resource Sharing:** Easily upload study materials in various subjects and categorize them (Programming, Core CS, Mathematics, Web Development, Electronics, Business).
*   **Intuitive Student Dashboard:** Track contributed uploads, monitor earnings, and access purchased study notes in a clean, personalized profile layout.
*   **Flexible Auth Options:** Built-in simulation of local session auth alongside ready-to-use backend JWT authentication for seamless local deployment and scaling.
*   **Interactive Explore Hub:** Comprehensive search, tagging, and filtering mechanism allowing students to find exact resources matching their course syllabus.
*   **Payment & Access Control:** Mock payment processing along with Stripe integration support to unlock notes for a custom period (e.g., 64-day access pass).

---

## 🛠️ Technology Stack

### Frontend
*   **Framework:** React 19 + Vite (Fast Build Tooling)
*   **Routing:** React Router v7
*   **Styling:** Tailwind CSS (Modern, Responsive Utilities)
*   **Internationalization:** `react-i18next` + `i18next-browser-languagedetector`
*   **HTTP Client:** Axios (API interactions)

### Backend
*   **Runtime:** Node.js + Express
*   **Database:** MongoDB via Mongoose ODM
*   **Development Database:** Integrated `mongodb-memory-server` for instant offline testing without local Mongo setup.
*   **Security:** JWT-based Token Authentication, Password hashing with `bcryptjs`, and Zod schema validation.
*   **Payment Processing:** Stripe Node.js SDK (with support for mock transactions).

---

## 📂 Repository Architecture

```text
├── backend/                   # Node.js + Express + Mongoose Backend
│   ├── src/
│   │   ├── index.js           # Server Entry Point
│   │   ├── routes/            # Express Router Endpoints (auth, users, contents, purchases)
│   │   ├── models/            # Mongoose Schemas (User, Content, Purchase)
│   │   ├── seed/              # Sample datasets for instant sandbox populate
│   │   └── middleware/        # Security & error management handlers
│   └── .env.example
│
├── frontend/                  # React + Vite Frontend App
│   ├── src/
│   │   ├── pages/             # App Pages (Home, Explore, Dashboard, Login, Upload)
│   │   ├── components/        # Reusable UI Blocks (Navbar, LangSwitcher)
│   │   ├── context/           # React Context Providers (AuthContext)
│   │   ├── i18n/              # Language setup & resource dictionary
│   │   └── lib/               # Mock data & API helpers
│   └── .env.example
│
└── package.json               # Monorepo configuration and script bindings
```

---

## 💻 Local Development Quickstart

Follow these steps to run the complete environment on your machine:

### 1. Clone & Install Dependencies
First, install the monorepo dependencies from the project root:
```bash
npm install
```

### 2. Configure Environments
Create `.env` config files for both modules by copying their examples:

**For Backend (`backend/.env`):**
```ini
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/campus_connector
USE_IN_MEMORY_MONGO=true
JWT_SECRET=change_me_super_secret
JWT_EXPIRES_IN=7d
PAYMENT_PROVIDER=mock
SEED_ON_START=true
SEED_DEFAULT_PASSWORD=Campus@123
FRONTEND_ORIGIN=http://localhost:5173,http://127.0.0.1:5173
```

**For Frontend (`frontend/.env`):**
```ini
VITE_API_BASE_URL=http://localhost:5000
```

### 3. Start Development Servers
Run the unified dev command at the root to concurrently spin up the React Vite client and Node server:
```bash
npm run dev
```

*   **Web App UI:** [http://localhost:5173](http://localhost:5173)
*   **API Server:** [http://localhost:5000](http://localhost:5000)
