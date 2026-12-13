"""API routes for exploring the five medical AI tools."""

from fastapi import APIRouter, HTTPException
from app.schemas.tool_schemas import ToolDetail, ToolSummary
from app.services.tools_catalog import TOOLS_CATALOG

router = APIRouter(prefix="/api", tags=["Tools"])


@router.get("/tools", response_model=list[ToolSummary])
def list_tools() -> list[dict]:
    """Return summary cards for all five medical AI tools."""
    return TOOLS_CATALOG


@router.get("/tools/{tool_id}", response_model=ToolDetail)
def get_tool_detail(tool_id: str) -> dict:
    """Return complete details for a specific medical AI tool."""
    for tool in TOOLS_CATALOG:
        if tool["id"] == tool_id:
            return tool
    raise HTTPException(status_code=404, detail=f"Tool '{tool_id}' was not found.")
