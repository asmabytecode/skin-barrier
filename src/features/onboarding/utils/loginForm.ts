export type LoginErrors = { email?: 'email_invalid'; password?: 'password_short' };

export const MIN_PASSWORD_LENGTH = 6;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLogin(email: string, password: string): LoginErrors {
  const errors: LoginErrors = {};
  if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'email_invalid';
  if (password.length < MIN_PASSWORD_LENGTH) errors.password = 'password_short';
  return errors;
}
