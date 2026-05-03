# Use official Node image
FROM node:latest

# Set working directory
WORKDIR /app

# Copy files
COPY package*.json ./
RUN npm i

COPY . ./

# Expose port
EXPOSE 3100

# Run app
CMD ["node", "app.js"]