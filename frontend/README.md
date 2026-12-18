# User Registration System

A full-stack User Registration System built using React.js, FastAPI (Python), and MongoDB Atlas.

## Technologies Used

- **Frontend:** React.js, HTML, CSS, JavaScript
- **Backend:** Python, FastAPI
- **Database:** MongoDB Atlas
- **Security:** Bcrypt password hashing
- **API Testing:** Swagger UI

## Project Structure

```text
Registration-System/
│
├── backend/
│   ├── app/
│   ├── uploads/
│   ├── .env
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
└── README.md
```

## Setup and Run Steps

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/Registration-System.git
cd Registration-System
```

### 2. Backend Setup (FastAPI)

Navigate to the backend folder:

```bash
cd backend
```

Create a Python virtual environment:

```bash
python3 -m venv venv
```

Activate the virtual environment on Linux:

```bash
source venv/bin/activate
```

Install the required dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file inside the backend folder and configure your MongoDB connection:

```env
MONGO_URI=your_mongodb_connection_string
DATABASE_NAME=registration_db
```

Start the FastAPI server:

```bash
uvicorn app.main:app --reload
```

Backend API URL:

`http://127.0.0.1:8000`

Swagger API Documentation:

`http://127.0.0.1:8000/docs`

### 3. Frontend Setup (React.js)

Open a new terminal and navigate to the frontend folder:

```bash
cd Registration-System/frontend
```

Install the dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Frontend URL:

`http://localhost:5173`

## Features

- User registration form
- Required field validation
- Email format validation
- Duplicate email checking
- Gender selection
- Phone number validation
- Secure password hashing using Bcrypt
- Profile image upload
- MongoDB Atlas integration
- REST API integration

## Security Notes

- MongoDB credentials are stored in environment variables.
- Passwords are hashed before database storage.
- Environment files and sensitive credentials should not be uploaded to GitHub.

## Author

Developed as a Full-Stack Web Development Project.