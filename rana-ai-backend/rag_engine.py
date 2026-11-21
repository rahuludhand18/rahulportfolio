# import os
# import sys
# from typing import Any
# import warnings

# # Handle application control / security restrictions on native cygrpc on Windows
# if "grpc" not in sys.modules:
#     try:
#         import grpc  # type: ignore
#     except Exception:
#         from unittest.mock import MagicMock
#         mock_grpc = MagicMock()
#         mock_grpc.__version__ = "1.68.0"
#         sys.modules["grpc"] = mock_grpc
#         sys.modules["grpc._cython"] = MagicMock()
#         sys.modules["grpc._cython.cygrpc"] = MagicMock()

# warnings.filterwarnings("ignore", category=RuntimeWarning, module="opentelemetry")

# import chromadb
# from knowledge import KNOWLEDGE_CHUNKS


# class LLMClient:
#     """
#     Pluggable LLM layer.
#     Currently runs in local RAG-retrieval mode (zero API cost).
#     Swap `generate()` when you are ready to plug in Gemini, Groq, OpenAI, or Ollama.
#     """

#     def __init__(self) -> None:
#         self.provider = os.getenv("LLM_PROVIDER", "rag_only")

#     def generate(
#         self,
#         query: str,
#         retrieved_docs: list[dict[str, Any]],
#         history: list[dict[str, str]],
#     ) -> str:
#         if not retrieved_docs:
#             return (
#                 "I'm **Rana AI**, Rahul's portfolio assistant! I don't have details on that "
#                 "specific topic yet, but you can ask me about Rahul's **projects**, "
#                 "**tech stack**, **AI/ML work**, or jump to the **Contact** section to reach him directly."
#             )

#         # --- FUTURE LLM INTEGRATION HOOK ---
#         # When ready, set LLM_PROVIDER=gemini (or groq/openai/ollama) in .env
#         # and route `system_prompt + context + history + query` to your SDK here.
#         #
#         # Example (google-genai):
#         # if self.provider == "gemini":
#         #     from google import genai
#         #     client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))
#         #     context = "\n\n".join(f"[{d['topic']}]: {d['text']}" for d in retrieved_docs)
#         #     prompt = (
#         #         f"You are Rana AI, Rahul R Udhand's witty, concise portfolio assistant.\n"
#         #         f"Answer strictly from this context:\n{context}\n\n"
#         #         f"Visitor question: {query}"
#         #     )
#         #     res = client.models.generate_content(model="gemini-2.5-flash", contents=prompt)
#         #     return res.text

#         # Default RAG-only synthesis (works offline & free today)
#         primary = retrieved_docs[0]
#         reply_parts = [f"**{primary['topic']}**\n{primary['text']}"]

#         if len(retrieved_docs) > 1 and retrieved_docs[1]["distance"] < 0.62:
#             secondary = retrieved_docs[1]
#             reply_parts.append(f"\n\n**Related — {secondary['topic']}**\n{secondary['text']}")

#         return "".join(reply_parts)


# class RanaRAGEngine:
#     def __init__(self, persist_dir: str = "./rana_chroma_db") -> None:
#         self.client = chromadb.PersistentClient(path=persist_dir)
#         self.collection = self.client.get_or_create_collection(
#             name="rana_portfolio_kb",
#             metadata={"hnsw:space": "cosine"},
#         )
#         self.llm = LLMClient()
#         self.sync_knowledge_base()

#     def sync_knowledge_base(self) -> None:
#         """Upserts all chunks from knowledge.py into ChromaDB."""
#         self.collection.upsert(
#             ids=[c["id"] for c in KNOWLEDGE_CHUNKS],
#             documents=[f"{c['topic']}: {c['text']}" for c in KNOWLEDGE_CHUNKS],
#             metadatas=[
#                 {
#                     "topic": c["topic"],
#                     "scroll_target": c["scroll_target"],
#                     "followups": "|".join(c["followups"]),
#                 }
#                 for c in KNOWLEDGE_CHUNKS
#             ],
#         )

#     def add_document(
#         self, doc_id: str, topic: str, text: str, scroll_target: str = "about"
#     ) -> None:
#         """Dynamically add new documents/resume updates to the vector store."""
#         self.collection.upsert(
#             ids=[doc_id],
#             documents=[f"{topic}: {text}"],
#             metadatas=[{"topic": topic, "scroll_target": scroll_target, "followups": ""}],
#         )

#     def answer(self, query: str, history: list[dict[str, str]]) -> dict[str, Any]:
#         # Handle simple greetings cleanly without forcing a vector match
#         normalized = query.strip().lower()
#         if normalized in {"hi", "hello", "hey", "yo", "hola"}:
#             return {
#                 "reply": (
#                     "Hey! I'm **Rana AI**, Rahul R Udhand's interactive portfolio assistant. "
#                     "Ask me about his **projects**, **tech stack**, **AI/ML experience**, or how to **get in touch**."
#                 ),
#                 "sources": ["Rana AI"],
#                 "suggested_followups": [
#                     "Who is Rahul?",
#                     "Featured Projects & AI Work",
#                     "Tech Stack & Skills",
#                 ],
#                 "scroll_target": None,
#             }

#         results = self.collection.query(query_texts=[query], n_results=3)

#         docs = results["documents"][0] if results["documents"] else []
#         metas = results["metadatas"][0] if results["metadatas"] else []
#         dists = results["distances"][0] if results["distances"] else []

#         # Filter by cosine distance threshold (lower = more similar)
#         relevant: list[dict[str, Any]] = []
#         for doc, meta, dist in zip(docs, metas, dists):
#             if dist <= 0.78:
#                 clean_text = doc.split(": ", 1)[1] if ": " in doc else doc
#                 relevant.append(
#                     {
#                         "topic": meta["topic"],
#                         "text": clean_text,
#                         "scroll_target": meta["scroll_target"],
#                         "followups": [f for f in meta.get("followups", "").split("|") if f],
#                         "distance": dist,
#                     }
#                 )

#         reply = self.llm.generate(query, relevant, history)

#         sources = [r["topic"] for r in relevant[:2]]
#         scroll_target = relevant[0]["scroll_target"] if relevant else None
#         followups = (
#             relevant[0]["followups"]
#             if relevant and relevant[0]["followups"]
#             else ["Who is Rahul?", "Featured Projects & AI Work", "How can I contact Rahul?"]
#         )

#         return {
#             "reply": reply,
#             "sources": sources,
#             "suggested_followups": followups[:3],
#             "scroll_target": scroll_target,
#         }
import os
import sys
from typing import Any
import warnings

# Handle application control / security restrictions on native cygrpc on Windows
if "grpc" not in sys.modules:
    try:
        import grpc  # type: ignore
    except Exception:
        from unittest.mock import MagicMock
        mock_grpc = MagicMock()
        mock_grpc.__version__ = "1.68.0"
        sys.modules["grpc"] = mock_grpc
        sys.modules["grpc._cython"] = MagicMock()
        sys.modules["grpc._cython.cygrpc"] = MagicMock()

warnings.filterwarnings("ignore", category=RuntimeWarning, module="opentelemetry")

import chromadb
from google import genai
from knowledge import KNOWLEDGE_CHUNKS


class LLMClient:
    """
    Pluggable LLM layer.
    - LLM_PROVIDER=rag_only (default): returns retrieved RAG chunks cleanly (0 LLM calls).
    - LLM_PROVIDER=gemini: synthesizes conversational answers via Gemini Free Tier.
    """

    def __init__(self, genai_client: genai.Client | None = None) -> None:
        self.provider = os.getenv("LLM_PROVIDER", "rag_only").lower()
        self.llm_model = os.getenv("LLM_MODEL", "gemini-3.5-flash-lite")
        self.genai_client = genai_client

    def generate(
        self,
        query: str,
        retrieved_docs: list[dict[str, Any]],
        history: list[dict[str, str]],
    ) -> str:
        if not retrieved_docs:
            return (
                "I'm **Rana AI**, Rahul's portfolio assistant! I don't have details on that "
                "specific topic yet, but you can ask me about Rahul's **projects**, "
                "**tech stack**, **experience**, or jump to the **Contact** section to reach him directly."
            )

        if self.provider == "gemini" and self.genai_client is not None:
            try:
                context = "\n\n".join(f"[{d['topic']}]: {d['text']}" for d in retrieved_docs)
                recent_history = "\n".join(
                    f"{m.get('role', 'user')}: {m.get('content', '')}" for m in history[-4:]
                )
                prompt = (
                    "You are Rana AI, Rahul R Udhand's sharp, friendly, concise portfolio assistant.\n"
                    "Answer strictly using the provided Context. Format with clean Markdown.\n"
                    "Do not invent facts outside the context.\n\n"
                    f"Context:\n{context}\n\n"
                    f"Conversation History:\n{recent_history}\n\n"
                    f"Visitor Question: {query}"
                )
                res = self.genai_client.models.generate_content(
                    model=self.llm_model,
                    contents=prompt,
                )
                if res.text:
                    return res.text
            except Exception:
                # Fall through safely to RAG-only synthesis if API quota is hit
                pass

        # Default RAG-only synthesis (works offline & free today)
        primary = retrieved_docs[0]
        reply_parts = [f"**{primary['topic']}**\n{primary['text']}"]

        if len(retrieved_docs) > 1 and retrieved_docs[1]["distance"] < 0.62:
            secondary = retrieved_docs[1]
            reply_parts.append(f"\n\n**Related — {secondary['topic']}**\n{secondary['text']}")

        return "".join(reply_parts)


class RanaRAGEngine:
    def __init__(self, persist_dir: str = "./rana_chroma_db") -> None:
        api_key = os.getenv("GEMINI_API_KEY")
        self.genai_client = genai.Client(api_key=api_key) if api_key else None
        self.embed_model = os.getenv("EMBED_MODEL", "gemini-embedding-001")
        self.use_api_embeddings = self.genai_client is not None

        self.client = chromadb.PersistentClient(path=persist_dir)
        # Keep separate collections so local (384-dim) and API (3072-dim) vectors never clash
        collection_name = "rana_portfolio_kb_api" if self.use_api_embeddings else "rana_portfolio_kb"
        self.collection = self.client.get_or_create_collection(
            name=collection_name,
            metadata={"hnsw:space": "cosine"},
            embedding_function=None if self.use_api_embeddings else chromadb.utils.embedding_functions.DefaultEmbeddingFunction(),
        )
        self.llm = LLMClient(genai_client=self.genai_client)
        self.sync_knowledge_base()

    def _embed(self, texts: list[str]) -> list[list[float]]:
        assert self.genai_client is not None
        res = self.genai_client.models.embed_content(
            model=self.embed_model,
            contents=texts,
        )
        return [e.values for e in res.embeddings]

    def sync_knowledge_base(self) -> None:
        """Upserts all chunks from knowledge.py into ChromaDB."""
        ids = [c["id"] for c in KNOWLEDGE_CHUNKS]
        docs = [f"{c['topic']}: {c['text']}" for c in KNOWLEDGE_CHUNKS]
        metas = [
            {
                "topic": c["topic"],
                "scroll_target": c["scroll_target"],
                "followups": "|".join(c["followups"]),
            }
            for c in KNOWLEDGE_CHUNKS
        ]
        if self.use_api_embeddings:
            self.collection.upsert(ids=ids, documents=docs, embeddings=self._embed(docs), metadatas=metas)
        else:
            self.collection.upsert(ids=ids, documents=docs, metadatas=metas)

    def add_document(
        self, doc_id: str, topic: str, text: str, scroll_target: str = "about"
    ) -> None:
        """Dynamically add new documents/resume updates to the vector store."""
        doc = f"{topic}: {text}"
        meta = [{"topic": topic, "scroll_target": scroll_target, "followups": ""}]
        if self.use_api_embeddings:
            self.collection.upsert(ids=[doc_id], documents=[doc], embeddings=self._embed([doc]), metadatas=meta)
        else:
            self.collection.upsert(ids=[doc_id], documents=[doc], metadatas=meta)

    def answer(self, query: str, history: list[dict[str, str]]) -> dict[str, Any]:
        normalized = query.strip().lower()
        if not normalized or normalized in {"hi", "hello", "hey", "yo", "hola"}:
            return {
                "reply": (
                    "Hey! I'm **Rana AI**, Rahul R Udhand's interactive portfolio assistant. "
                    "Ask me about his **projects**, **tech stack**, **AI/ML experience**, or how to **get in touch**."
                ),
                "sources": ["Rana AI"],
                "suggested_followups": [
                    "Who is Rahul?",
                    "Featured Projects & AI Work",
                    "Tech Stack & Skills",
                ],
                "scroll_target": None,
            }

        if self.use_api_embeddings:
            results = self.collection.query(query_embeddings=self._embed([query]), n_results=3)
            max_distance = 0.65
        else:
            results = self.collection.query(query_texts=[query], n_results=3)
            max_distance = 0.78

        docs = results["documents"][0] if results["documents"] else []
        metas = results["metadatas"][0] if results["metadatas"] else []
        dists = results["distances"][0] if results["distances"] else []

        relevant: list[dict[str, Any]] = []
        for doc, meta, dist in zip(docs, metas, dists):
            if dist <= max_distance:
                clean_text = doc.split(": ", 1)[1] if ": " in doc else doc
                relevant.append(
                    {
                        "topic": meta["topic"],
                        "text": clean_text,
                        "scroll_target": meta["scroll_target"],
                        "followups": [f for f in meta.get("followups", "").split("|") if f],
                        "distance": dist,
                    }
                )

        reply = self.llm.generate(query, relevant, history)

        sources = [r["topic"] for r in relevant[:2]]
        scroll_target = relevant[0]["scroll_target"] if relevant else None
        followups = (
            relevant[0]["followups"]
            if relevant and relevant[0]["followups"]
            else ["Who is Rahul?", "Featured Projects & AI Work", "How can I contact Rahul?"]
        )

        return {
            "reply": reply,
            "sources": sources,
            "suggested_followups": followups[:3],
            "scroll_target": scroll_target,
        }