import os
import base64
from contextlib import asynccontextmanager
from typing import Literal
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
from pydantic import BaseModel, Field
from rag_engine import RanaRAGEngine

rag_engine: RanaRAGEngine | None = None


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Initialize ChromaDB and embedding model once on startup
    global rag_engine
    rag_engine = RanaRAGEngine()
    yield


app = FastAPI(title="Rana AI — Portfolio RAG API", lifespan=lifespan)

# Restrict allow_origins to your Lovable / custom domain once deployed
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Message(BaseModel):
    role: Literal["user", "assistant"]
    content: str


class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=1000)
    history: list[Message] = Field(default_factory=list)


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


@app.post("/api/upload-profile-photo")
def upload_profile_photo(req: PhotoUploadRequest):
    try:
        raw_data = req.image
        if "," in raw_data:
            raw_data = raw_data.split(",", 1)[1]
        img_bytes = base64.b64decode(raw_data)
        target_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "public"))
        os.makedirs(target_dir, exist_ok=True)
        file_path = os.path.join(target_dir, "profile.jpg")
        with open(file_path, "wb") as f:
            f.write(img_bytes)
        return {"status": "ok", "url": "/profile.jpg"}
    except Exception as e:
        return JSONResponse(status_code=400, content={"error": str(e)})


@app.post("/api/upload-project-photo")
def upload_project_photo(req: ProjectPhotoUploadRequest):
    try:
        raw_data = req.image
        if "," in raw_data:
            raw_data = raw_data.split(",", 1)[1]
        img_bytes = base64.b64decode(raw_data)
        safe_folder = "".join(c for c in req.folder if c.isalnum() or c in "-_")
        target_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "public", "projects", safe_folder))
        os.makedirs(target_dir, exist_ok=True)
        file_path = os.path.join(target_dir, "preview.jpg")
        with open(file_path, "wb") as f:
            f.write(img_bytes)
        return {"status": "ok", "url": f"/projects/{safe_folder}/preview.jpg"}
    except Exception as e:
        return JSONResponse(status_code=400, content={"error": str(e)})


@app.get("/health")
def health():
    return {"status": "ok", "bot": "Rana AI"}


@app.get("/api/resume")
@app.get("/download-resume")
def download_resume():
    file_path = "AI and ML enginner only.pdf"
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
    result = rag_engine.answer(
        query=req.message,
        history=[m.model_dump() for m in req.history[-6:]],
    )
    return ChatResponse(**result)


@app.post("/api/ingest")
def ingest(req: IngestRequest):
    assert rag_engine is not None
    rag_engine.add_document(req.id, req.topic, req.text, req.scroll_target)
    return {"status": "indexed", "id": req.id}
