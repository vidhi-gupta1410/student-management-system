// // pages/auth/LoginPage.js
// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { useAuth } from '../../context/AuthContext';
// import { GraduationCap, Eye, EyeOff, LogIn } from 'lucide-react';
// import toast from 'react-hot-toast';

// const LoginPage = () => {
//   const { login } = useAuth();
//   const navigate = useNavigate();

//   const [form, setForm] = useState({ email: '', password: '' });
//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);
//   const [showPw, setShowPw] = useState(false);

//   const validate = () => {
//     const errs = {};
//     if (!form.email) errs.email = 'Email is required';
//     else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email';
//     if (!form.password) errs.password = 'Password is required';
//     return errs;
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm((p) => ({ ...p, [name]: value }));
//     if (errors[name]) setErrors((p) => ({ ...p, [name]: '' }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const errs = validate();
//     if (Object.keys(errs).length) { setErrors(errs); return; }

//     setLoading(true);
//     try {
//       await login(form.email, form.password);
//       toast.success('Welcome back! 🎉');
//       navigate('/dashboard');
//     } catch (err) {
//       const msg = err.response?.data?.message || 'Login failed. Please try again.';
//       toast.error(msg);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-900 via-primary-950 to-slate-900 flex items-center justify-center p-4">
//       {/* Background decoration */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute top-1/4 -left-24 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
//         <div className="absolute bottom-1/4 -right-24 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
//       </div>

//       <div className="w-full max-w-md animate-slide-up relative">
//         {/* Card */}
//         <div className="bg-white/95 backdrop-blur rounded-3xl shadow-2xl p-8">
//           {/* Logo */}
//           <div className="text-center mb-8">
//             <div className="inline-flex bg-primary-600 p-3.5 rounded-2xl shadow-lg mb-4">
//               <GraduationCap className="text-white h-7 w-7" />
//             </div>
//             <h1 className="text-2xl font-bold text-slate-800 font-display">Welcome back</h1>
//             <p className="text-slate-500 text-sm mt-1">Sign in to EduTrack</p>
//           </div>

//           <form onSubmit={handleSubmit} className="space-y-5" noValidate>
//             {/* Email */}
//             <div>
//               <label className="label">Email address</label>
//               <input
//                 type="email" name="email" value={form.email}
//                 onChange={handleChange} placeholder="admin@school.com"
//                 className={`input-field ${errors.email ? 'border-red-400 focus:ring-red-400' : ''}`}
//                 autoComplete="email"
//               />
//               {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
//             </div>

//             {/* Password */}
//             <div>
//               <label className="label">Password</label>
//               <div className="relative">
//                 <input
//                   type={showPw ? 'text' : 'password'} name="password" value={form.password}
//                   onChange={handleChange} placeholder="••••••••"
//                   className={`input-field pr-10 ${errors.password ? 'border-red-400 focus:ring-red-400' : ''}`}
//                   autoComplete="current-password"
//                 />
//                 <button type="button" onClick={() => setShowPw(!showPw)}
//                   className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors">
//                   {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
//                 </button>
//               </div>
//               {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
//             </div>

//             {/* Submit */}
//             <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3 text-base">
//               <LogIn size={18} />
//               {loading ? 'Signing in...' : 'Sign in'}
//             </button>
//           </form>

//           {/* Register link */}
//           <p className="text-center text-sm text-slate-500 mt-6">
//             Don't have an account?{' '}
//             <Link to="/register" className="text-primary-600 font-semibold hover:underline">
//               Create one
//             </Link>
//           </p>

//           {/* Demo credentials hint */}
//           <div className="mt-4 p-3 bg-amber-50 border border-amber-100 rounded-xl">
//             <p className="text-xs text-amber-700 font-medium text-center">
//               📌 Demo: Register with role=admin to access all features
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LoginPage;


// pages/auth/LoginPage.js

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { GraduationCap, Eye, EyeOff, LogIn } from 'lucide-react';
import toast from 'react-hot-toast';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);

  // ✅ Validation
  const validate = () => {
    const errs = {};
    if (!form.email) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email';
    if (!form.password) errs.password = 'Password is required';
    return errs;
  };

  // ✅ Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    // remove error when typing
    setErrors((prev) => ({
      ...prev,
      [name]: '',
    }));
  };

  // ✅ Handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);

    try {
      await login(form.email, form.password);
      toast.success('Welcome back! 🎉');
      navigate('/dashboard');
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        'Login failed. Please try again.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      
      <div className="w-full max-w-md">
        
        <div className="bg-white rounded-2xl shadow-xl p-8">

          {/* Header */}
          <div className="text-center mb-6">
            <GraduationCap className="mx-auto text-purple-600" size={40} />
            <h1 className="text-2xl font-bold mt-2">Welcome Back</h1>
            <p className="text-gray-500 text-sm">Login to your account</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Email */}
            <div>
              <label className="block text-sm mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                autoFocus
                placeholder="Enter email"
                className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              {errors.email && (
                <p className="text-red-500 text-xs">{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm mb-1">Password</label>
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter password"
                  className="w-full border px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-2 text-gray-500"
                >
                  {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-500 text-xs">{errors.password}</p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-purple-600 text-white py-2 rounded-lg flex justify-center items-center gap-2 hover:bg-purple-700"
            >
              <LogIn size={18} />
              {loading ? 'Signing in...' : 'Login'}
            </button>
          </form>

          {/* Register */}
          <p className="text-center text-sm mt-4">
            Don’t have an account?{' '}
            <Link to="/register" className="text-purple-600 font-semibold">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
