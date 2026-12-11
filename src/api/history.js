import { request } from './client.js';

export function saveGameResult(gameId, scores, token) {
  return request(`/api/DiceGame/${gameId}/result`, { method: 'POST', body: { scores }, token });
}

export async function getHistory(username, token) {
  return (await request(`/api/Users/${encodeURIComponent(username)}/history`, { token })) ?? [];
}
