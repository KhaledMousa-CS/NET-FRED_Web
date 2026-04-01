# NetFred AI Integration Guide

## Overview
This guide explains how the AI_bot backend (FastAPI + Groq AI) has been integrated into the NETFRED-Frontend Angular application.

## What Was Changed

### 1. Backend (AI_bot)
**No changes were made to the backend.** The FastAPI backend remains exactly as it was:
- Location: `/home/khaled/Documents/new/full_WEB/AI_bot/`
- Main file: `main.py`
- Features:
  - Streaming chat responses using Groq AI (llama-3.1-8b-instant model)
  - Threat analysis endpoint
  - Session management
  - CORS enabled for frontend integration

### 2. Frontend (NETFRED-Frontend)
The following files were **created or modified**:

#### Created Files:
1. **`src/environments/environment.ts`** - Development environment configuration
2. **`src/environments/environment.prod.ts`** - Production environment configuration

#### Modified Files:
1. **`src/app/services/chatbot.ts`** - Updated to connect to FastAPI backend
   - Added streaming support using Fetch API
   - Added session management
   - Added health check functionality
   - Removed hardcoded responses (now uses AI)

2. **`src/app/pages/chat/chat.ts`** - Updated to use the new chatbot service
   - Added streaming message display
   - Added backend availability check
   - Added error handling
   - **UI remains completely unchanged**

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    NETFRED Frontend (Angular)                │
│                                                               │
│  ┌────────────────┐         ┌──────────────────┐            │
│  │  Chat Component│────────▶│ Chatbot Service  │            │
│  │   (chat.ts)    │         │  (chatbot.ts)    │            │
│  └────────────────┘         └──────────┬───────┘            │
│         │                               │                     │
│         │                               │ HTTP/SSE            │
│         ▼                               ▼                     │
│  ┌────────────────┐         ┌──────────────────┐            │
│  │  Chat Template │         │  Environment     │            │
│  │   (chat.html)  │         │  Config          │            │
│  └────────────────┘         └──────────────────┘            │
└─────────────────────────────────┬───────────────────────────┘
                                  │
                                  │ REST API + SSE
                                  │ http://localhost:8000
                                  ▼
┌─────────────────────────────────────────────────────────────┐
│                    AI_bot Backend (FastAPI)                  │
│                                                               │
│  ┌────────────────┐         ┌──────────────────┐            │
│  │  /chat         │────────▶│  Groq AI Client  │            │
│  │  (Streaming)   │         │  (llama-3.1-8b)  │            │
│  └────────────────┘         └──────────────────┘            │
│                                                               │
│  ┌────────────────┐         ┌──────────────────┐            │
│  │ /analyze-threat│         │ Session Manager  │            │
│  └────────────────┘         └──────────────────┘            │
│                                                               │
│  ┌────────────────┐                                          │
│  │ /clear-session │                                          │
│  └────────────────┘                                          │
└─────────────────────────────────────────────────────────────┘
```

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- Python 3.8+
- Groq API Key

### Step 1: Setup Backend (AI_bot)

1. Navigate to the AI_bot directory:
```bash
cd /home/khaled/Documents/new/full_WEB/AI_bot
```

2. Create a virtual environment (recommended):
```bash
python3 -m venv venv
source venv/bin/activate  # On Linux/Mac
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Configure environment variables:
```bash
# Copy the example .env file
cp .env.example .env

# Edit .env and add your Groq API key
nano .env
```

Add this to your `.env` file:
```
GROQ_API_KEY=your_groq_api_key_here
```

5. Start the FastAPI server:
```bash
python main.py
```

The backend will start on `http://localhost:8000`

### Step 2: Setup Frontend (NETFRED-Frontend)

1. Navigate to the frontend directory:
```bash
cd /home/khaled/Documents/new/full_WEB/NETFRED-Frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will start on `http://localhost:4200`

### Step 3: Test the Integration

1. Open your browser and navigate to `http://localhost:4200`
2. Go to the Chat page
3. You should see the welcome message from NET FRED AI
4. Try asking questions like:
   - "ما هي أفضل ممارسات الأمن السيبراني؟"
   - "كيف أحمي نفسي من التصيد الاحتيالي؟"
   - "ما هو الفرق بين VPN و Proxy؟"

## API Endpoints

### Backend Endpoints (http://localhost:8000)

1. **POST /chat** - Streaming chat endpoint
   - Request body: `{ "content": "message", "session_id": "session_id" }`
   - Response: Server-Sent Events (SSE) stream
   - Returns AI responses in real-time

2. **POST /analyze-threat** - Threat analysis
   - Request body: `{ "content": "threat_description", "session_id": "session_id" }`
   - Response: JSON with threat analysis

3. **DELETE /clear-session/{session_id}** - Clear conversation history
   - Response: `{ "status": "cleared", "session_id": "..." }`

4. **GET /health** - Health check
   - Response: `{ "status": "operational", "service": "CyberGuard AI" }`

## Features

### Frontend Features
- ✅ Real-time streaming responses from AI
- ✅ Automatic backend health checking
- ✅ Graceful fallback when backend is offline
- ✅ Session management
- ✅ Message history
- ✅ Quick reply suggestions
- ✅ Typing indicators
- ✅ Error handling
- ✅ **UI completely unchanged** - same look and feel

### Backend Features
- ✅ Groq AI integration (llama-3.1-8b-instant)
- ✅ Streaming responses for real-time chat
- ✅ Cybersecurity expert system prompt
- ✅ Session-based conversation history
- ✅ Threat analysis endpoint
- ✅ CORS enabled for cross-origin requests
- ✅ Environment-based configuration

## Configuration

### Frontend Configuration
Edit `src/environments/environment.ts` to change the API URL:

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8000'  // Change this to your backend URL
};
```

### Backend Configuration
Edit `.env` file in the AI_bot directory:

```env
GROQ_API_KEY=your_api_key_here
```

## Troubleshooting

### Backend Not Connecting
1. Ensure the FastAPI server is running on port 8000
2. Check the console for CORS errors
3. Verify the API URL in `environment.ts`

### No AI Responses
1. Verify your Groq API key is correct in `.env`
2. Check the backend console for errors
3. Ensure you have internet connection (Groq API requires internet)

### Streaming Not Working
1. Check browser console for errors
2. Ensure your browser supports Fetch API and ReadableStream
3. Try clearing browser cache

## Development Notes

### Why Fetch API Instead of EventSource?
The implementation uses Fetch API with ReadableStream instead of EventSource because:
1. Better control over request headers
2. Works with POST requests (EventSource only supports GET)
3. More flexible error handling
4. Better support for custom authentication

### Session Management
- Each browser session gets a unique session ID
- Sessions are stored in-memory on the backend
- Clearing chat creates a new session
- Sessions persist across page refreshes (stored in service)

### Error Handling
- Frontend checks backend health on initialization
- Graceful degradation when backend is offline
- User-friendly error messages in Arabic
- Automatic retry logic can be added if needed

## Future Enhancements

Potential improvements:
1. Add authentication and user accounts
2. Persist chat history to database
3. Add file upload for threat analysis
4. Implement rate limiting
5. Add WebSocket support for better real-time performance
6. Add message reactions and feedback
7. Implement conversation export
8. Add multi-language support

## Security Considerations

1. **API Key Security**: Never commit `.env` file to git
2. **CORS**: Configure CORS properly for production
3. **Rate Limiting**: Add rate limiting to prevent abuse
4. **Input Validation**: Backend validates all inputs
5. **Session Security**: Consider adding session expiration
6. **HTTPS**: Use HTTPS in production

## License
This integration maintains the same license as the parent projects.

## Support
For issues or questions:
- Check the console logs (browser and backend)
- Review this guide
- Check the original AI_bot README
- Check the NETFRED-Frontend README
