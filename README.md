# Zorvyn Finance Dashboard - Frontend Intern Assignment

Live Demo: https://zorvyn-frontend-task-rose.vercel.app/

A fully functional, interactive finance dashboard built to demonstrate frontend development capabilities. This project incorporates modern UI design, state management, and data handling techniques focusing on financial activity tracking.

## Overview of Approach

This project was built from the ground up prioritizing modularity, clean architecture, and user experience. 

- Technology Stack: Built using React 18 and Vite for fast development and rendering.
- State Management: Uses React's Context API (AppContext) combined with useMemo to ensure global state (transactions, theming, filters) is efficiently managed without prop drilling. Data persistence is handled via Local Storage to mimic a database connection across page reloads.
- Styling Architecture: Driven by Tailwind CSS to ensure a highly responsive, atomic CSS design system. Custom Tailwind configuration was used to enforce a premium, high-contrast dark/light mode aesthetic.
- Component Design: The application is split into atomic components (Sidebar, Dashboard) allowing for clean separation of concerns and easier maintainability.

## Explanation of Features

### Core Features

1. Dashboard Summary
   - Displays real-time calculations for Total Balance, Monthly Growth, and System Burn.
   - Features an interactive Area Chart (Recharts) visualizing balance trends over the past days.
   - Includes a categorical Pie Chart breaking down asset allocation (e.g., Food, Rent, Utilities).

2. Transaction Ledger
   - A fully verified ledger mapping all mock transactions.
   - Users can filter by category to quickly observe categorical spending.
   - Includes full timestamp formatting and merchant details.

3. Role-Based Access Control (RBAC) Simulation
   - Implements a simulated Admin vs Viewer toggle in the Sidebar.
   - Viewer: Can only visualize data; write-access actions are disabled and hidden.
   - Admin: Has full authorization to interact with and delete specific transactions.

4. Dynamic Insights
   - An intelligent "Flow Insight" panel that automatically calculates the user's highest spending category and alerts them to consider adjusting their asset flow.

### Optional Enhancements Implemented

- Dark Mode Toggle: A fully functional light and dark theme switcher that persists across sessions.
- Data Persistence: All transaction creations, deletions, and theme choices are saved directly to the browser's localStorage.
- Export to CSV: A functional utility allowing users to instantly download a raw data file of all active transactions in the ledger.
- Advanced Sorting: The transaction ledger includes a dropdown to sort data by chronological order (Newest/Oldest) or financial weight (Amount High/Low).
- Fluid Animations: Integration of Framer Motion to provide structural transition routing and smooth layout recalculations as elements enter or exit the DOM.

## Setup Instructions

Follow these steps to run the project locally on your machine.

1. Clone or extract the project directory.
2. Open your terminal and navigate into the root folder:
   cd "zorvyn frontend intern task"
3. Install the required Node dependencies:
   npm install
4. Start the local Vite development server:
   npm run dev
5. Open your browser and navigate to the provided local host address (usually http://localhost:5173).

## Developer Note
Developed by Saurabh Biswal
Applying for Frontend Developer Intern at Zorvyn
