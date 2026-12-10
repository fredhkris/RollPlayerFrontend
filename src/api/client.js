const baseUrl = import.meta.env.VITE_API_URL;

// An error response from the API; detail is the server's own message, if it sent one
export class ApiError extends Error {
  constructor(status, detail) {
    super(`Serveren svarede med fejl ${status}. ${detail}`.trim());
    this.name = 'ApiError';
    this.status = status;
    this.detail = detail;
  }
}

export async function request(path, { method = 'GET', body, token } = {}) {
  const headers = { Accept: 'application/json' };
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(`${baseUrl}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new Error('Kan ikke forbinde til serveren.');
  }

  if (!response.ok) {
    throw new ApiError(response.status, await readErrorDetail(response));
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

// The API sends a plain message as a JSON string ("..."), so unwrap it before showing it
async function readErrorDetail(response) {
  const text = (await response.text()).trim();
  try {
    const parsed = JSON.parse(text);
    return typeof parsed === 'string' ? parsed : text;
  } catch {
    return text;
  }
}
