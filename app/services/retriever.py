from typing import List, Optional
from langchain_openai import OpenAIEmbeddings

from app.config import settings
from app.database import SessionLocal
from app.models.models import KnowledgeChunk

embeddings_model = OpenAIEmbeddings(
    model="text-embedding-3-small",
    api_key=settings.OPENAI_API_KEY,
)


def search_knowledge_base(
    query: str,
    topics: Optional[List[str]] = None,
    top_k: int = 4,
) -> List[dict]:
    """Finds the top_k most relevant website chunks for a user's question."""
    query_vector = embeddings_model.embed_query(query)

    db = SessionLocal()
    try:
        q = db.query(
            KnowledgeChunk.topic,
            KnowledgeChunk.url,
            KnowledgeChunk.content,
            KnowledgeChunk.embedding.cosine_distance(query_vector).label("distance"),
        )

        if topics:
            q = q.filter(KnowledgeChunk.topic.in_(topics))

        results = q.order_by("distance").limit(top_k).all()

        return [
            {
                "topic": row.topic,
                "url": row.url,
                "content": row.content,
                "score": round(1 - float(row.distance), 4),
            }
            for row in results
        ]
    finally:
        db.close()