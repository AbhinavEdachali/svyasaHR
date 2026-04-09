import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { User, Mail, Lock, Shield, ArrowRight, Building } from 'lucide-react';

const styles = `
  @keyframes slideUpFade {
    0% { opacity: 0; transform: translateY(12px); }
    100% { opacity: 1; transform: translateY(0); }
  }
  .animate-slide-up {
    animation: slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    opacity: 0;
  }
  
  .bg-pattern {
    background-image: radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0);
    background-size: 24px 24px;
  }
`;

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'hr_manager' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('http://localhost:3010/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (response.ok) {
        toast.success(data.message || 'Registration successful. You can now log in.');
        navigate('/login');
      } else {
        toast.error(data.message || 'Failed to register. Please try again.');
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
      <div className="min-h-screen bg-white flex selection:bg-orange-100 selection:text-orange-900 flex-row-reverse">
        
        {/* RIGHT COLUMN (now LEFT visually): Form */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-16 lg:px-24 xl:px-32 relative z-10 py-12 lg:py-0 overflow-y-auto">
          
          {/* Logo / Brand Header */}
          <div className="absolute top-10 right-8 sm:right-16 lg:right-24 xl:right-32 flex items-center justify-end gap-3 hidden md:flex">
            <span className="text-xl font-extrabold text-gray-900 tracking-tight">S-Vyasa</span>
            <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center flex-shrink-0 shadow-lg shadow-orange-500/30">
              <span className="text-white font-bold text-xl tracking-tight">S</span>
            </div>
          </div>

          <div className="w-full max-w-md mx-auto animate-slide-up" style={{ animationDelay: '0ms' }}>
            <div className="mb-10">
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight mb-3">Create an Account</h2>
              <p className="text-gray-500 font-medium">Join S-Vyasa to upgrade your organization's HR workflow.</p>
            </div>

            <form onSubmit={handleRegister} className="space-y-5">
              
              {/* Name Input */}
              <div className="relative group">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Full Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User size={18} className="text-gray-400 group-focus-within:text-orange-500 transition-colors" />
                  </div>
                  <input 
                    type="text" 
                    required
                    placeholder="John Doe"
                    className="w-full pl-11 pr-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 focus:bg-white transition-all duration-300 font-medium"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
              </div>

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
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Password</label>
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

              {/* Role Select */}
              <div className="relative group">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Role Designation</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10">
                    <Shield size={18} className="text-gray-400 group-focus-within:text-orange-500 transition-colors" />
                  </div>
                  <select 
                    className="w-full pl-11 pr-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 focus:bg-white transition-all duration-300 font-bold appearance-none cursor-pointer"
                    value={formData.role}
                    onChange={(e) => setFormData({...formData, role: e.target.value})}
                  >
                    <option value="admin">System Administrator</option>
                    <option value="hr_manager">HR Manager</option>
                    <option value="employee">Employee</option>
                  </select>
                  {/* Custom dropdown arrow */}
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                     <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                  </div>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full group relative flex justify-center items-center gap-2 bg-gray-900 text-white font-bold py-3.5 px-4 rounded-xl hover:bg-orange-600 transition-all duration-300 disabled:bg-gray-300 disabled:cursor-not-allowed overflow-hidden shadow-lg hover:shadow-orange-500/25 mt-4"
              >
                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-[shimmer_1.5s_infinite]" />
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    Complete Registration
                    <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-8 text-center border-t border-gray-100 pt-8">
              <p className="text-sm font-medium text-gray-500">
                Already have an account?{' '}
                <Link to="/login" className="text-orange-600 font-bold hover:text-orange-700 hover:underline transition-colors">
                  Log In
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* LEFT COLUMN (now RIGHT visually): Branding Splash */}
        <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gray-900 items-center justify-center p-12">
          
          {/* Decorative Elements */}
          <div className="absolute inset-0 bg-pattern opacity-10" />
          <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-orange-600/20 blur-[100px] mix-blend-screen" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-orange-500/10 blur-[80px] mix-blend-screen" />
          
          <div className="relative z-10 w-full max-w-lg animate-slide-up" style={{ animationDelay: '200ms' }}>
             
             <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-2xl relative">
                <div className="absolute -top-6 -right-6 w-12 h-12 bg-orange-500 rounded-xl shadow-lg flex items-center justify-center text-white transform rotate-6">
                   <Building size={24} />
                </div>
                
                <h3 className="text-3xl font-black text-white leading-tight tracking-tight mb-4">
                  Scale your team with confidence.
                </h3>
                
                <p className="text-gray-400 text-lg font-medium leading-relaxed mb-8">
                  Data-driven insights, automated compliance, and seamless onboarding to help you focus on what really matters: your people.
                </p>

                {/* Micro Testimonial */}
                <div className="p-4 bg-black/20 rounded-xl border border-white/5">
                   <p className="text-sm text-gray-300 italic mb-3">"S-Vyasa revolutionized how we handle our global attendance and payroll. The interface is stunning and the workflows are incredibly intuitive."</p>
                   <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-xs font-bold text-white tracking-widest">DR</div>
                      <div>
                         <p className="text-xs font-bold text-white">Director of HR</p>
                         <p className="text-[10px] text-gray-500 uppercase tracking-widest">Tech Innovations Inc.</p>
                      </div>
                   </div>
                </div>
             </div>

          </div>
        </div>

      </div>
    </>
  );
};

export default Register;
