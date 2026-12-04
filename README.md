# SafeSearch – Backend

A RESTful backend for **SafeShare**, a secure document-sharing web application. Built with Node.js, Express.js and MongoDB, the backend handles user authentication, document management and communication with the React frontend.

## 🚀 Live Application

[Visit SafeShare](https://safe-search-frontend.vercel.app/)

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | Database |
| Mongoose | MongoDB object modelling |
| JWT | Token-based authentication |
| bcrypt | Password hashing |
| Multer | File upload handling |
| CORS | Cross-origin resource sharing |
| dotenv | Environment configuration |

## ✨ Features

- **User Authentication:** Registration and login functionality.
- **OTP Verification:** Email-based OTP verification.
- **Password Security:** Password hashing using bcrypt.
- **JWT Authentication:** Token-based authentication for protected operations.
- **Document Management:** Backend functionality for uploading and managing documents.
- **File Uploads:** File handling using Multer.
- **Database Integration:** MongoDB integration using Mongoose.
- **API Communication:** RESTful API endpoints for frontend-backend communication.

## 🏗️ Project Structure

```text
SafeSearch/
│
├── controllers/       # Request handling logic
├── middleware/        # Authentication and other middleware
├── models/            # Database models
├── routes/            # API route definitions
├── uploads/           # Uploaded files
├── server.js          # Server entry point
├── package.json       # Dependencies and scripts
├── package-lock.json
├── .gitignore
└── README.md
```

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/AyuHaz04/SafeSearch.git
cd SafeSearch
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root and configure the environment variables required by the application.

Typical configuration categories include:

```env
PORT=your_port
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Add any additional variables required by your email and file-upload implementation.

Never commit your actual `.env` file. Use placeholder values in a separate `.env.example` file.

### 4. Start the server

```bash
node server.js
```

The server will start using the configured port.

## 🔗 Frontend Integration

The backend provides APIs consumed by the React frontend.

**Frontend repository:**  
[SafeSearch-Frontend](https://github.com/AyuHaz04/SafeSearch-Frontend)

**Live frontend:**  
[https://safe-search-frontend.vercel.app/](https://safe-search-frontend.vercel.app/)

## ☁️ Deployment

The backend is deployed on **Render**.

The frontend communicates with the backend through HTTP API requests.

## 🔐 Security Considerations

- Store passwords as secure hashes rather than plaintext.
- Keep JWT secrets and database credentials in environment variables.
- Protect routes that require authentication.
- Validate incoming user input.
- Configure CORS for the intended frontend origin.
- Never expose private credentials in the repository.

## 👨‍💻 Author

**Ayush Hazra**

- GitHub: [@AyuHaz04](https://github.com/AyuHaz04)
- LinkedIn: [Ayush Hazra](https://www.linkedin.com/in/ayush-hazra/)
