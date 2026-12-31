const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export interface AuthApiResponse {
  success: boolean;
  message?: string;
  token?: string;
  user?: { id: string; name: string; email: string };
  error?: string;
}

export async function submitAuthRequest(
  endpoint: '/auth/login' | '/auth/register' | '/auth/forgot-password',
  payload: Record<string, unknown>,
  timeoutMs = 5000
): Promise<AuthApiResponse> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(`${API_URL}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      return {
        success: false,
        error: data.error || `HTTP ${res.status}`,
      };
    }

    return {
      success: true,
      message: data.message,
      token: data.token,
      user: data.user,
    };
  } catch (err) {
    const isTimeout = err instanceof Error && err.name === 'AbortError';
    return {
      success: false,
      error: isTimeout
        ? `Request timed out after ${timeoutMs}ms`
        : err instanceof Error
        ? err.message
        : 'Something went wrong. Please try again.',
    };
  } finally {
    clearTimeout(timer);
  }
}