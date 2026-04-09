import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useAuth } from '../../context/AuthContext';
import { Mail, Lock, ArrowRight, ShieldCheck } from 'lucide-react';

const styles = `
  @keyframes slideUpFade {
    0% { opacity: 0; transform: translateY(12px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  .animate-slide-up {
    animation: slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    opacity: 0;
  }
  
  @keyframes pulseSoft {
    0%, 100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.05); opacity: 0.8; }
  }
  
  .bg-pattern {
    background-image: radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0);
    background-size: 24px 24px;
  }
`;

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
        toast.success(data.message || 'Login successful!');
        login(data.user, data.token);
        navigate('/dashboard');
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
    <>
      <style>{styles}</style>
      <div className="min-h-screen bg-white flex selection:bg-orange-100 selection:text-orange-900">
        
        {/* LEFT COLUMN: Form */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-16 lg:px-24 xl:px-32 relative z-10">
          
          {/* Logo / Brand Header */}
          <div className="absolute top-10 left-8 sm:left-16 lg:left-24 xl:left-32 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center flex-shrink-0 shadow-lg shadow-orange-500/30">
              <span className="text-white font-bold text-xl tracking-tight">S</span>
            </div>
            <span className="text-xl font-extrabold text-gray-900 tracking-tight">S-Vyasa</span>
          </div>

          <div className="w-full max-w-md mx-auto animate-slide-up" style={{ animationDelay: '0ms' }}>
            <div className="mb-10">
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight mb-3">Welcome back</h2>
              <p className="text-gray-500 font-medium">Please enter your credentials to access the ERP dashboard.</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-5">
                
                {/* Email Input */}
                <div className="relative group">
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Email Address</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Mail size={18} className="text-gray-400 group-focus-within:text-orange-500 transition-colors" />
                    </div>
                    <input 
                      type="email" 
                      required
                      placeholder="admin@s-vyasa.com"
                      className="w-full pl-11 pr-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 focus:bg-white transition-all duration-300 font-medium"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div className="relative group">
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest">Password</label>
                    <a href="#" className="text-xs font-bold text-orange-600 hover:text-orange-700 transition-colors">Forgot password?</a>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Lock size={18} className="text-gray-400 group-focus-within:text-orange-500 transition-colors" />
                    </div>
                    <input 
                      type="password" 
                      required
                      placeholder="••••••••"
                      className="w-full pl-11 pr-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 focus:bg-white transition-all duration-300 font-medium"
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full group relative flex justify-center items-center gap-2 bg-gray-900 text-white font-bold py-3.5 px-4 rounded-xl hover:bg-orange-600 transition-all duration-300 disabled:bg-gray-300 disabled:cursor-not-allowed overflow-hidden shadow-lg hover:shadow-orange-500/25"
              >
                {/* Hover shine effect */}
                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-[shimmer_1.5s_infinite]" />
                
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    Sign In to Workspace
                    <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-10 text-center">
              <p className="text-sm font-medium text-gray-500">
                Don't have an account?{' '}
                <Link to="/register" className="text-orange-600 font-bold hover:text-orange-700 hover:underline transition-colors">
                  Create an account
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Branding Splash */}
        <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-orange-500 via-orange-600 to-red-600 items-center justify-center p-12">
          
          {/* Decorative Background Elements */}
          <div className="absolute inset-0 bg-pattern opacity-20" />
          <div className="absolute top-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-white/5 blur-3xl mix-blend-overlay" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[30vw] h-[30vw] rounded-full bg-white/10 blur-3xl mix-blend-overlay" />
          
          <div className="relative z-10 w-full max-w-lg animate-slide-up" style={{ animationDelay: '200ms' }}>
             
             <div className="bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-2xl shadow-2xl relative">
                {/* Accent Icon */}
                <div className="absolute -top-6 -left-6 w-12 h-12 bg-white rounded-xl shadow-xl flex items-center justify-center text-orange-600 transform -rotate-6">
                   <ShieldCheck size={24} />
                </div>
                
                <h3 className="text-3xl font-black text-white leading-tight tracking-tight mb-4">
                  Enterprise HR Management, Refined.
                </h3>
                
                <p className="text-orange-50 text-lg font-medium leading-relaxed mb-8 opacity-90">
                  Manage recruitment, streamline onboarding, and track attendance seamlessly across all departments with S-Vyasa's modern ERP suite.
                </p>

                <div className="flex items-center gap-4 pt-6 border-t border-white/20">
                   <div className="flex -space-x-3">
                      <div className="w-10 h-10 rounded-full border-2 border-orange-500 bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600 shadow-sm z-30">SJ</div>
                      <div className="w-10 h-10 rounded-full border-2 border-orange-500 bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-600 shadow-sm z-20">MC</div>
                      <div className="w-10 h-10 rounded-full border-2 border-orange-500 bg-gray-300 flex items-center justify-center text-xs font-bold text-gray-600 shadow-sm z-10">ER</div>
                   </div>
                   <p className="text-sm font-bold text-white tracking-wide">
                     Joined by <span className="text-orange-200">2,500+</span> HR Professionals
                   </p>
                </div>
             </div>

          </div>
        </div>

      </div>
    </>
  );
};

export default Login;
