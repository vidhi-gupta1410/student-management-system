// components/layout/AppLayout.js
import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

const AppLayout = () => (
  <div className="flex min-h-screen bg-slate-50">
    <Sidebar />
    <main className="flex-1 overflow-auto">
      <div className="max-w-7xl mx-auto p-6 lg:p-8 pt-16 lg:pt-8 animate-fade-in">
        <Outlet />
      </div>
    </main>
  </div>
);

export default AppLayout;
