import client from '../api/client';

/**
 * POST /api/v1/auth/register
 * Body: { name, email, password, headline?, skills? }
 * Response: { success, message, data: { id, name, email, headline, skills } }
 */
export const register = async ({ name, email, password, headline, skills }) => {
  const payload = { name, email, password };
  if (headline) payload.headline = headline;
  if (skills) payload.skills = skills;
  const { data } = await client.post('/auth/register', payload);
  return data;
};

/**
 * POST /api/v1/auth/login
 * Body: { email, password }
 * Response: { success, message, data: { token, user: { id, name, email, headline, skills, role } } }
 */
export const login = async ({ email, password }) => {
  const { data } = await client.post('/auth/login', { email, password });
  return data;
};

/**
 * GET /api/v1/profile
 * Response: { success, message, user: { id, email, role } }
 */
export const getProfile = async () => {
  const { data } = await client.get('/profile');
  return data;
};
