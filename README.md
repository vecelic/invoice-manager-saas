# 💼 Invoice Manager SaaS (Lite)

![Project Status](https://img.shields.io/badge/status-active-success)
![License](https://img.shields.io/badge/license-MIT-blue)

A full-stack Invoice Management System built with the **MERN Stack** (MongoDB, Express, React, Node.js). This application allows freelancers and small businesses to track clients, generate invoices, and monitor payment statuses in real-time.

![Project Preview](./preview.png)


## 🚀 Features

-   **Full CRUD Operations:** Create, Read, and Delete invoices.
-   **Cloud Database:** Data persistence using MongoDB Atlas.
-   **Reactive UI:** Instant UI updates without page reloads using React State.
-   **REST API:** Robust backend architecture with Express.js.
-   **Responsive Design:** Modern CSS styling compatible with mobile and desktop.

## 🛠️ Tech Stack

**Frontend:**
-   React (Vite)
-   Axios (HTTP Client)
-   CSS3 (Modern Variables & Flexbox)

**Backend:**
-   Node.js & Express
-   MongoDB (Atlas Cloud) & Mongoose
-   Dotenv (Environment Security)

## 📂 Project Structure

```bash
/invoice-saas
│
├── /client          # React Frontend Application
│   ├── src/
│   └── package.json
│
├── /server          # Node.js Backend API
│   ├── models/      # Database Schemas
│   ├── server.js    # Entry Point & Routes
│   └── package.json
│
└── README.md        # Documentation

⚡ Getting Started

This project requires Node.js installed locally.
1. Clone the Repository
Bash

git clone [https://github.com/vecelic/invoice-manager-saas.git](https://github.com/vecelic/invoice-manager-saas.git)
cd invoice-manager-saas

2. Backend Setup (Server)

Open a terminal and run:
Bash

cd server
npm install

    Create a .env file in the /server folder.

    Add your MongoDB connection string:
    Snippet de código

PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/invoice-saas

Start the server:
Bash

    npm run dev

3. Frontend Setup (Client)

Open a new terminal and run:
Bash

cd client
npm install
npm run dev

The application will be available at http://localhost:5173.

📡 API Endpoints
Method	Endpoint	Description
GET	/api/invoices	Fetch all invoices
POST	/api/invoices	Create a new invoice
DELETE	/api/invoices/:id	Remove an invoice

🤝 Contributing

Contributions are welcome! Please open an issue or submit a pull request.

📝 License

This project is open-source and available under the MIT License.