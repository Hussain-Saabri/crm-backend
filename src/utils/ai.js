import { GoogleGenAI } from '@google/genai';
import logger from './logger.js';
import { getCRMExtractionPrompt } from './prompts.js';
import dotenv from 'dotenv';
dotenv.config(); 


const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const extractCRMDataWithAI = async (batchRecords) => {

const prompt = getCRMExtractionPrompt(batchRecords);

    try {
       
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        
        let aiText = response.text;
        
        
        aiText = aiText.replace(/```json/gi, '').replace(/```/gi, '').trim();
        
       
        return JSON.parse(aiText);
    } catch (error) {
        logger.error("AI Extraction Error:", error);
        throw error;
    }
};
