from fastapi import FastAPI
from app.settings import settings

app = FastAPI(title="AuthPilot", version="0.1.0")

@app.get("/health")
def health_check():
    return {"status": "ok", "environment": settings.environment}
