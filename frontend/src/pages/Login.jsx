import { useState } from 'react';
import { Eye, EyeOff, Facebook } from 'lucide-react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { loginRequest } from '../services/authService';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const { user, authenticate } = useAuth();
  const navigate = useNavigate();
  if (user) return <Navigate to="/today" replace />;
  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      const { data } = await loginRequest(form);
      authenticate(data.data);
      toast.success('Login successful');
      navigate('/today');
    } catch (error) { toast.error(error.error || error.message || 'Unable to login'); }
    finally { setLoading(false); }
  };
  return (
    <div className="auth-page">
      <header className="auth-header"><Link className="brand" to="/login">Listify</Link><nav><a href="#about">About Us</a><a href="#contact">Contacts</a></nav></header>
      <div className="wave one" /><div className="wave two" />
      <main className="auth-card">
        <h2>Login</h2>
        <p>Welcome back! Log in using your account or email to continue.</p>
        <div className="social-row"><button aria-label="Facebook"><Facebook size={17} /></button><button aria-label="Google">G</button><button aria-label="Apple">●</button></div>
        <form onSubmit={submit}>
          <label>Email<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email address" required /></label>
          <label>Password<div className="password-field"><input type={show ? 'text' : 'password'} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Password" required /><button type="button" onClick={() => setShow(!show)}>{show ? <EyeOff size={16} /> : <Eye size={16} />}</button></div></label>
          <button className="primary-button" disabled={loading}>{loading ? 'Logging in...' : 'Login'}</button>
        </form>
        <div className="auth-switch">Don't have an account? <Link to="/register">Register</Link></div>
      </main>
    </div>
  );
}
