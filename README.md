# Tourist Spot Lists Management System

A full-stack web application to manage tourist spots, built with Node.js (Express) and React.

## Features
- **CRUD Functionality**: Create, Read, Update, and Delete tourist spots.
- **Location & Categories**: Manage spots with country, city, and category tags.
- **Modern UI**: Unique design using nature-inspired colors and glassmorphism.
- **Search & Filter**: Find spots by name or city.
- **Responsive**: Mobile-friendly layout.

## Technologies
- **Backend**: Node.js, Express, SQLite3, CORS.
- **Frontend**: React, Vite, Axios, Lucide-React.

## Getting Started

### Prerequisites
- Node.js installed.

### 1. Start the Backend
```bash
cd backend
npm install
node index.js
```
The server will run on `http://localhost:5000`.

### 2. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```
The application will be accessible at `http://localhost:5173`.

## Implementation Details
- The backend uses a relational SQLite database based on the provided ERD.
- Initial categories are seeded automatically.
- The UI uses custom CSS for a polished and "unique" look.
