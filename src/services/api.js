// api.js
// Single place where the frontend talks to the Express backend.
// Every function here automatically attaches the current user's Firebase
// ID token, so your page components never have to deal with auth headers
// directly - just call apiCreateProject({ name: 'x' }) etc.

import { auth } from '../firebase/firebaseConfig';

const BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';

// Grabs a fresh ID token from the currently logged-in Firebase user.
// Firebase handles refreshing it automatically under the hood.
async function getAuthToken() {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('No user is logged in.');
  }
  return user.getIdToken();
}

// Generic request wrapper - handles headers, JSON, and error formatting
// so every individual API function below stays short.
async function apiRequest(path, { method = 'GET', body, requiresAuth = true } = {}) {
  const headers = { 'Content-Type': 'application/json' };

  if (requiresAuth) {
    const token = await getAuthToken();
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || `Request failed with status ${response.status}`);
  }

  return data;
}

// ---------- Auth ----------

// Call once right after login/register succeeds on the frontend
export function syncUserProfile() {
  return apiRequest('/auth/sync', { method: 'POST' });
}

export function getMyProfile() {
  return apiRequest('/auth/me');
}

// ---------- Projects ----------

export function createProject({ name, description }) {
  return apiRequest('/projects', { method: 'POST', body: { name, description } });
}

export function listMyProjects() {
  return apiRequest('/projects');
}

export function getProject(projectId) {
  return apiRequest(`/projects/${projectId}`);
}

export function updateProject(projectId, { name, description }) {
  return apiRequest(`/projects/${projectId}`, { method: 'PUT', body: { name, description } });
}

export function deleteProject(projectId) {
  return apiRequest(`/projects/${projectId}`, { method: 'DELETE' });
}

// ---------- Files ----------

export function createFile({ projectId, name, path, language }) {
  return apiRequest('/files', { method: 'POST', body: { projectId, name, path, language } });
}

export function listFilesByProject(projectId) {
  return apiRequest(`/files/project/${projectId}`);
}

export function getFile(fileId) {
  return apiRequest(`/files/${fileId}`);
}

// The core "Save-and-Sync" call - use this from your Monaco editor's save handler
export function saveFile(fileId, content) {
  return apiRequest(`/files/${fileId}`, { method: 'PUT', body: { content } });
}

export function deleteFile(fileId) {
  return apiRequest(`/files/${fileId}`, { method: 'DELETE' });
}

// ---------- Collaboration ----------

export function joinCollabSession(projectId) {
  return apiRequest(`/collab/${projectId}/join`, { method: 'POST' });
}

export function leaveCollabSession(projectId) {
  return apiRequest(`/collab/${projectId}/leave`, { method: 'POST' });
}

export function getCollabSession(projectId) {
  return apiRequest(`/collab/${projectId}`);
}
