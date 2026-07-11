import express from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './utils/swagger.js';
import uploadRoute from "./routes/upload.route.js";



const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/upload-csv", uploadRoute);

// Swagger Documentation Route
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

export default app;
