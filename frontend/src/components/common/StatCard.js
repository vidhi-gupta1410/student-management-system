// components/common/StatCard.js
import React from 'react';

const StatCard = ({ title, value, icon: Icon, color = 'primary', trend }) => {
  const colorMap = {
    primary: { bg: 'bg-primary-50', icon: 'text-primary-600', ring: 'ring-primary-100' },
    green:   { bg: 'bg-emerald-50', icon: 'text-emerald-600', ring: 'ring-emerald-100' },
    amber:   { bg: 'bg-amber-50',   icon: 'text-amber-600',   ring: 'ring-amber-100' },
    rose:    { bg: 'bg-rose-50',    icon: 'text-rose-600',    ring: 'ring-rose-100' },
  };
  const c = colorMap[color] || colorMap.primary;

  return (
    <div className="card p-5 flex items-center gap-4 hover:shadow-md transition-shadow duration-200 animate-slide-up">
      <div className={`${c.bg} ${c.ring} ring-1 p-3 rounded-xl`}>
        <Icon className={`${c.icon} h-6 w-6`} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-slate-500 font-medium">{title}</p>
        <p className="text-2xl font-bold text-slate-800 font-display mt-0.5">{value ?? '—'}</p>
        {trend && <p className="text-xs text-emerald-600 font-medium mt-0.5">{trend}</p>}
      </div>
    </div>
  );
};

export default StatCard;
