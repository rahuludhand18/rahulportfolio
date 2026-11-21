# rahul-portfolio — Rahul R Udhand Personal Portfolio & Rana AI

A modern, responsive personal portfolio website for **Rahul R Udhand** (Artificial Intelligence & Backend Developer), featuring the **Rana AI** RAG assistant powered by FastAPI and ChromaDB.

## Features
- **Hero & Avatar Showcase**: Animated Batman tactical halo, typewriter greeting, interactive anime/real photo flip, and direct resume download.
- **About Me**: Artificial Intelligence and Backend Developer professional profile.
- **Technical Skills**: Structured strictly from Rahul's resume (Generative AI, Backend, Python, PostgreSQL, ChromaDB, Docker, etc.).
- **Interactive Projects**: AI and backend system highlights.
- **Get In Touch**: Direct links for Email, Phone (+91 8748892197), LinkedIn, GitHub, and Resume PDF.
- **Rana AI Chatbot**:
  - Semantic vector retrieval using local ChromaDB and ONNX embeddings.
  - Interactive starter questions and dynamic follow-up chips.
  - In-chat instant resume PDF download.
  - Automatic smooth scrolling to relevant sections on the page.

## Running Locally

### Frontend (React + Vite)
```bash
npm install
npm run dev
```
Serves locally at `http://localhost:8080/`.

### Backend (Python FastAPI + ChromaDB)
```bash
cd rana-ai-backend
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8001
```
Serves locally at `http://localhost:8001/`.
