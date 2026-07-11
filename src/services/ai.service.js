import { extractCRMDataWithAI } from '../utils/ai.js';
import logger from '../utils/logger.js';

export const processInBatches = async (allRecords, batchSize = 20) => {
    let finalMappedData = [];
    logger.info("Inside the AI service");
   
    for (let i = 0; i < allRecords.length; i += batchSize) {
        const batch = allRecords.slice(i, i + batchSize);
        logger.info(`Processing batch ${Math.floor(i / batchSize) + 1}...`);
        
        try {
            // sending the batch to the gemini 
            const mappedBatch = await extractCRMDataWithAI(batch);
            
            //concatinating the daata into the array
            finalMappedData = finalMappedData.concat(mappedBatch);
        } catch (error) {
            logger.error(`Error processing batch ${Math.floor(i / batchSize) + 1}:`, error);
            throw error; 
        }
    }
    
    logger.info("All batches processed successfully!");
    return finalMappedData;
};
