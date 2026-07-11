import csv from 'csv-parser';
import stream from 'stream';
import logger from '../utils/logger.js';
export const uploadService = (fileBuffer) => {
    logger.info("Inside the upload service");
    return new Promise((resolve, reject) => {
        const results = [];            
        const bufferStream = new stream.PassThrough();
        bufferStream.end(fileBuffer);       
                bufferStream
            .pipe(csv())
            .on('data', (data) => {
                
                const hasData = Object.values(data).some(val => val !== undefined && val !== null && val.trim() !== '');
                
                if (hasData) {
                    results.push(data);
                }
            })
            .on('end', () => {
                if (results.length === 0) {
                    reject(new Error("File is empty or contains no valid data."));
                    return;
                }
                resolve(results);
            })
            .on('error', (error) => {
                reject(error);
            });
    });
};
