import app from "./src/app.js";
import logger from './src/utils/logger.js';
const PORT = process.env.PORT || 5000;
global.logger = logger;
// Starting Server
app.listen(PORT, () => {
  logger.info(`Server is running on http://localhost:${PORT}`);
});
