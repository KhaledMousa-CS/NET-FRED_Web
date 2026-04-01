#!/bin/bash

# NetFred AI Integration - Quick Start Script (Conda Version)
# This script starts both the backend and frontend servers using conda ai_work environment

echo "🚀 Starting NetFred AI Integration with Conda ai_work environment..."
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Activate conda environment
echo -e "${BLUE}🐍 Activating conda ai_work environment...${NC}"
source ~/miniforge3/etc/profile.d/conda.sh
conda activate ai_work

# Check if conda environment is activated
if [[ "$CONDA_DEFAULT_ENV" != "ai_work" ]]; then
    echo -e "${RED}❌ Failed to activate ai_work conda environment${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Conda environment activated: $CONDA_DEFAULT_ENV${NC}"
echo ""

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

echo -e "${GREEN}✅ Prerequisites checked${NC}"
echo ""

# Display versions
echo -e "${BLUE}📋 Environment Information:${NC}"
echo "  Node.js: $(node --version)"
echo "  npm: $(npm --version)"
echo "  Angular CLI: $(ng version --version 2>/dev/null || echo 'checking...')"
echo "  Python: $(python --version)"
echo "  Conda env: $CONDA_DEFAULT_ENV"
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
NG_CLI_ANALYTICS=false ng serve --port 4200 &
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
echo -e "${YELLOW}Conda Environment: ai_work${NC}"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

# Wait for processes
wait
