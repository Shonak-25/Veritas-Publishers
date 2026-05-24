# Stage 1: Build & Execution Base
FROM node:18-alpine

# Set secure working directory
WORKDIR /usr/src/app

# Copy dependency configuration files
COPY package*.json ./

# Install only production dependencies (keep container small and secure)
RUN npm install --only=production

# Copy core portal files
COPY index.html ./
COPY styles.css ./
COPY data.js ./
COPY app.js ./
COPY server.js ./
COPY assets/ ./assets/

# Secure container execution: Run as non-privileged node user
USER node

# Expose standard web server port
EXPOSE 8080

# Environment variables
ENV NODE_ENV=production
ENV PORT=8080

# Run express server
CMD [ "npm", "start" ]
