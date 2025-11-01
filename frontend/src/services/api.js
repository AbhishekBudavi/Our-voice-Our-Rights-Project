import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

/**
 * Fetch all states
 */
export async function getStates() {
  const response = await api.get('/states');
  return response.data;
}

/**
 * Fetch all districts (optionally filtered by state)
 */
export async function getDistricts(state = null) {
  const params = state ? { state } : {};
  const response = await api.get('/districts', { params });
  return response.data;
}

/**
 * Fetch metrics for a specific district
 */
export async function getDistrictMetrics(districtId, from = null, to = null) {
  const params = {};
  if (from) params.from = from;
  if (to) params.to = to;

  const response = await api.get(`/metrics/districts/${districtId}/metrics`, { params });
  return response.data;
}

/**
 * Get latest update timestamp
 */
export async function getLatestUpdate() {
  const response = await api.get('/metrics/latest');
  return response.data;
}

/**
 * Lookup district from coordinates
 */
export async function lookupDistrict(lat, lon) {
  const response = await api.get('/lookup', { params: { lat, lon } });
  return response.data;
}

export default api;

