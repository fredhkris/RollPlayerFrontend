import { request } from './client.js';

// Same limit as User.UsernameMaxLength in RollPlayREST
export const USERNAME_MAX_LENGTH = 50;

export function registerUser({ username, password }) {
  return request('/api/Auth/register', { method: 'POST', body: { username, password } });
}
