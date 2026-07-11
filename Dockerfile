
FROM node:20-alpine


WORKDIR /app


COPY package*.json ./

# Install dependencies inside the container
RUN npm install


COPY . .


EXPOSE 5000

# Start the development server (nodemon)
CMD ["npm", "run", "dev"]
