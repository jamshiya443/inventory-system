# Inventory Management System (Backend)

## Objective
Build a simple backend for an inventory system using **ExpressJS**, **MongoDB**, and **Mongoose**. Test APIs using Thunder Client or Postman.

---

## Project Setup

1. Clone the repository:

git clone <your_repo_url>
cd inventory-system

# Install dependencies:
npm install
Create a .env file in the project root:

# connet mongodb
MONGO_URI=<your_mongodb_connection_string>
PORT=3000

# Run the server:
npm run dev
Server will run on:



http://localhost:3000
API Endpoints
Method	Route	Description	Body (JSON)
GET	/	Check if API is running	-
GET	/health	Server health check	-
POST	/items	Add a new item	{ "name": "Pen", "quantity": 20, "price": 10 }
GET	/items	Get all items	-

# Testing
Use Thunder Client or Postman to test endpoints:

GET / → returns "Inventory API is Running"

GET /health → returns { "status": "OK", "message": "Server is healthy" }

POST /items → add a new item, e.g. Pen, Notebook, etc.

GET /items → returns an array of all items in database