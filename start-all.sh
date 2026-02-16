#!/bin/bash

# Start All Services Script
# This script helps you start all three services

echo "=========================================="
echo "Food Assistance Network - Service Starter"
echo "=========================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if MongoDB is running
echo -e "${YELLOW}Checking MongoDB...${NC}"
if command -v mongosh &> /dev/null; then
    if mongosh mongodb://localhost:27017/food-assistance --eval "db.adminCommand('ping')" &> /dev/null; then
        echo -e "${GREEN}✓ MongoDB is running${NC}"
    else
        echo -e "${RED}✗ MongoDB is not running${NC}"
        echo "Please start MongoDB first:"
        echo "  - Local: brew services start mongodb-community (macOS)"
        echo "  - Docker: docker run -d -p 27017:27017 --name mongodb mongo:latest"
        echo "  - Or use MongoDB Atlas (cloud)"
    fi
else
    echo -e "${YELLOW}⚠ mongosh not found. Please ensure MongoDB is running.${NC}"
fi

echo ""
echo "=========================================="
echo "Starting Services..."
echo "=========================================="
echo ""

# Get the project directory
PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Start AI Service
echo -e "${YELLOW}Starting AI Service (Python)...${NC}"
cd "$PROJECT_DIR/ai-service"
if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
fi
./venv/bin/python app.py &
AI_PID=$!
echo -e "${GREEN}✓ AI Service started (PID: $AI_PID)${NC}"
echo "   URL: http://localhost:5000"
sleep 2

# Start Backend
echo -e "${YELLOW}Starting Backend (NestJS)...${NC}"
cd "$PROJECT_DIR/backend"
if [ ! -f ".env" ]; then
    echo "Creating .env file..."
    cat > .env << 'EOF'
MONGODB_URI=mongodb://localhost:27017/food-assistance
PORT=3000
NODE_ENV=development
AI_SERVICE_URL=http://localhost:5000
CORS_ORIGIN=http://localhost:4200
EOF
fi
npm run start:dev &
BACKEND_PID=$!
echo -e "${GREEN}✓ Backend started (PID: $BACKEND_PID)${NC}"
echo "   URL: http://localhost:3000"
sleep 3

# Start Frontend
echo -e "${YELLOW}Starting Frontend (Angular)...${NC}"
cd "$PROJECT_DIR/frontend"
ng serve &
FRONTEND_PID=$!
echo -e "${GREEN}✓ Frontend started (PID: $FRONTEND_PID)${NC}"
echo "   URL: http://localhost:4200"
sleep 3

echo ""
echo "=========================================="
echo -e "${GREEN}All services started!${NC}"
echo "=========================================="
echo ""
echo "Services:"
echo "  - AI Service:    http://localhost:5000 (PID: $AI_PID)"
echo "  - Backend API:   http://localhost:3000 (PID: $BACKEND_PID)"
echo "  - Frontend:      http://localhost:4200 (PID: $FRONTEND_PID)"
echo ""
echo "To stop all services, run:"
echo "  kill $AI_PID $BACKEND_PID $FRONTEND_PID"
echo ""
echo "Or press Ctrl+C in each terminal window"
echo ""

# Wait for user interrupt
trap "echo ''; echo 'Stopping all services...'; kill $AI_PID $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" INT TERM

wait

