// pages/admin/DashboardPage.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { dashboardAPI } from '../../services/api';
import StatCard from '../../components/common/StatCard';
import Badge from '../../components/common/Badge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { Users, BookOpen, UserCheck, UserX, TrendingUp, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

const DashboardPage = () => {
  const { user, isAdmin } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await dashboardAPI.getStats();
        setStats(data.stats);
      } catch {
        toast.error('Failed to load dashboard stats');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <LoadingSpinner size="lg" text="Loading dashboard..." />
    </div>
  );

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            {greeting()}, {user?.name?.split(' ')[0]}! 👋
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Here's what's happening with your school today.
          </p>
        </div>
        {isAdmin && (
          <Link to="/students/new" className="btn-primary shrink-0">
            <span>+ Add Student</span>
          </Link>
        )}
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Students" value={stats?.totalStudents} icon={Users} color="primary" />
        <StatCard title="Active Students" value={stats?.activeStudents} icon={UserCheck} color="green" />
        <StatCard title="Inactive Students" value={stats?.inactiveStudents} icon={UserX} color="rose" />
        <StatCard title="Total Classes" value={stats?.totalClasses} icon={BookOpen} color="amber" />
      </div>

      {/* Bottom two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Recent Students */}
        <div className="lg:col-span-2 card">
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
            <h2 className="font-bold text-slate-800 flex items-center gap-2">
              <TrendingUp size={18} className="text-primary-500" /> Recently Added
            </h2>
            <Link to="/students" className="text-sm text-primary-600 font-semibold hover:underline flex items-center gap-1">
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <div className="divide-y divide-slate-50">
            {stats?.recentStudents?.length === 0 && (
              <p className="px-6 py-8 text-center text-slate-400 text-sm">No students added yet.</p>
            )}
            {stats?.recentStudents?.map((s) => (
              <div key={s._id} className="flex items-center gap-4 px-6 py-3.5 hover:bg-slate-50 transition-colors">
                {/* Avatar */}
                <div className="bg-primary-100 rounded-full h-9 w-9 flex items-center justify-center shrink-0">
                  <span className="text-primary-700 font-bold text-sm">
                    {s.firstName?.[0]}{s.lastName?.[0]}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-800 text-sm truncate">
                    {s.firstName} {s.lastName}
                  </p>
                  <p className="text-xs text-slate-400">{s.rollNumber} • {s.class?.name || 'No class'}</p>
                </div>
                <Badge label={s.status} type={s.status} />
              </div>
            ))}
          </div>
        </div>

        {/* Class Stats */}
        <div className="card">
          <div className="px-6 py-4 border-b border-slate-100">
            <h2 className="font-bold text-slate-800 flex items-center gap-2">
              <BookOpen size={18} className="text-amber-500" /> Students per Class
            </h2>
          </div>
          <div className="p-6 space-y-4">
            {stats?.classStats?.length === 0 && (
              <p className="text-center text-slate-400 text-sm py-4">No class data yet.</p>
            )}
            {stats?.classStats?.map((c) => (
              <div key={c._id}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-medium text-slate-700 truncate">{c.className}</span>
                  <span className="text-slate-500 shrink-0 ml-2">{c.count}</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary-500 to-indigo-500 rounded-full transition-all duration-700"
                    style={{ width: `${Math.min((c.count / (stats.totalStudents || 1)) * 100, 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Gender Breakdown */}
          <div className="px-6 pb-6">
            <h3 className="text-sm font-semibold text-slate-600 mb-3">Gender Breakdown</h3>
            <div className="flex gap-2 flex-wrap">
              {stats?.genderStats?.map((g) => (
                <div key={g._id} className="flex-1 bg-slate-50 rounded-xl p-3 text-center min-w-[60px]">
                  <p className="text-lg font-bold text-slate-800">{g.count}</p>
                  <p className="text-xs text-slate-500 capitalize mt-0.5">{g._id}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
