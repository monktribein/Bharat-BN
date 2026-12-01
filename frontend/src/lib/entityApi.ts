const API_BASE =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

export const ACCESS_TOKEN_KEY = 'bharatbn_access_token';

export function getStoredAccessToken(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return localStorage.getItem(ACCESS_TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setStoredAccessToken(token: string | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (token) {
      localStorage.setItem(ACCESS_TOKEN_KEY, token);
    } else {
      localStorage.removeItem(ACCESS_TOKEN_KEY);
    }
  } catch {}
}

async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(errBody?.message || `API error (${res.status})`);
  }
  return res.json() as Promise<T>;
}

export interface ApiAuthResponse {
  user: {
    id: string;
    email?: string;
    phone?: string;
    fullName: string;
    role: string;
  };
  accessToken: string;
}

export async function registerUser(payload: {
  fullName: string;
  email?: string;
  phone?: string;
  password: string;
  role?: 'user' | 'owner' | 'partner';
}): Promise<ApiAuthResponse> {
  return apiRequest<ApiAuthResponse>('/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function loginUser(payload: {
  identifier: string;
  password: string;
}): Promise<ApiAuthResponse> {
  return apiRequest<ApiAuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function sendOtp(identifier: string): Promise<{
  sent: boolean;
  channel: 'email' | 'sms';
  expiresInSeconds: number;
  devOtp?: string;
}> {
  return apiRequest('/auth/send-otp', {
    method: 'POST',
    body: JSON.stringify({ identifier }),
  });
}

export async function verifyOtp(
  identifier: string,
  otp: string,
): Promise<{ verified: boolean }> {
  return apiRequest('/auth/verify-otp', {
    method: 'POST',
    body: JSON.stringify({ identifier, otp }),
  });
}

export async function createEntity(
  token: string,
  payload: {
    type: 'business' | 'person' | 'association' | 'institution' | 'government';
    name: string;
    slug?: string;
    citySlug?: string;
    categorySlug?: string;
    profile?: Record<string, unknown>;
  },
): Promise<any> {
  return apiRequest('/entities', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export async function updateEntity(
  token: string,
  id: string,
  payload: Record<string, unknown>,
): Promise<any> {
  return apiRequest(`/entities/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
}

export async function fetchEntityBySlug(slug: string): Promise<any> {
  return apiRequest(`/entities/${encodeURIComponent(slug)}`);
}
