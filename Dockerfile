
# 1. Use Node.js image
FROM node:22-alpine

# 2. Set working directory
WORKDIR /app

# 3. Copy package files
COPY package*.json ./

# 4. Install dependencies
RUN npm install

# 5. Copy application files
COPY . .

# 6. Expose Vite port
EXPOSE 5174

# 7. Start Vite server
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
