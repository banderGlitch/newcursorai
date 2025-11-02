# MERN Stack Application

A full-stack web application built with Node.js, Express, React, and a JSON-based database. This application demonstrates CRUD (Create, Read, Update, Delete) operations for a blog post system.

## 🚀 Features

- **Backend (Express + Node.js)**
  - RESTful API endpoints
  - JSON-based database (no external database required!)
  - CORS enabled for frontend communication
  - Error handling middleware

- **Frontend (React + Vite)**
  - Modern, responsive UI design
  - Create, Read, Update, Delete posts
  - Real-time updates
  - Beautiful gradient design

## 📁 Project Structure

```
Mern_Stack/
├── backend/
│   ├── controllers/
│   │   └── postController.js
│   ├── utils/
│   │   └── jsonDb.js
│   ├── routes/
│   │   └── postRoutes.js
│   ├── data/
│   │   └── db.json (auto-generated)
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── PostCard.jsx
│   │   │   ├── PostForm.jsx
│   │   │   └── PostList.jsx
│   │   ├── services/
│   │   │   └── postService.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```

## 🛠️ Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v14 or higher)
- npm or yarn package manager

**No external database required!** This app uses a simple JSON file for data storage.

## 📦 Installation

### 1. Clone or navigate to the project directory

```bash
cd Mern_Stack
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

## ⚙️ Configuration

### Backend Configuration

No configuration needed! The JSON database will be automatically created when you first run the backend server. The database file will be stored in `backend/data/db.json`.

## 🚀 Running the Application

### Start the Backend Server

```bash
cd backend
npm run dev
```

The backend server will run on `http://localhost:5000`

### Start the Frontend Development Server

Open a new terminal window:

```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:3000`

## 📡 API Endpoints

All endpoints are prefixed with `/api/posts`

- `GET /api/posts` - Get all posts
- `GET /api/posts/:id` - Get a single post
- `POST /api/posts` - Create a new post
- `PUT /api/posts/:id` - Update a post
- `DELETE /api/posts/:id` - Delete a post

### Example Request

```javascript
// Create a post
POST http://localhost:5000/api/posts
Content-Type: application/json

{
  "title": "My First Post",
  "content": "This is the content of my post",
  "author": "John Doe"
}
```

## 🎨 Technologies Used

- **Frontend:**
  - React 18
  - Vite
  - Axios
  - CSS3

- **Backend:**
  - Node.js
  - Express.js
  - JSON file-based database

## 📝 Available Scripts

### Backend Scripts
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

### Frontend Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🔧 Troubleshooting

### Database Issues
- If you encounter database errors, delete the `backend/data` folder and restart the server
- Make sure the `backend` folder has write permissions to create the data directory

### CORS Errors
- Ensure backend server is running on port 5000
- Check that CORS is properly configured in `server.js`

### Port Already in Use
- Change the PORT in `backend/server.js` or `frontend/vite.config.js`
- Kill the process using the port:
  ```bash
  # Windows
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F

  # macOS/Linux
  lsof -ti:5000 | xargs kill
  ```

## 🚀 Next Steps

- Add user authentication (JWT)
- Implement image uploads
- Add pagination
- Implement search functionality
- Add comment system
- Deploy to production (Heroku, Vercel, etc.)

## 📄 License

This project is open source and available under the MIT License.

