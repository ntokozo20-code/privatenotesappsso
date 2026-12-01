# Jotted – Private Notes App

## About the Project

Jotted is a private note-taking web application that allows users to create, manage and organise their personal notes.

The application was developed using React for the frontend, Node.js and Express for the backend, and Supabase for database storage and user authentication.

The goal of this project was to build a full-stack application where users can securely manage their notes through a simple and modern interface.

## Features

- User registration and login
- Create new notes
- View all notes
- Edit existing notes
- Search notes
- Add notes to favourites
- Archive notes
- Move notes to Trash
- Restore deleted notes
- Permanently delete notes
- Organise notes using categories
- User settings

## Technologies Used

### Frontend
- React
- JavaScript
- Tailwind CSS
- Vite
- Lucide React

### Backend
- Node.js
- Express.js
- REST API
- Supabase Authentication

### Database
- Supabase

## Project Structure

```text
jotted/
│
├── public/
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── App.jsx
│   └── main.jsx
│
├── server/
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Start the frontend

```bash
npm run dev
```

### 4. Install backend dependencies

Open a terminal inside the server folder:

```bash
cd server
npm install
```

### 5. Configure environment variables

Create a `.env` file inside the server folder and add your Supabase configuration:

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
SUPABASE_PUBLISHABLE_KEY=your_publishable_key
```

Do not upload your `.env` file or share your service role key publicly.

### 6. Start the backend

From the server folder, run:

```bash
npm run dev
```

The backend runs on:

```text
http://localhost:5000
```

The frontend runs on:

```text
http://localhost:5173
```

## Learning Experience

This project helped me develop my understanding of frontend and backend development.

One of the biggest challenges was learning how to build a backend using Node.js and Express, connect it to Supabase, implement authentication and create API routes to manage data.

I also gained practical experience connecting a React frontend to a backend and working with database operations.

## Author

**Ntokozo Khumalo**

GitHub: https://github.com/ntokozo20-code

---

*Jotted – A simple and private space for your notes.*
