import logging
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from app.settings import settings
from app.database import engine, Base
from app.routes import router as core_router
from app.runs_routes import runs_router

# Initialize tables
Base.metadata.create_all(bind=engine)

logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(levelname)s - %(name)s - %(message)s")
logger = logging.getLogger("authpilot")

app = FastAPI(
    title=settings.app_name,
    version="1.0.0",
    description="India-First Prior-Authorization Copilot for Cashless Healthcare Insurance"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins + ["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.middleware("http")
async def add_request_id(request: Request, call_next):
    request_id = request.headers.get("X-Request-ID", "req-" + request.url.path.replace("/", "-"))
    response = await call_next(request)
    response.headers["X-Request-ID"] = request_id
    return response

@app.get("/health")
def health_check():
    return {"status": "ok", "environment": settings.environment}

app.include_router(core_router)
app.include_router(runs_router)
