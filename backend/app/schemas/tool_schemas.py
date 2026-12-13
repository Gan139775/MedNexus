"""Pydantic schemas for MedNexus AI endpoints."""

from typing import Any, Optional
from pydantic import BaseModel, Field


class ToolSummary(BaseModel):
    id: str
    name: str
    category: str
    website: str
    purpose: str
    short_description: str
    functional_areas: list[str]
    demo_title: str
    primary_icon: str
    supporting_icons: list[str]
    accent_color: str


class ToolDetail(ToolSummary):
    overview: str
    how_it_works: list[str]
    healthcare_applications: list[str]
    benefits: list[str]
    limitations: list[str]
    verified_capabilities: list[str]
    mednexus_demo_features: list[str]


class MedicineInfoRequest(BaseModel):
    medicine_query: str = Field("", max_length=120)
    prescription_text: str = Field("", max_length=2000)


class ClinicalSupportRequest(BaseModel):
    patient_age_years: int = Field(..., ge=1, le=120)
    weight_kg: float = Field(..., gt=2, le=300)
    serum_creatinine_mg_dl: float = Field(1.0, gt=0.1, le=20.0)
    sex: str = Field("female", pattern="^(male|female)$")
    symptoms: list[str] = Field(default_factory=list)
    current_medications: list[str] = Field(default_factory=list)
    proposed_medicine: str = Field("Amoxicillin Reference", max_length=120)
    clinical_notes: str = Field("", max_length=1000)


class HealthAssistantRequest(BaseModel):
    medicine_query: str = Field("", max_length=120)
    prescription_text: str = Field("", max_length=2000)
    symptoms: list[str] = Field(default_factory=list)
    sample_lab_id: str = Field("", max_length=64)
    image_filename: str = Field("", max_length=200)


class DemoResponse(BaseModel):
    tool_id: str
    is_educational_simulation: bool = True
    data_classification: str
    disclaimer: str
    result: dict[str, Any]
    warnings: list[str] = Field(default_factory=list)
