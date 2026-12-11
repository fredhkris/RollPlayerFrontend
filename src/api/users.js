import { request } from './client.js';

export function getUsers(token) {
  return request('/api/Users', { token });
}
