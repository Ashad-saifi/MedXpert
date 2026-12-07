/**
 * apiClient Utility
 * Standard wrapper for authenticated API requests attaching JWT tokens automatically.
 */
export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');

export function getApiUrl(url) {
  if (!API_BASE_URL || !url.startsWith('/api/')) return url;
  return `${API_BASE_URL}${url}`;
}

export function getWebSocketUrl() {
  if (API_BASE_URL) {
    const backendUrl = new URL(API_BASE_URL);
    backendUrl.protocol = backendUrl.protocol === 'https:' ? 'wss:' : 'ws:';
    return backendUrl.origin;
  }

  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  const wsHost = (window.location.port === '5173' || window.location.port === '3000')
    ? `${window.location.hostname}:5000`
    : `${window.location.hostname}:${window.location.port || '5000'}`;
  return `${protocol}//${wsHost}`;
}

export async function apiFetch(url, options = {}) {
  let token = null;
  try {
    const userStr = sessionStorage.getItem('medxpert_user');
    if (userStr) {
      const user = JSON.parse(userStr);
      token = user.token;
    }
  } catch (e) {
    console.error('Error reading session token:', e);
  }

  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(getApiUrl(url), {
    ...options,
    headers,
  });

  return response;
}
