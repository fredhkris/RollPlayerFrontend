import { request } from './client.js';

// Same limit as User.UsernameMaxLength in RollPlayREST
export const USERNAME_MAX_LENGTH = 50;

export function registerUser({ username, password }) {
  return request('/api/Auth/register', { method: 'POST', body: { username, password } });
}

// Resolves to { token, username }; a wrong username or password is a 401 ApiError
export function loginUser({ username, password }) {
  return request('/api/Auth/login', { method: 'POST', body: { username, password } });
}

// Tells the API to reject this token from now on (204); a token it can't read is a 401 ApiError
export function logoutUser(token) {
  return request('/api/Auth/logout', { method: 'POST', token });
}
