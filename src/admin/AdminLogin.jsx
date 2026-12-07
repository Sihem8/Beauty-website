
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { supabase } from '../lib/supabase';
import './AdminLogin.css';

function AdminLogin() {
  const navigate = useNavigate();

  useEffect(() => {
    const redirectIfAdmin = async () => {
      if (!supabase) return;

      const { data } = await supabase.auth.getUser();
      if (data.user?.id === '135d57dd-b1ed-4a90-aa20-de867b0ed685') {
        navigate('/admin/dashboard', { replace: true });
      }
    };

    redirectIfAdmin();
  }, [navigate]);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!supabase) {
      setError('Admin sign-in is unavailable. Configure the Supabase environment variables and reload.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const { data, error: loginError } =
        await supabase.auth.signInWithPassword({
          email,
          password,
        });

      if (loginError) throw loginError;

      if (
        data.user.id !== '135d57dd-b1ed-4a90-aa20-de867b0ed685'
      ) {
        await supabase.auth.signOut();
        throw new Error('You are not authorized to access this dashboard.');
      }

      navigate('/admin/dashboard');

    } catch (err) {
      setError(err.message || 'Unable to sign in.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">

        <a href="/" className="admin-logo">
          AURELLE
          <span>BEAUTY & WELLNESS</span>
        </a>

        <div className="admin-login-heading">
          <div className="admin-lock-icon">
            <Lock size={23} />
          </div>

          <span>WELCOME BACK</span>
          <h1>Admin <em>Portal</em></h1>
          <p>Sign in to manage your salon appointments.</p>
        </div>

        <form onSubmit={handleLogin}>

          <label>Email address</label>
          <div className="admin-input">
            <Mail size={18} />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <label>Password</label>
          <div className="admin-input">
            <Lock size={18} />
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="button"
              className="admin-password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {error && (
            <p className="admin-login-error">{error}</p>
          )}

          <button
            type="submit"
            className="admin-login-button"
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign In'}
            {!loading && <ArrowRight size={18} />}
          </button>

        </form>

        <a href="/" className="admin-back-link">
          Back to website
        </a>

      </div>
    </div>
  );
}

export default AdminLogin;
