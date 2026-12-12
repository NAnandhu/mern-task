export const validateRegister = ({ name, email, password }) => {
  if (!name || name.trim().length < 2) return 'Name must be at least 2 characters';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || '')) return 'Enter a valid email address';
  if (!password || password.length < 6) return 'Password must be at least 6 characters';
  return null;
};

export const validateLogin = ({ email, password }) => {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || '')) return 'Enter a valid email address';
  if (!password) return 'Password is required';
  return null;
};

export const validateTask = ({ title, description }) => {
  if (!title || !title.trim()) return 'Task name is required';
  if (description === undefined || description === null || !String(description).trim()) return 'Task description is required';
  return null;
};
