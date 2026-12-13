"""FastAPI entrypoint for MedNexus AI."""

from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.models.database import init_db
from app.routes.demos import router as demos_router
from app.routes.tools import router as tools_router
from app.services.tools_catalog import TOOLS_CATALOG
from app.utils.config import settings


@asynccontextmanager
async def lifespan(_: FastAPI):
    init_db(TOOLS_CATALOG)
    yield


app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description="MedNexus AI – Connected Intelligence for Better Healthcare (Academic AI Explore Exhibition API)",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(tools_router)
app.include_router(demos_router)


@app.get("/api/health")
def health_check() -> dict[str, str]:
    """Simple service readiness check."""
    return {"status": "ok", "service": settings.APP_NAME, "env": settings.APP_ENV}
