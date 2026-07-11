# 🚀 CRM AI Data Importer (Backend)

[![Node.js Version](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen)](https://nodejs.org/)
[![Logging](https://img.shields.io/badge/Logging-Pino-orange)](https://github.com/pinojs/pino)
[![Framework](https://img.shields.io/badge/Express-5.x-blue)](https://expressjs.com/)
[![AI Integration](https://img.shields.io/badge/AI-Google_Gemini-purple)](https://ai.google.dev/)
[![Documentation](https://img.shields.io/badge/API_Docs-Swagger-blueviolet)](/api-docs)

A high-performance backend built with **Node.js** and **Express**. This system acts as an intelligent data importer for the CRM, leveraging **Google Gemini AI** to automatically map messy CSV data into structured JSON, validated seamlessly via **Zod**.

---

## 🧠 Architectural Decisions & Trade-offs

### 1. Service-Controller Pattern
The business logic (CSV parsing and AI processing) is completely decoupled from the HTTP request handling.
- **Benefit**: Keeps the controllers lightweight and makes the core AI logic reusable and easy to test.

### 2. AI-Powered Data Mapping (Google Gemini)
Instead of forcing users to manually map columns (e.g., matching "phone_number" to "mobile"), I integrated **Google Gemini AI**.
- **Decision**: AI dynamically reads the headers and a sample row, understanding context and automatically mapping arbitrary columns to the strict  CRM schema.

### 3. Stream-Based CSV Processing
Instead of loading massive CSV files into memory all at once, the system uses `csv-parser` which reads the file as a stream.
- **Performance**: Prevents memory exhaustion (`Out of Memory` errors) when users upload large lead lists.

### 4. High-Performance Logging with Pino
Instead of standard `console.log` or heavier libraries like Winston, I integrated **Pino**.
- **Performance**: Pino is one of the fastest loggers for Node.js, designed for low overhead. 

---

## ✨ Features

- **🤖 Smart AI Importer**: Uses Google Gemini to understand messy CSV files and map them to standard fields (`Name`, `Email`, `Mobile`, `Company`, `City`, `State`, `Country`).
- **✅ Strict Validation**: Leverages **Zod** for bulletproof request and schema validation. Drops invalid rows without crashing the server.
- **📊 Real-time Statistics**: Calculates the total rows, successfully mapped rows, and skipped records.
- **⚡ High-Performance Logging**: Powered by **Pino** and **Pino-Pretty** for structured, readable, and low-overhead logs.
- **📝 API Documentation**: Interactive Swagger UI living at `/api-docs`.

---

## 🛠️ Tech Stack

### Core & Utilities
- **Node.js**: Modern JavaScript runtime.
- **Express.js**: Fast, unopinionated web framework.
- **Multer**: Middleware for handling `multipart/form-data` (file uploads).
- **CSV-Parser**: Streaming CSV parser.
- **Pino**: The fastest logger in the Node.js ecosystem.
- **Zod**: TypeScript-first schema validation.

### AI Integration
- **@google/genai**: Official Google Gemini SDK for dynamic data mapping.

---

## 🚀 Getting Started (Local Development)

### Prerequisites
- Node.js (v20 or higher)
- A Google Gemini API Key

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   You **MUST** create a `.env` file in the root directory.

   ```env
   # The port the server will run on
   PORT=5000

   # Your Google Gemini API Key for AI Mapping
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Run the server locally**:
   ```bash
   # Development mode with hot-reloading (nodemon)
   npm run dev
   ```

---

## 📖 API Documentation

Once the server starts, navigate to the following URL on your local machine to view the interactive Swagger documentation:

📍 **URL**: `http://localhost:5000/api-docs`

---

## 📂 Project Structure

```text
backend/
├── src/                # Core Application Source
│   ├── controller/     # Request handling & Response parsing
│   ├── routes/         # API endpoint definitions
│   ├── services/       # Core Business & AI Logic
│   ├── utils/          # Logger (Pino), Swagger, & AI Prompts
│   ├── validations/    # Zod schemas for file validation
│   └── app.js          # Express app configuration
├── index.js            # Entry point for the Node.js server
├── package.json        # Project metadata and dependencies
├── package-lock.json   # Exact versions of installed packages
├── .env                # Environment variables (API Key, Port)
└── .gitignore          # Files to ignore in Git
```

---

Developed with ❤️ by **Dadapir Shaikh** (Hussain Saabri)
