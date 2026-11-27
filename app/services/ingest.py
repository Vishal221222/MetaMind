from pathlib import Path
from bs4 import BeautifulSoup
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_openai import OpenAIEmbeddings

from app.config import settings
from app.database import engine, SessionLocal, Base
from app.models.models import KnowledgeChunk
from app.routers.pages import TOPIC_TEMPLATES

TEMPLATES_DIR = Path("templates")


def extract_clean_text(html_path: Path) -> str:
    """Strips HTML tags, navbars, scripts, and styles to get pure readable text."""
    html = html_path.read_text(encoding="utf-8", errors="ignore")
    soup = BeautifulSoup(html, "html.parser")

    for tag in soup(["script", "style", "nav", "footer", "header"]):
        tag.decompose()

    text = soup.get_text(separator="\n")
    lines = [line.strip() for line in text.splitlines() if line.strip()]
    return "\n".join(lines)


def run_ingestion():
    Base.metadata.create_all(bind=engine)

    splitter = RecursiveCharacterTextSplitter(
        chunk_size=800,
        chunk_overlap=150,
    )
    embeddings_model = OpenAIEmbeddings(
        model="text-embedding-3-small",
        api_key=settings.OPENAI_API_KEY,
    )

    db = SessionLocal()
    try:
        db.query(KnowledgeChunk).delete()
        db.commit()

        total_chunks = 0

        for slug, filename in TOPIC_TEMPLATES.items():
            file_path = TEMPLATES_DIR / filename
            if not file_path.exists():
                print(f"[SKIP] {file_path} not found")
                continue

            clean_text = extract_clean_text(file_path)
            chunks = splitter.split_text(clean_text)

            if not chunks:
                print(f"[SKIP] {filename} had no extractable text")
                continue

            vectors = embeddings_model.embed_documents(chunks)

            for chunk_text, vector in zip(chunks, vectors):
                db.add(
                    KnowledgeChunk(
                        topic=slug,
                        url=f"/{slug}",
                        content=chunk_text,
                        embedding=vector,
                    )
                )

            db.commit()
            total_chunks += len(chunks)
            print(f"[OK] {slug}: saved {len(chunks)} chunks")

        print(f"\nIngestion complete! Total chunks stored in TiDB: {total_chunks}")
    finally:
        db.close()


if __name__ == "__main__":
    run_ingestion()