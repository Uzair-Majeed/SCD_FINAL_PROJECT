# Use Node 18 LTS
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package files first for caching
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Copy the rest of the app
COPY . .

# Expose app port
EXPOSE 3000

# Set NODE_ENV to production
ENV NODE_ENV=production

# Start the app
CMD ["node", "main.js"]
