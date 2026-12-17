/**
 * Validates the contact form values.
 * Returns an object of { fieldName: errorMessage }. Empty object = valid.
 * Kept as a plain function (no React) so it is easy to read and test.
 */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact({ name, email, subject, message }) {
  const errors = {};

  if (!name.trim()) errors.name = 'Please enter your name.';
  else if (name.trim().length < 2) errors.name = 'Name must be at least 2 characters.';

  if (!email.trim()) errors.email = 'Please enter your email address.';
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'Please enter a valid email address.';

  if (!subject.trim()) errors.subject = 'Please enter a subject.';
  else if (subject.trim().length < 3) errors.subject = 'Subject must be at least 3 characters.';

  if (!message.trim()) errors.message = 'Please write a message.';
  else if (message.trim().length < 10) errors.message = 'Message must be at least 10 characters.';
  else if (message.length > 2000) errors.message = 'Message must be under 2000 characters.';

  return errors;
}
