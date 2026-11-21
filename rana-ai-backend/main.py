import os
import base64
from contextlib import asynccontextmanager
from typing import Literal
from dotenv import load_dotenv
from fastapi import FastAPI, Header, HTTPException, status, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
from pydantic import BaseModel, Field
from rag_engine import RanaRAGEngine

load_dotenv()

ADMIN_API_KEY = os.getenv("ADMIN_API_KEY")
ALLOWED_ORIGINS = [
    o.strip() for o in os.getenv("ALLOWED_ORIGINS", "*").split(",") if o.strip()
]


def verify_admin_key(x_admin_key: str | None = Header(default=None)):
    """Protects admin and ingestion endpoints from unauthorized public access."""
    if not ADMIN_API_KEY or x_admin_key != ADMIN_API_KEY:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin access forbidden: invalid or missing X-Admin-Key header.",
        )


rag_engine: RanaRAGEngine | None = None


@asynccontextmanager
async def lifespan(app: FastAPI):
    global rag_engine
    rag_engine = RanaRAGEngine()
    yield


app = FastAPI(title="Rana AI — Portfolio RAG API", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=False if "*" in ALLOWED_ORIGINS else True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Message(BaseModel):
    role: Literal["user", "assistant"]
    content: str


class ChatRequest(BaseModel):
    message: str | None = None
    query: str | None = None
    history: list[Message] = Field(default_factory=list)
    conversation_history: list[Message] = Field(default_factory=list)


class ChatResponse(BaseModel):
    reply: str
    sources: list[str]
    suggested_followups: list[str]
    scroll_target: str | None = None


class IngestRequest(BaseModel):
    id: str
    topic: str
    text: str
    scroll_target: str = "about"


class PhotoUploadRequest(BaseModel):
    image: str


class ProjectPhotoUploadRequest(BaseModel):
    folder: str
    image: str


@app.post("/api/upload-profile-photo", dependencies=[Depends(verify_admin_key)])
def upload_profile_photo(req: PhotoUploadRequest):
    try:
        raw_data = req.image.split(",", 1)[1] if "," in req.image else req.image
        img_bytes = base64.b64decode(raw_data)
        target_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "public"))
        os.makedirs(target_dir, exist_ok=True)
        with open(os.path.join(target_dir, "profile.jpg"), "wb") as f:
            f.write(img_bytes)
        return {"status": "ok", "url": "/profile.jpg"}
    except Exception as e:
        return JSONResponse(status_code=400, content={"error": str(e)})


@app.post("/api/upload-project-photo", dependencies=[Depends(verify_admin_key)])
def upload_project_photo(req: ProjectPhotoUploadRequest):
    try:
        raw_data = req.image.split(",", 1)[1] if "," in req.image else req.image
        img_bytes = base64.b64decode(raw_data)
        safe_folder = "".join(c for c in req.folder if c.isalnum() or c in "-_")
        target_dir = os.path.abspath(
            os.path.join(os.path.dirname(__file__), "..", "public", "projects", safe_folder)
        )
        os.makedirs(target_dir, exist_ok=True)
        with open(os.path.join(target_dir, "preview.jpg"), "wb") as f:
            f.write(img_bytes)
        return {"status": "ok", "url": f"/projects/{safe_folder}/preview.jpg"}
    except Exception as e:
        return JSONResponse(status_code=400, content={"error": str(e)})


@app.get("/health")
def health():
    return {
        "status": "ok",
        "bot": "Rana AI",
        "embedding_mode": "gemini_api" if (rag_engine and rag_engine.use_api_embeddings) else "local_onnx",
        "llm_provider": rag_engine.llm.provider if rag_engine else "uninitialized",
    }


@app.get("/api/resume")
@app.get("/download-resume")
def download_resume():
    file_path = os.path.join(os.path.dirname(__file__), "AI and ML enginner only.pdf")
    if os.path.exists(file_path):
        return FileResponse(
            file_path,
            media_type="application/pdf",
            filename="Rahul_R_Udhand_Resume.pdf",
        )
    return JSONResponse(status_code=404, content={"error": "Resume file not found"})


@app.post("/api/chat", response_model=ChatResponse)
def chat(req: ChatRequest):
    assert rag_engine is not None
    user_query = (req.message or req.query or "").strip()
    history_items = req.history or req.conversation_history
    result = rag_engine.answer(
        query=user_query,
        history=[m.model_dump() for m in history_items[-6:]],
    )
    return ChatResponse(**result)


@app.post("/api/ingest", dependencies=[Depends(verify_admin_key)])
def ingest(req: IngestRequest):
    assert rag_engine is not None
    rag_engine.add_document(req.id, req.topic, req.text, req.scroll_target)
    return {"status": "indexed", "id": req.id}