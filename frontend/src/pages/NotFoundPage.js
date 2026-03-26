// pages/NotFoundPage.js
import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Home } from 'lucide-react';

const NotFoundPage = () => (
  <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
    <div className="text-center space-y-5 animate-slide-up">
      <div className="text-8xl font-black text-primary-100 font-display select-none">404</div>
      <div className="bg-primary-600 p-4 rounded-2xl inline-flex shadow-lg">
        <GraduationCap className="text-white h-8 w-8" />
      </div>
      <h1 className="text-2xl font-bold text-slate-800">Page not found</h1>
      <p className="text-slate-500 max-w-xs mx-auto">The page you're looking for doesn't exist or has been moved.</p>
      <Link to="/dashboard" className="btn-primary inline-flex">
        <Home size={16} /> Go to Dashboard
      </Link>
    </div>
  </div>
);

export default NotFoundPage;
