import express from "express";
import multer from "multer";
import logger from "../utils/logger.js";
import { upload as uploadController } from "../controller/upload.controller.js";
const router = express.Router();
logger.info("inside the upload route")
const upload = multer({ storage: multer.memoryStorage() });

/**
 * @swagger
 * /api/upload-csv:
 *   post:
 *     summary: Upload and process a CSV file using AI
 *     description: Accepts a CSV file containing lead information, parses it, and uses AI to map fields to the GrowEasy CRM format.
 *     tags:
 *       - Importer
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *                 description: The CSV file to upload
 *     responses:
 *       200:
 *         description: File successfully processed and mapped
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *       400:
 *         description: Bad request (e.g., missing file or invalid format)
 *       500:
 *         description: Internal server error
 */
router.post('/', upload.single('file'), uploadController);

export default router;
