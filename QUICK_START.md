# NetFred AI Integration - Quick Reference

## 🚀 Quick Start

```bash
cd /home/khaled/Documents/new/full_WEB
./start.sh
```

Then open: http://localhost:4200

## 📋 Prerequisites Checklist

- [ ] Python 3.8+ installed
- [ ] Node.js 18+ installed
- [ ] Groq API key obtained from https://console.groq.com
- [ ] API key added to `AI_bot/.env` file

## 🔧 Setup Steps

### 1. Backend Setup (One-time)

```bash
cd AI_bot

# Create virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env
nano .env  # Add your GROQ_API_KEY
```

### 2. Frontend Setup (One-time)

```bash
cd NETFRED-Frontend
npm install
```

### 3. Start Both Servers

**Option A: Use the start script (Recommended)**
```bash
cd /home/khaled/Documents/new/full_WEB
./start.sh
```

**Option B: Manual start**

Terminal 1 (Backend):
```bash
cd AI_bot
source venv/bin/activate
python main.py
```

Terminal 2 (Frontend):
```bash
cd NETFRED-Frontend
npm start
```

## 🌐 URLs

| Service | URL | Description |
|---------|-----|-------------|
| Frontend | http://localhost:4200 | Angular application |
| Backend API | http://localhost:8000 | FastAPI server |
| API Docs | http://localhost:8000/docs | Swagger documentation |
| Health Check | http://localhost:8000/health | Backend status |

## 🧪 Testing the Integration

1. Open http://localhost:4200
2. Navigate to the Chat page
3. You should see: "مرحباً! أنا NET FRED AI..."
4. Try these questions:

**Arabic:**
- ما هي أفضل ممارسات الأمن السيبراني؟
- كيف أحمي نفسي من التصيد الاحتيالي؟
- ما هو الفرق بين VPN و Proxy؟

**English:**
- What are the best cybersecurity practices?
- How do I protect myself from phishing?
- What is penetration testing?

## 📊 Integration Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    User's Browser                        │
│                  http://localhost:4200                   │
└────────────────────────┬────────────────────────────────┘
                         │
                         │ HTTP/SSE
                         ▼
┌─────────────────────────────────────────────────────────┐
│              NETFRED Frontend (Angular)                  │
│                                                           │
│  ┌──────────────┐          ┌──────────────┐            │
│  │ Chat Page    │──────────│ Chatbot      │            │
│  │ (chat.ts)    │          │ Service      │            │
│  │              │          │ (chatbot.ts) │            │
│  └──────────────┘          └──────┬───────┘            │
│                                    │                     │
└────────────────────────────────────┼─────────────────────┘
                                     │
                                     │ POST /chat
                                     │ (Streaming)
                                     ▼
┌─────────────────────────────────────────────────────────┐
│              AI_bot Backend (FastAPI)                    │
│                  http://localhost:8000                   │
│                                                           │
│  ┌──────────────┐          ┌──────────────┐            │
│  │ FastAPI      │──────────│ Session      │            │
│  │ Endpoints    │          │ Manager      │            │
│  └──────┬───────┘          └──────────────┘            │
│         │                                                │
│         │ API Call                                       │
│         ▼                                                │
│  ┌──────────────┐                                       │
│  │ Groq Client  │                                       │
│  └──────┬───────┘                                       │
└─────────┼───────────────────────────────────────────────┘
          │
          │ HTTPS
          ▼
┌─────────────────────────────────────────────────────────┐
│                    Groq AI API                           │
│              (llama-3.1-8b-instant)                      │
└─────────────────────────────────────────────────────────┘
```

## 🔄 Message Flow

```
1. User types message in chat
   ↓
2. Chat Component captures input
   ↓
3. Chatbot Service sends to FastAPI
   ↓
4. FastAPI forwards to Groq AI
   ↓
5. Groq AI streams response back
   ↓
6. FastAPI streams to frontend
   ↓
7. Chat Component displays streaming text
   ↓
8. User sees real-time AI response
```

## 📁 Modified Files

### Created:
- ✅ `NETFRED-Frontend/src/environments/environment.ts`
- ✅ `NETFRED-Frontend/src/environments/environment.prod.ts`
- ✅ `INTEGRATION_GUIDE.md`
- ✅ `SUMMARY.md`
- ✅ `start.sh`

### Modified:
- ✅ `NETFRED-Frontend/src/app/services/chatbot.ts`
- ✅ `NETFRED-Frontend/src/app/pages/chat/chat.ts`

### Unchanged:
- ✅ `NETFRED-Frontend/src/app/pages/chat/chat.html` (UI)
- ✅ `NETFRED-Frontend/src/app/pages/chat/chat.scss` (Styles)
- ✅ All AI_bot backend files

## 🎯 Key Features

| Feature | Status | Description |
|---------|--------|-------------|
| Streaming Responses | ✅ | Real-time AI responses |
| Session Management | ✅ | Conversation context |
| Health Check | ✅ | Backend availability |
| Offline Mode | ✅ | Graceful degradation |
| Error Handling | ✅ | User-friendly messages |
| Arabic Support | ✅ | RTL and Arabic UI |
| English Support | ✅ | Bilingual AI |
| Cybersecurity Expert | ✅ | Specialized AI persona |

## ⚠️ Troubleshooting

### Backend won't start
```bash
# Check if port 8000 is in use
lsof -i :8000

# Kill process if needed
kill -9 <PID>

# Check API key
cat AI_bot/.env
```

### Frontend can't connect
```bash
# Test backend health
curl http://localhost:8000/health

# Check environment config
cat NETFRED-Frontend/src/environments/environment.ts
```

### No AI responses
```bash
# Check backend logs
cd AI_bot
source venv/bin/activate
python main.py

# Look for errors in terminal
```

## 🔒 Security Notes

1. **Never commit `.env` file**
   ```bash
   # Already in .gitignore
   AI_bot/.env
   ```

2. **API Key Protection**
   - Keep Groq API key secret
   - Don't share in screenshots
   - Rotate if exposed

3. **CORS Configuration**
   - Currently allows all origins (development)
   - Restrict in production

## 📚 Documentation

- **`INTEGRATION_GUIDE.md`** - Complete integration documentation
- **`SUMMARY.md`** - Overview of changes
- **`AI_bot/README.md`** - Backend documentation
- **`NETFRED-Frontend/README.md`** - Frontend documentation

## 🎉 Success Indicators

You know the integration is working when:

1. ✅ Backend starts without errors on port 8000
2. ✅ Frontend starts without errors on port 4200
3. ✅ Chat page shows "NET FRED AI" welcome message
4. ✅ Responses stream in real-time (not instant)
5. ✅ AI provides cybersecurity-focused answers
6. ✅ No console errors in browser

## 🚦 Next Steps

1. **Test thoroughly** - Try various questions
2. **Customize AI** - Edit system prompt in `AI_bot/main.py`
3. **Add features** - Threat analysis, file upload, etc.
4. **Deploy** - When ready for production

---

**Need help?** Check `INTEGRATION_GUIDE.md` for detailed information.
