import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, ArrowLeftRight, PlusCircle, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const navItems = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', end: true },
    { to: '/dashboard/transfer', icon: ArrowLeftRight, label: 'Transfer' },
    { to: '/dashboard/create-account', icon: PlusCircle, label: 'New Account' },
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-background-surface flex">

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 bottom-0 z-50 w-[260px] p-6 flex flex-col
        bg-background-void/90 backdrop-blur-[20px] border-r border-neon-primary/10
        transition-transform duration-300
        md:translate-x-0 md:static md:z-auto
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Logo */}
        <div className="flex items-center justify-between mb-12">
          <div className="font-display font-bold text-2xl flex items-center gap-1">
            <span className="text-neon-primary">{'>'}</span>
            <span className="text-white">XTech</span>
          </div>
          <button 
            className="md:hidden text-text-muted hover:text-white"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav Links */}
        <nav className="flex flex-col gap-2 flex-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) => `
                flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-body font-medium
                transition-all duration-200
                ${isActive 
                  ? 'bg-neon-primary/10 text-neon-primary border border-neon-primary/20 shadow-[0_0_20px_rgba(0,255,133,0.08)]' 
                  : 'text-text-muted hover:text-white hover:bg-white/5'
                }
              `}
            >
              <item.icon className="w-[18px] h-[18px]" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-body font-medium text-danger/70 hover:text-danger hover:bg-danger/5 transition-all duration-200 mt-4"
        >
          <LogOut className="w-[18px] h-[18px]" />
          Logout
        </button>
      </aside>

      {/* Main Area */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top Bar */}
        <header className="h-[72px] flex items-center justify-between px-6 md:px-10 border-b border-neon-primary/10 bg-background-void/50 backdrop-blur-[16px]">
          <div className="flex items-center gap-4">
            <button 
              className="md:hidden text-text-muted hover:text-white"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
            <div>
              <h2 className="text-white font-display font-bold text-lg">
                Welcome back{user?.name ? `, ${user.name}` : ''}
              </h2>
              <p className="text-text-muted text-xs font-body">Manage your finances</p>
            </div>
          </div>

          {/* User badge */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-neon-primary/15 border border-neon-primary/30 flex items-center justify-center text-neon-primary font-display font-bold text-sm">
              {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 md:p-10 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
