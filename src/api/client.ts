export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

type ApiPayload<T> = {
  success?: boolean;
  data?: T;
  error?: { message?: string };
};

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers);
  if (options.body != null && !headers.has('content-type')) headers.set('content-type', 'application/json');
  const response = await fetch(`/api${path}`, {
    ...options,
    credentials: 'same-origin',
    headers,
  });
  let payload: ApiPayload<T> | null = null;
  try {
    payload = (await response.json()) as ApiPayload<T>;
  } catch {
    payload = null;
  }
  if (!response.ok || !payload?.success) {
    throw new ApiError(payload?.error?.message ?? `请求失败（${response.status}）`, response.status);
  }
  return payload.data as T;
}