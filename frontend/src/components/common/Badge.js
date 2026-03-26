// components/common/Badge.js
import React from 'react';

const statusStyles = {
  active:    'bg-emerald-100 text-emerald-700',
  inactive:  'bg-slate-100 text-slate-600',
  graduated: 'bg-blue-100 text-blue-700',
  suspended: 'bg-red-100 text-red-700',
  admin:     'bg-primary-100 text-primary-700',
  user:      'bg-slate-100 text-slate-600',
  male:      'bg-sky-100 text-sky-700',
  female:    'bg-pink-100 text-pink-700',
  other:     'bg-purple-100 text-purple-700',
};

const Badge = ({ label, type }) => {
  const style = statusStyles[type] || statusStyles[label?.toLowerCase()] || 'bg-slate-100 text-slate-600';
  return (
    <span className={`badge ${style} capitalize`}>
      {label}
    </span>
  );
};

export default Badge;
