import { z } from 'zod';

export const uploadFileSchema = z.object({
  file: z.object({
    mimetype: z.string().refine((val) => val === 'text/csv', {
      message: 'Upload the csv file only.',
    }),
    size: z.number().min(1, { message: 'File is empty. Please upload a valid CSV with data.' }),
    buffer: z.any(),
    originalname: z.string()
  }, {
    required_error: 'Please Upload The File.',
    invalid_type_error: 'Please Upload The File.',
  })
});
