#!/bin/bash

# NetFred AI Integration - Quick Start Script
# This script starts both the backend and frontend servers

echo "🚀 Starting NetFred AI Integration..."
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if .env exists in AI_bot
if [ ! -f "AI_bot/.env" ]; then
    echo -e "${RED}❌ Error: .env file not found in AI_bot directory${NC}"
    echo "Please create AI_bot/.env with your GROQ_API_KEY"
    echo "Example: GROQ_API_KEY=your_api_key_here"
    exit 1
fi

# Check if node_modules exists in NETFRED-Frontend
if [ ! -d "NETFRED-Frontend/node_modules" ]; then
    echo -e "${BLUE}📦 Installing frontend dependencies...${NC}"
    cd NETFRED-Frontend
    npm install
    cd ..
fi

# Check if Python venv exists
if [ ! -d "AI_bot/venv" ]; then
    echo -e "${BLUE}🐍 Creating Python virtual environment...${NC}"
    cd AI_bot
    python3 -m venv venv
    source venv/bin/activate
    pip install -r requirements.txt
    deactivate
    cd ..
fi

echo -e "${GREEN}✅ Prerequisites checked${NC}"
echo ""

# Function to cleanup on exit
cleanup() {
    echo ""
    echo -e "${BLUE}🛑 Stopping servers...${NC}"
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    exit 0
}

trap cleanup SIGINT SIGTERM

# Start backend
echo -e "${BLUE}🔧 Starting FastAPI Backend...${NC}"
cd AI_bot
source venv/bin/activate
python main.py &
BACKEND_PID=$!
cd ..

# Wait for backend to start
echo "Waiting for backend to start..."
sleep 3

# Check if backend is running
if curl -s http://localhost:8000/health > /dev/null; then
    echo -e "${GREEN}✅ Backend started successfully on http://localhost:8000${NC}"
else
    echo -e "${RED}❌ Backend failed to start${NC}"
    kill $BACKEND_PID 2>/dev/null
    exit 1
fi

echo ""

# Start frontend
echo -e "${BLUE}🎨 Starting Angular Frontend...${NC}"
cd NETFRED-Frontend
npm start &
FRONTEND_PID=$!
cd ..

echo ""
echo -e "${GREEN}✅ Both servers are starting...${NC}"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo -e "${GREEN}🎉 NetFred AI is running!${NC}"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo -e "Backend:  ${BLUE}http://localhost:8000${NC}"
echo -e "Frontend: ${BLUE}http://localhost:4200${NC}"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

# Wait for processes
wait
