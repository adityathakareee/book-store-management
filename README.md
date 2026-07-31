# 📚 Book Store Management System

A full-stack **Book Store Management System** built using the **MERN Stack (MongoDB, Express.js, React.js, and Node.js)**. The application allows users to manage books with features such as adding, updating, deleting, and viewing book details through a modern and responsive interface.

---

## 🚀 Features

* 📖 View all books
* ➕ Add new books
* ✏️ Edit existing book details
* 🗑️ Delete books
* 🔍 Search and browse books
* 📱 Responsive user interface
* 🌐 RESTful API integration
* 💾 MongoDB database for data storage

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Vite
* React Router
* Axios
* CSS

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* CORS
* dotenv

---

## 📂 Project Structure

```text
Book-Store_Assignment/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```
---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/book-store-management.git
```

```bash
cd book-store-management
```

---

## 📦 Install Backend Dependencies

```bash
cd backend
npm install
```

---

## 📦 Install Frontend Dependencies

Open another terminal.

```bash
cd frontend
npm install
```

---

## 🔐 Environment Variables

Create a `.env` file inside the **backend** folder.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace `your_mongodb_connection_string` with your own MongoDB connection string.

---

## ▶️ Run the Backend

```bash
cd backend
npm start
```

or

```bash
npm run dev
```

(depending on your scripts)

The backend will start on:

```
http://localhost:5000
```

---

## ▶️ Run the Frontend

```bash
cd frontend
npm run dev
```

The frontend will start on:

```
http://localhost:5173
```

---

## 📡 API Endpoints

| Method | Endpoint     | Description         |
| ------ | ------------ | ------------------- |
| GET    | `/books`     | Fetch all books     |
| GET    | `/books/:id` | Fetch a single book |
| POST   | `/books`     | Add a new book      |
| PUT    | `/books/:id` | Update a book       |
| DELETE | `/books/:id` | Delete a book       |

> The endpoint names may differ slightly depending on your implementation.

---


## 📌 Future Improvements

* User authentication
* Admin dashboard
* Book categories
* Pagination
* Sorting and filtering
* Image upload for books
* Wishlist
* Shopping cart
* Book reviews and ratings
