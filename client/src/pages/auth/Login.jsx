import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../../context/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('http://localhost:3010/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (response.ok) {
        // Assume backend returns { token: '...', user: { name: '...', role: '...' } }
        toast.success(data.message || 'Login successful!');
        // Note: adjust 'data.token' and 'data.user' to match the actual API payload structure.
        // Assuming the controller UserController.js returns a 'token' and a 'user' object:
        login(data.user, data.token);
        navigate('/dashboard'); // redirects to admin dashboard
      } else {
        toast.error(data.message || 'Invalid credentials.');
      }
    } catch (err) {
      console.error(err);
      toast.error('Server error. Could not connect to the backend.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">HR ERP Login</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input 
              type="email" 
              required
              placeholder="admin@hrcorp.com"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-1 focus:ring-orange-200"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input 
              type="password" 
              required
              placeholder="••••••••"
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-1 focus:ring-orange-200"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-orange-500 text-white font-semibold py-2 rounded-lg hover:bg-orange-600 transition-colors disabled:bg-orange-300"
          >
            {loading ? 'Authenticating...' : 'Log In'}
          </button>
        </form>
        <div className="mt-4 text-center text-sm text-gray-600">
          Need a test account? <Link to="/register" className="text-orange-600 font-medium hover:underline">Register Dummy</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
