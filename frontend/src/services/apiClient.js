/**
 * API client for MedNexus AI FastAPI backend with automatic offline fallback
 * so all interactive demos remain usable without a running backend.
 */
import {
  offlineClinicalSupport,
  offlineHealthAssistant,
  offlineMedicalImageAnalysis,
  offlineMedicineInfo,
  offlineReportAnalysis,
} from '../utils/offlineDemoEngine';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

async function tryFetchJson(path, options) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3500);
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      ...options,
      signal: controller.signal,
    });
    if (!res.ok) {
      const errBody = await res.json().catch(() => ({}));
      const error = new Error(errBody.detail || `API error ${res.status}`);
      error.isHttpError = true;
      throw error;
    }
    const data = await res.json();
    return { data, source: 'fastapi' };
  } finally {
    clearTimeout(timeout);
  }
}

export async function checkBackendStatus() {
  try {
    const { data } = await tryFetchJson('/api/health');
    return data?.status === 'ok';
  } catch {
    return false;
  }
}

export async function runMedicineInfoDemo(payload) {
  try {
    return await tryFetchJson('/api/medicine-information', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch (err) {
    if (err.isHttpError) throw err;
    return {
      data: offlineMedicineInfo(payload.medicine_query, payload.prescription_text),
      source: 'offline-simulation',
    };
  }
}

export async function runClinicalSupportDemo(payload) {
  try {
    return await tryFetchJson('/api/clinical-support', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch (err) {
    if (err.isHttpError) throw err;
    return {
      data: offlineClinicalSupport(payload),
      source: 'offline-simulation',
    };
  }
}

export async function runMedicalImageDemo({ file, fileMeta, sampleId }) {
  try {
    const formData = new FormData();
    if (file) formData.append('file', file);
    if (sampleId) formData.append('sample_id', sampleId);

    return await tryFetchJson('/api/medical-image-analysis', {
      method: 'POST',
      body: formData,
    });
  } catch (err) {
    if (err.isHttpError) throw err;
    return {
      data: offlineMedicalImageAnalysis({ fileMeta, sampleId }),
      source: 'offline-simulation',
    };
  }
}

export async function runReportAnalysisDemo({ file, fileMeta, sampleId }) {
  try {
    const formData = new FormData();
    if (file) formData.append('file', file);
    if (sampleId) formData.append('sample_id', sampleId);

    return await tryFetchJson('/api/report-analysis', {
      method: 'POST',
      body: formData,
    });
  } catch (err) {
    if (err.isHttpError) throw err;
    return {
      data: offlineReportAnalysis({ fileMeta, sampleId }),
      source: 'offline-simulation',
    };
  }
}

export async function runHealthAssistantDemo(payload) {
  try {
    return await tryFetchJson('/api/health-assistant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch (err) {
    if (err.isHttpError) throw err;
    return {
      data: offlineHealthAssistant(payload),
      source: 'offline-simulation',
    };
  }
}
