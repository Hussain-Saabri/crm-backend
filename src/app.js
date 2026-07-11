import express from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './utils/swagger.js';
import uploadRoute from "./routes/upload.route.js";



const app = express();
app.set('json spaces', 2);
app.use(cors());
app.use(express.json());

// Routes
app.get("/", (req, res) => {
  res.json({
    name: "CRM Backend API",
    status: "Running",
    version: "1.0.0",
    environment: process.env.NODE_ENV || "development",
    timestamp: new Date().toISOString(),
    documentation: "/api-docs",
    message: "Welcome to the CRM Backend API 🚀"
  });
});

app.use("/api/upload-csv", uploadRoute);

// Swagger Documentation Route
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

export default app;
