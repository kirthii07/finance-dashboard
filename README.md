# Finance Dashboard UI

A beautifully designed, responsive, and interactive frontend for a personal finance dashboard.

## Overview

This project was built to evaluate frontend development skills, specifically focusing on UI/UX design, component structure, state management, and modern React practices.

### Features

- **Dashboard Overview**: View total balance, income, expenses, and savings rate. Features interactive charts for balance trends and category breakdowns.
- **Transaction Management**: A comprehensive list with global search, sorting, and multi-filter capabilities (category, type).
- **Insights Engine**: Auto-generates smart observations based on your transactions and highlights key spending patterns.
- **Role-Based Access Control**: Toggle between "Viewer" (read-only) and "Admin" (can add transactions) from the sidebar.
- **Dark Mode First**: A premium aesthetic dark-mode default, with full support for a cohesive light mode transition.
- **Data Persistence**: Uses `localStorage` so your mock data edits persist across reloads.
- **Export Data**: Download your transaction data as CSV or JSON format.

## Tech Stack

- **React 18** via **Vite**
- **Vanilla CSS** with CSS Variables for a lightweight, robust design system.
- **Recharts** for performant data visualization.
- **Lucide React** for crisp, scalable icons.
- **Context API + useReducer** for global state management.

## Setup Instructions

1. Clone or download the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the displayed local URL (typically `http://localhost:5173`) in your browser.

## Project Structure

- `/src/components`: UI elements (Cards, Buttons, Modals, Forms).
- `/src/context`: Global state management (`AppContext.jsx`).
- `/src/data`: Contains the initial mock dataset (`mockData.js`).
- `/src/pages`: Main application views.
- `/src/index.css`: Design system tokens, layout utilities, and styling.

## Design Decisions

- Custom CSS over Tailwind or large component libraries to showcase raw fundamental styling skills.
- The use of glass-morphism panels, gradients on the charts, and specific `box-shadow` structures to produce a modern, premium feel.
- Global Context for state rather than Redux/Zustand as it limits third-party dependencies while providing adequate scalability and simplicity.
