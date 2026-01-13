# Contact Manager API

A simple CRUD (Create, Read, Update, Delete) API for managing contacts built with Node.js, Express, and MongoDB.

## Prerequisites

Before you begin, ensure you have installed:
- **Node.js** (v14 or higher)
- **npm** (comes with Node.js)
- **MongoDB** (local or cloud)

## Installation

1. **Navigate to the project directory:**
```bash
cd contact_manager
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create a `.env` file** (if not already present):
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/contactsDB
```

## Running the Server

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

You should see:
```
Server running on port 5000
MongoDB Connected
```

## Starting MongoDB

### If MongoDB is not running, start it:

**On macOS with Homebrew:**
```bash
brew services start mongodb-community
```

**Or run MongoDB directly:**
```bash
mongod
```

## API Endpoints

### 1. Get All Contacts
**Request:**
- Method: `GET`
- URL: `http://localhost:5000/api/contacts`

**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Aman",
    "email": "aman@gmail.com",
    "phone": "9876543210",
    "createdAt": "2026-01-13T10:00:00.000Z",
    "updatedAt": "2026-01-13T10:00:00.000Z"
  }
]
```

---

### 2. Create a Contact
**Request:**
- Method: `POST`
- URL: `http://localhost:5000/api/contacts`
- Body (JSON):
```json
{
  "name": "Aman",
  "email": "aman@gmail.com",
  "phone": "9876543210"
}
```

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Aman",
  "email": "aman@gmail.com",
  "phone": "9876543210",
  "createdAt": "2026-01-13T10:00:00.000Z",
  "updatedAt": "2026-01-13T10:00:00.000Z"
}
```

---

### 3. Get a Single Contact by ID
**Request:**
- Method: `GET`
- URL: `http://localhost:5000/api/contacts/507f1f77bcf86cd799439011`

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Aman",
  "email": "aman@gmail.com",
  "phone": "9876543210",
  "createdAt": "2026-01-13T10:00:00.000Z",
  "updatedAt": "2026-01-13T10:00:00.000Z"
}
```

---

### 4. Update a Contact
**Request:**
- Method: `PUT`
- URL: `http://localhost:5000/api/contacts/507f1f77bcf86cd799439011`
- Body (JSON):
```json
{
  "name": "Aman Updated",
  "email": "aman.updated@gmail.com",
  "phone": "9999999999"
}
```

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Aman Updated",
  "email": "aman.updated@gmail.com",
  "phone": "9999999999",
  "createdAt": "2026-01-13T10:00:00.000Z",
  "updatedAt": "2026-01-13T10:00:05.000Z"
}
```

---

### 5. Delete a Contact
**Request:**
- Method: `DELETE`
- URL: `http://localhost:5000/api/contacts/507f1f77bcf86cd799439011`

**Response:**
```json
{
  "message": "Contact deleted successfully"
}
```

---

## Testing with Postman

### Step-by-Step Guide

#### Step 1: Open Postman
Download and open [Postman](https://www.postman.com/downloads/)

#### Step 2: Create a Contact (POST)
1. Click **+ New** to create a new request
2. Set Method to **POST**
3. Enter URL: `http://localhost:5000/api/contacts`
4. Click **Body** tab
5. Select **raw** and choose **JSON**
6. Paste this:
```json
{
  "name": "Aman",
  "email": "aman@gmail.com",
  "phone": "9876543210"
}
```
7. Click **Send**
8. **Save the `_id`** from the response

#### Step 3: Get All Contacts (GET)
1. Click **+ New**
2. Set Method to **GET**
3. Enter URL: `http://localhost:5000/api/contacts`
4. Click **Send**

#### Step 4: Get Single Contact (GET)
1. Click **+ New**
2. Set Method to **GET**
3. Enter URL: `http://localhost:5000/api/contacts/PASTE_YOUR_ID_HERE`
4. Click **Send**

#### Step 5: Update a Contact (PUT)
1. Click **+ New**
2. Set Method to **PUT**
3. Enter URL: `http://localhost:5000/api/contacts/PASTE_YOUR_ID_HERE`
4. Click **Body** tab and select **raw** JSON
5. Paste this:
```json
{
  "name": "Aman Updated",
  "email": "aman.updated@gmail.com",
  "phone": "9999999999"
}
```
6. Click **Send**

#### Step 6: Delete a Contact (DELETE)
1. Click **+ New**
2. Set Method to **DELETE**
3. Enter URL: `http://localhost:5000/api/contacts/PASTE_YOUR_ID_HERE`
4. Click **Send**

---

## Project Structure

```
contact_manager/
├── server.js                 # Main server file
├── package.json              # Project dependencies
├── .env                      # Environment variables
├── config/
│   └── db.js                # MongoDB connection
├── models/
│   └── Contact.js           # Contact schema
├── controllers/
│   └── contactController.js # Business logic
├── routes/
│   └── contactRoutes.js     # API routes
├── middleware/
│   └── errorMiddleware.js   # Error handling
└── README.md                # This file
```

---

## Validation Rules

- **Name:** Required (string)
- **Email:** Required, unique (string)
- **Phone:** Required, minimum 10 digits (string)

---

## Error Handling

- **400 Bad Request:** Missing or invalid data
- **404 Not Found:** Contact doesn't exist
- **500 Internal Server Error:** Server error

---

## Troubleshooting

### Problem: 403 Forbidden
**Solution:** Make sure MongoDB is running and server has been restarted

### Problem: MongoDB Connection Failed
**Solution:** 
1. Check if MongoDB is running: `brew services list`
2. Start MongoDB: `brew services start mongodb-community`
3. Restart the server: `npm run dev`

### Problem: Port 5000 Already in Use
**Solution:** Change PORT in `.env` file or kill the process using port 5000

---

## Technologies Used

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - MongoDB ODM
- **CORS** - Cross-Origin Resource Sharing
- **Dotenv** - Environment variables

---

## Author

Aman Bansal

---

## License

ISC
