import { validateLogin, validateRegister } from '../validators/validators.js';
import { loginUser, registerUser } from '../services/authService.js';

export const register = async (req, res, next) => {
  try {
    const error = validateRegister(req.body);
    if (error) return res.status(400).json({ success: false, message: 'Unable to register', error });
    const result = await registerUser(req.body);
    res.status(201).json({ success: true, message: 'Registration successful', data: result });
  } catch (error) { next(error); }
};

export const login = async (req, res, next) => {
  try {
    const error = validateLogin(req.body);
    if (error) return res.status(400).json({ success: false, message: 'Unable to login', error });
    const result = await loginUser(req.body);
    res.json({ success: true, message: 'Login successful', data: result });
  } catch (error) { next(error); }
};

export const getMe = (req, res) => {
  res.json({ success: true, message: 'Authenticated user', data: { id: req.user._id, name: req.user.name, email: req.user.email } });
};
