# 🛡️ NetFred AI - Advanced Cybersecurity Chat System

![NetFred AI Banner](https://img.shields.io/badge/NetFred-AI_Powered_Security-blue?style=for-the-badge&logo=security-network)
![Angular](https://img.shields.io/badge/Angular-18.0.0-DD0031?style=for-the-badge&logo=angular)
![FastAPI](https://img.shields.io/badge/FastAPI-0.111.0-009688?style=for-the-badge&logo=fastapi)
![Python](https://img.shields.io/badge/Python-3.8+-3776AB?style=for-the-badge&logo=python)
![Groq AI](https://img.shields.io/badge/AI-Groq_Llama_3-purple?style=for-the-badge&logo=openai)

## 🌟 Overview

**NetFred AI** is a state-of-the-art **Web-based Cybersecurity Assistant** designed to provide real-time, expert-level advice on internet privacy, security, and anonymity. 

By integrating a powerful **Angular 18 Frontend** with a high-performance **FastAPI Backend**, NetFred delivers streaming AI responses powered by **Groq's Llama 3.1 8b model**. Whether you're a security professional or a privacy-conscious user, NetFred is your personal cybersecurity consultant.

---

## ✨ Key Features

### 🧠 Intelligent AI Chatbot
- **Real-Time Streaming**: Experience instant responses character-by-character, just like ChatGPT.
- **Cybersecurity Expert Persona**: The AI is fine-tuned to act as a security expert with 15+ years of experience.
- **Context-Aware**: Remembers your conversation history for seamless follow-up questions.
- **Bilingual Support**: Fully capable in both **Arabic 🇸🇦** and **English 🇺🇸**.

### 🛡️ Robust Architecture
- **Fault Tolerance**: Gracefully handles backend outages without crashing the UI.
- **Session Management**: Unique session IDs ensure your conversation context is preserved.
- **Health Checks**: Automatically verifies backend status before initiating chat.

### 🎨 Modern UI/UX
- **Responsive Design**: Works perfectly on desktop and mobile devices.
- **RTL Support**: Native Right-to-Left support for Arabic users.
- **Clean Interface**: A distraction-free environment focused on security advice.

---

## 🛠️ Technology Stack

| Component | Technology | Description |
|-----------|------------|-------------|
| **Frontend** | ![Angular](https://img.shields.io/badge/Angular-DD0031?style=flat-square&logo=angular&logoColor=white) | Robust SPA framework for dynamic interfaces. |
| **Backend** | ![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white) | High-performance Python API framework. |
| **AI Model** | ![Groq](https://img.shields.io/badge/Groq-Llama_3-purple?style=flat-square&logo=openai&logoColor=white) | Llama 3.1 8b driven by Groq's LPU for speed. |
| **Language** | ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) | Strictly typed JavaScript for reliability. |
| **Style** | ![SCSS](https://img.shields.io/badge/SCSS-CC6699?style=flat-square&logo=sass&logoColor=white) | Powerful CSS preprocessor for styling. |

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:
- **Node.js** (v18+ recommended)
- **Python** (v3.8+)
- **NPM** (Package Manager)
- A **Groq API Key** (Get one at [console.groq.com](https://console.groq.com))

### 📥 Installation and Setup

#### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/netfred-full-web.git
cd netfred-full-web
```

#### 2. Configure Backend
Create a `.env` file in the `AI_bot` directory:
```bash
echo "GROQ_API_KEY=your_actual_api_key_here" > AI_bot/.env
```
> ⚠️ **IMPORTANT**: Never commit your API key to version control!

#### 3. Run the Application (Automatic) ⚡
We've included a handy script to start everything at once:
```bash
./start.sh
```
This script will:
1.  Check for prerequisites.
2.  Install frontend dependencies (`npm install`).
3.  Create a Python virtual environment and install backend deps.
4.  Launch both the **FastAPI Backend** and **Angular Frontend**.

#### 4. Run Manually (Optional)
<details>
<summary>Click to see manual start instructions</summary>

**Backend (Terminal 1):**
```bash
cd AI_bot
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python main.py
```

**Frontend (Terminal 2):**
```bash
cd NETFRED-Frontend
npm install
npm start
```
</details>

---

## 🖥️ Usage

Once running, access the application at:

- **Frontend Application**: `http://localhost:4200`
- **Backend API Docs**: `http://localhost:8000/docs`

### Chat Interface
1.  Navigate to the **Chat** tab.
2.  Wait for the "System Initialized" message.
3.  Type a question like:
    - *"How do I protect my Wi-Fi network?"*
    - *"ما هي أفضل برامج مكافحة الفيروسات؟"*
4.  Watch the AI stream the answer in real-time!

---

## 📂 Project Structure

```bash
full_WEB/
├── AI_bot/                  # 🐍 Python FastAPI Backend
│   ├── main.py              # Main application entry point
│   ├── requirements.txt     # Python dependencies
│   ├── .env                 # API Keys (GitIgnored)
│   └── venv/                # Virtual Environment
│
├── NETFRED-Frontend/        # 🅰️ Angular Frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── services/    # API Services (Chatbot logic)
│   │   │   ├── pages/       # Application Pages
│   │   │   └── ...
│   │   ├── environments/    # Config for Dev/Prod
│   │   └── ...
│   ├── package.json         # NPM Dependencies
│   └── angular.json         # Angular Configuration
│
├── start.sh                 # 🚀 Quick Start Script
├── INTEGRATION_GUIDE.md     # Detailed integration docs
└── SUMMARY.md               # Summary of recent changes
```

---

## 🔧 Configuration

### Environment Variables
The application uses environment variables for sensitive data.

| Variable | Location | Description |
|----------|----------|-------------|
| `GROQ_API_KEY` | `AI_bot/.env` | Your Groq Cloud API Key for AI access. |

### Frontend Customization
Edit `src/environments/environment.ts` to change the API endpoint:
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8000' // Change if backend runs elsewhere
};
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1.  Fork the repository.
2.  Create a feature branch (`git checkout -b feature/AmazingFeature`).
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4.  Push to the branch (`git push origin feature/AmazingFeature`).
5.  Open a Pull Request.

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 🆘 Troubleshooting

| Issue | Solution |
|-------|----------|
| **Backend fails to start** | Ensure `AI_bot/.env` exists and contains a valid `GROQ_API_KEY`. Check if port 8000 is free. |
| **Frontend shows connection error** | Verify the backend is running `curl http://localhost:8000/health`. |
| **AI responses are empty** | Check your internet connection and Groq API quota. |

---

<p align="center">
  Made with ❤️ by the NetFred Team
</p>
# NETFRED_WEB
