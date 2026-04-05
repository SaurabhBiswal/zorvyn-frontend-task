# Zorvyn Finance Dashboard - Frontend Intern Assignment

A premium, interactive finance dashboard built with **React (Vite)** and **Vanilla CSS**. This project demonstrates high-end UI/UX, modular component architecture, and fintech-focused data handling.

## 🚀 Live Demo & Selection Strategy
This submission was designed to exceed the core requirements by incorporating:
- **Industrial Aesthetic**: A high-contrast "Midnight" theme inspired by leading fintech platforms like Stripe and Revolut.
- **Glassmorphism UI**: Modern backdrop filters and gradient overlays for a premium feel.
- **Micro-Animations**: Framer Motion transitions for smooth entrances and state changes (e.g., filtering/adding transactions).
- **Role-Based Simulation**: A built-in simulator to demonstrate conditional rendering for "Admin" vs "Viewer" roles.

## ✨ Key Features
- **Dashboard Overview**: 
    - Summary Cards (Total Balance, Income, Expenses) with real-time calculations.
    - **Portfolio Trend**: Interactive Area Chart with gradient fills (Recharts).
    - **Spending Breakdown**: Categorical Pie Chart for fast data visualization.
- **Transactions Section**:
    - Global Search & Filtering (Search by merchant/category).
    - Dynamic Sorting (Newest first).
    - Admin-only "Add/Delete" functionality.
- **Smart Insights**:
    - Automated detection of highest spending categories.
    - Monthly cash flow status alerts (Positive vs Caution).
- **State Management**:
    - Centralized `AppContext` with `useMemo` for performance-optimized filtering.
    - **Data Persistence**: Transactions are saved to `localStorage`.

## 🛠️ Tech Stack
- **Framework**: React 18 (Vite)
- **Styling**: Vanilla CSS (Custom Variable System)
- **Icons**: Lucide React
- **Visualization**: Recharts
- **Animations**: Framer Motion
- **Performance**: Tailwind Merge & Clsx

## 📂 Project Structure
```text
src/
├── components/      # Atomic UI components (Sidebar, Dashboard)
├── state/           # AppContext & State Logic
├── index.css        # Global Design System (Themes & Glassmorphism)
└── App.jsx          # Root Layout & Routing Logic
```

## ⚙️ Setup Instructions
1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd zorvyn-frontend-intern-task
   ```
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Run in development**:
   ```bash
   npm run dev
   ```
4. **Build for production**:
   ```bash
   npm run build
   ```

## 🛡️ Security & Integrity Simulation
While this is a frontend-only task, I've simulated:
- **Transactional Integrity**: Logic to prevent Viewer roles from modifying state.
- **Persistence Layer**: Mocking an API interaction via `localStorage` to show an understanding of data lifecycles.

---
**Developed by Saurabh Biswal**  
*Applying for Frontend Developer Intern @ Zorvyn*
