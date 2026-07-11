import { uploadService } from '../services/upload.service.js';
import { processInBatches } from '../services/ai.service.js';
import { uploadFileSchema } from '../validations/upload.validation.js';
import { z } from 'zod';

export const upload = async (req, res) => {
    try {
              
        uploadFileSchema.parse({ file: req.file }); 
        logger.info("Name of the file "+req.file.originalname + "" +"type"+req.file.mimetype);             
        const parsedCSVData = await uploadService(req.file.buffer);
        const finalMappedData = await processInBatches(parsedCSVData);
                   
        res.status(200).json({
            success: true,
            message: "File has been mapped by AI successfully!",
            data: finalMappedData
        });

    } catch (error) {
        if (error instanceof z.ZodError) {
            const message = error.issues?.[0]?.message || error.errors?.[0]?.message || "Invalid file format";
            return res.status(400).json({ success: false, message });
        }
        if (error.message === "File is empty or contains no valid data.") {
            return res.status(400).json({ success: false, message: error.message });
        }
        console.error(error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};