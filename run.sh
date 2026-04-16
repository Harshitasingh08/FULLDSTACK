#!/bin/zsh

echo "Starting CUlex - Fullstack Marketplace App..."

# Set JWT_SECRET for backend
export JWT_SECRET="a_64_char_super_secure_jwt_secret_key_for_dev_purposes_only_make_it_longer_if_needed_1234567890abcdef"

# Check/Start MongoDB (requires brew install mongodb-community)
if ! pgrep mongod > /dev/null; then
  echo "Starting MongoDB..."
  brew services start mongodb-community || echo "MongoDB start failed. Install with: brew install mongodb-community"
else
  echo "MongoDB already running."
fi

# Start backend in background
echo "Starting backend (Spring Boot) on http://localhost:8080..."
cd CUlex-main
./mvnw spring-boot:run &
BACKEND_PID=$!

# Wait a bit for backend startup
sleep 10

# Start frontend
echo "Starting frontend (Vite + React) on http://localhost:5173..."
cd culex-frontend
npm ci
npm run dev

# Cleanup on exit
trap "kill $BACKEND_PID 2>/dev/null" EXIT

