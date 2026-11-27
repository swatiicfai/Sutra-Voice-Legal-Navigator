FROM node:20-alpine

WORKDIR /app

# Copy application files
COPY package.json ./
COPY server.js ./
COPY public/ ./public/
COPY src/ ./src/
COPY tests/ ./tests/

# Verify test suite inside container build
RUN node tests/run-tests.js

EXPOSE 3000

ENV PORT=3000

CMD ["node", "server.js"]
