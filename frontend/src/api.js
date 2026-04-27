export const API_BASE_URL = 'http://127.0.0.1:8000/api';

function getAuthHeaders() {
  const token = localStorage.getItem('walletwise_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
  };
}

export async function login(email, password) {
  const res = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  if (!res.ok) throw new Error('Invalid credentials');
  const data = await res.json();
  localStorage.setItem('walletwise_token', data.token);
  localStorage.setItem('walletwise_email', data.email);
  return data;
}

export async function register(email, password) {
  const res = await fetch(`${API_BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  if (!res.ok) throw new Error('Email may already exist');
  const data = await res.json();
  localStorage.setItem('walletwise_token', data.token);
  localStorage.setItem('walletwise_email', data.email);
  return data;
}

export async function searchStations(query) {
  if (!query) return [];
  const res = await fetch(`${API_BASE_URL}/stations/search?q=${encodeURIComponent(query)}`, {
    headers: getAuthHeaders()
  });
  if (!res.ok) throw new Error('Unauthorized');
  const data = await res.json();
  return data.matches;
}

export async function getRoutesPersonas(src, dst, transferPenalty = 35) {
  const res = await fetch(`${API_BASE_URL}/routes/personas`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ src, dst, transfer_penalty: transferPenalty })
  });
  if (!res.ok) throw new Error('Unauthorized');
  const data = await res.json();
  return data.routes;
}

export async function getRoutesDistinct(src, dst, transferPenalty = 35) {
  const res = await fetch(`${API_BASE_URL}/routes/distinct`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ src, dst, transfer_penalty: transferPenalty })
  });
  if (!res.ok) throw new Error('Unauthorized');
  const data = await res.json();
  return data.routes;
}

export async function submitFeedback(persona, feedback) {
  const res = await fetch(`${API_BASE_URL}/feedback`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ persona, feedback })
  });
  if (!res.ok) throw new Error('Unauthorized');
  return res.json();
}

export async function getExplanation(route, label) {
  const res = await fetch(`${API_BASE_URL}/explain`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ route, label })
  });
  if (!res.ok) throw new Error('Unauthorized');
  const data = await res.json();
  return data.explanation;
}

export async function updatePassword(newPassword) {
  const res = await fetch(`${API_BASE_URL}/auth/password`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify({ new_password: newPassword })
  });
  if (!res.ok) throw new Error('Failed to update password');
  return res.json();
}

export async function savePreferredRoute(persona, route) {
  const res = await fetch(`${API_BASE_URL}/history/save`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ persona, route })
  });
  if (!res.ok) throw new Error('Failed to save preferred route');
  return res.json();
}

export async function getUserRecommendation() {
  const res = await fetch(`${API_BASE_URL}/history/recommendation`, {
    headers: getAuthHeaders()
  });
  if (!res.ok) throw new Error('Failed to fetch recommendation');
  return res.json();
}
