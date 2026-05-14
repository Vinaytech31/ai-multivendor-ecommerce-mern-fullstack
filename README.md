# 🚀 Rebel's Kart: AI-Powered Premium E-commerce

Rebel's Kart is a next-generation, full-stack MERN e-commerce platform designed with a **Warm Minimalist** aesthetic and powered by **AI-driven features**. It provides a seamless experience for both customers and sellers through a unified, high-performance architecture.

![Rebel's Kart Banner](https://images.unsplash.com/photo-1557821552-17105176677c?w=1200&q=80) <img width="1356" height="710" alt="Screenshot 2026-05-12 142730" src="https://github.com/user-attachments/assets/c3b19513-a2ac-4c34-9d94-d43abb367f5b" />


---

## ✨ Features

### 🛍️ For Customers
- **AI-Adaptive UI**: Responsive design with stunning animations powered by Framer Motion.
- **Dual-Persona Auth**: Seamless login/signup for both Customers and Sellers.
- **Smart Product Discovery**: AI-recommended products and advanced filtering.
- **Premium Cart Experience**: Glassmorphic cart drawer with real-time updates.
- **Secure Checkout**: Integrated order management and secure data handling.

### 🏪 For Sellers
- **Unified Dashboard**: Comprehensive overview of products and sales.
- **AI-Assisted Listing**: Streamlined product creation with AI asset support.
- **Inventory Management**: Real-time control over product listings.

### 🤖 AI Integration
- **Gemini AI Chat**: Intelligent shopping assistant to help users find products.
- **AI Recommendation Engine**: Smart product suggestions based on user behavior.

---

## 🏗️ Project Structure

The project follows a modern, unified MERN stack architecture using **Workspaces**:

```text
/ Ai Multo Ecommerce
├── backend/            # Express.js API & MongoDB
│   ├── src/
│   │   ├── config/     # Database & AI configuration
│   │   ├── controllers/# Business logic
│   │   ├── models/     # Mongoose schemas
│   │   ├── routes/     # API endpoints
│   │   └── middleware/ # Auth & Security
│   └── .env            # Backend environment variables
│
├── frontend/           # React + Vite + Tailwind CSS SPA
│   ├── src/
│   │   ├── components/ # Premium UI components (Framer Motion)
│   │   ├── pages/      # Route-level views
│   │   ├── context/    # Auth & Cart State
│   │   ├── lib/        # API client (Axios)
│   │   └── hooks/      # Custom React hooks
│   └── vite.config.ts  # Vite & Proxy configuration
│
└── package.json        # Root workspace manager
```

---

## 🛠️ Technology Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Framer Motion, Lucide React.
- **Backend**: Node.js, Express.js, TypeScript.
- **Database**: MongoDB (Mongoose).
- **Authentication**: JWT (JSON Web Tokens) with secure local storage.
- **AI**: Google Gemini AI Integration.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas)

### 1. Clone & Install
```bash
# Clone the repository
git clone https://github.com/Vinaytech31/ai-multivendor-ecommerce-mern-fullstack.git

# Navigate to the project directory
cd ai-multivendor-ecommerce-mern-fullstack

# Install all dependencies (Root, Frontend, Backend)
npm install
npm run install-all
```

### 2. Environment Setup
Create a `.env` file in the `backend/` directory:
```env
MONGODB_URI=mongodb://localhost:27017/rebel-kart
JWT_SECRET=your_secret_key
GOOGLE_API_KEY=your_gemini_api_key
```

### 3. Run Development Server
```bash
# Start both Backend & Frontend simultaneously
npm run dev
```

The application will be available at:
- **Frontend**: [http://localhost:3000](http://localhost:3000)
- **Backend API**: [http://localhost:5000](http://localhost:5000)

---

## 🎨 Design Philosophy: Warm Minimalism
Rebel's Kart uses a curated color palette and typography to create a premium feel:
- **Primary**: Slate 900 (Deep Contrast)
- **Accent**: Indigo/Primary 600 (Actionable)
- **Background**: Slate 50 (Clean Canvas)
- **Animations**: Subtle, spring-based transitions for a tactile feel.

---

Developed with ❤️ by the RebelsKart Team.
