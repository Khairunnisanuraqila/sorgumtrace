export interface RegisterPayload {
  username: string;
  email: string;
  password: string;
}

/**
 * Simple validation for registration payload.
 * Throws an Error with a message if validation fails.
 */
export function validateRegisterPayload(payload: RegisterPayload) {
  const { username, email, password } = payload;
  if (!username || typeof username !== 'string' || username.trim().length === 0) {
    throw new Error('Username tidak boleh kosong');
  }
  if (!email || typeof email !== 'string' || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    throw new Error('Email tidak valid');
  }
  if (!password || typeof password !== 'string' || password.length < 6) {
    throw new Error('Password minimal 6 karakter');
  }
}
