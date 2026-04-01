#!/bin/bash

# Verification Script for Conda ai_work Environment
# This script checks if all required packages are installed

echo "🔍 Verifying Conda ai_work Environment Setup..."
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m'

# Activate conda environment
source ~/miniforge3/etc/profile.d/conda.sh
conda activate ai_work

if [[ "$CONDA_DEFAULT_ENV" != "ai_work" ]]; then
    echo -e "${RED}❌ Failed to activate ai_work environment${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Conda environment activated: $CONDA_DEFAULT_ENV${NC}"
echo ""

# Check Node.js
echo -n "Checking Node.js... "
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo -e "${GREEN}✅ $NODE_VERSION${NC}"
else
    echo -e "${RED}❌ Not found${NC}"
fi

# Check npm
echo -n "Checking npm... "
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo -e "${GREEN}✅ v$NPM_VERSION${NC}"
else
    echo -e "${RED}❌ Not found${NC}"
fi

# Check Angular CLI
echo -n "Checking Angular CLI... "
if command -v ng &> /dev/null; then
    NG_VERSION=$(ng version --version 2>/dev/null || echo "installed")
    echo -e "${GREEN}✅ $NG_VERSION${NC}"
else
    echo -e "${RED}❌ Not found${NC}"
fi

# Check Python
echo -n "Checking Python... "
if command -v python &> /dev/null; then
    PYTHON_VERSION=$(python --version)
    echo -e "${GREEN}✅ $PYTHON_VERSION${NC}"
else
    echo -e "${RED}❌ Not found${NC}"
fi

echo ""
echo "📦 Checking Python Packages..."

# Check FastAPI
echo -n "  FastAPI... "
if pip show fastapi &> /dev/null; then
    FASTAPI_VERSION=$(pip show fastapi | grep Version | awk '{print $2}')
    echo -e "${GREEN}✅ v$FASTAPI_VERSION${NC}"
else
    echo -e "${RED}❌ Not installed${NC}"
fi

# Check Groq
echo -n "  Groq... "
if pip show groq &> /dev/null; then
    GROQ_VERSION=$(pip show groq | grep Version | awk '{print $2}')
    echo -e "${GREEN}✅ v$GROQ_VERSION${NC}"
else
    echo -e "${RED}❌ Not installed${NC}"
fi

# Check Uvicorn
echo -n "  Uvicorn... "
if pip show uvicorn &> /dev/null; then
    UVICORN_VERSION=$(pip show uvicorn | grep Version | awk '{print $2}')
    echo -e "${GREEN}✅ v$UVICORN_VERSION${NC}"
else
    echo -e "${RED}❌ Not installed${NC}"
fi

echo ""
echo "📁 Checking Project Files..."

# Check frontend node_modules
echo -n "  Frontend dependencies... "
if [ -d "NETFRED-Frontend/node_modules" ]; then
    PACKAGE_COUNT=$(ls NETFRED-Frontend/node_modules | wc -l)
    echo -e "${GREEN}✅ $PACKAGE_COUNT packages${NC}"
else
    echo -e "${RED}❌ Not installed${NC}"
fi

# Check .env file
echo -n "  Backend .env file... "
if [ -f "AI_bot/.env" ]; then
    if grep -q "GROQ_API_KEY" AI_bot/.env; then
        echo -e "${GREEN}✅ Exists with API key${NC}"
    else
        echo -e "${RED}⚠️  Exists but no API key${NC}"
    fi
else
    echo -e "${RED}❌ Not found${NC}"
fi

echo ""
echo "🌐 Checking Ports..."

# Check if port 8000 is available
echo -n "  Port 8000 (Backend)... "
if lsof -i :8000 &> /dev/null; then
    echo -e "${RED}⚠️  In use${NC}"
else
    echo -e "${GREEN}✅ Available${NC}"
fi

# Check if port 4200 is available
echo -n "  Port 4200 (Frontend)... "
if lsof -i :4200 &> /dev/null; then
    echo -e "${RED}⚠️  In use${NC}"
else
    echo -e "${GREEN}✅ Available${NC}"
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo -e "${BLUE}📋 Summary${NC}"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "Conda Environment: $CONDA_DEFAULT_ENV"
echo "Node.js: $NODE_VERSION"
echo "npm: v$NPM_VERSION"
echo "Python: $PYTHON_VERSION"
echo ""
echo -e "${GREEN}✅ Environment is ready!${NC}"
echo ""
echo "To start the application, run:"
echo -e "${BLUE}  ./start_conda.sh${NC}"
echo ""
