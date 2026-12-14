# RoomEase Backend

A RESTful backend API for **RoomEase**, a room management and booking system. It provides user authentication, room management, booking operations, and administrative functionality.

## 🌐 Live Backend

**Production API Base URL:**

https://roomease-backend-wjea.onrender.com/api

**GitHub Repository:**

https://github.com/DisguisedFire20/RoomEase-Backend

## 🚀 Features

- **User Authentication:** User registration and login using JSON Web Tokens (JWT).
- **Role-Based Access:** Separate permissions for administrators and members.
- **Room Management:** Create, view, update, and delete rooms.
- **Booking Management:** Create, view, update, and cancel room bookings.
- **Booking Conflict Prevention:** Prevents overlapping bookings for the same room.
- **MongoDB Integration:** Stores users, rooms, and bookings using MongoDB Atlas.
- **Authentication Middleware:** Protects restricted API routes.
- **Cookie Parsing:** Supports reading cookies through cookie-parser.
- **Token Blacklisting:** Includes a model and middleware support for checking revoked tokens.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modeling |
| JWT | Authentication |
| bcryptjs | Password hashing |
| cookie-parser | Cookie handling |

## 📁 Project Structure

```text
RoomEase-Backend/
│
├── config/
├── middleware/
├── models/
├── routes/
├── db.js
├── server.js
├── package.json
├── package-lock.json
└── .gitignore
```

## ⚙️ Local Installation

### 1. Clone the repository

```bash
git clone https://github.com/DisguisedFire20/RoomEase-Backend.git
```

### 2. Navigate into the project

```bash
cd RoomEase-Backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root.

Add your own configuration:

```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret
```

Do not upload your `.env` file or share your database credentials.

### 5. Start the server

```bash
node server.js
```

The backend should start on the configured port.

## 🔐 Authentication

The API uses JWT-based authentication. Protected routes require a valid token in the request header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

Administrative routes additionally require administrator privileges.

## 🔗 Frontend Integration

The RoomEase frontend communicates with this backend using the production API base URL:

```text
https://roomease-backend-wjea.onrender.com/api
```

## 👨‍💻 Author

**DisguisedFire20**

GitHub: https://github.com/DisguisedFire20

---

⭐ If you find this project useful, consider giving the repository a star.
