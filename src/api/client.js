const baseUrl = import.meta.env.VITE_API_URL;

export async function request(path, { method = 'GET', body } = {}) {
  const headers = { Accept: 'application/json' };
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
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
    const detail = (await response.text()).trim();
    throw new Error(`Serveren svarede med fejl ${response.status}. ${detail}`.trim());
  }

  return response.json();
}
