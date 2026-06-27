import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, LineChart, MessageSquare, Users, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function Navigation() {
  const { user, logout } = useAuth();

  if (!user) return null;

  const navItems = [
    { to: "/", icon: LayoutDashboard, label: "Dashboard" },
    { to: "/reports", icon: LineChart, label: "Reports" },
    { to: "/ai-assistant", icon: MessageSquare, label: "Ask AI" },
    { to: "/team", icon: Users, label: "Team" },
  ];

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="bg-card/80 backdrop-blur-xl border border-white/10 rounded-full p-2 flex items-center gap-2 shadow-2xl shadow-black">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `p-3 rounded-full transition-all duration-300 flex items-center justify-center ${
                  isActive 
                    ? 'bg-white text-black scale-105' 
                    : 'text-text-secondary hover:text-white hover:bg-white/10'
                }`
              }
              title={item.label}
            >
              {({ isActive }) => (
                <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              )}
            </NavLink>
          );
        })}
        
        <div className="w-px h-8 bg-white/10 mx-2" />
        
        <button
          onClick={logout}
          className="p-3 rounded-full transition-all duration-300 flex items-center justify-center text-red-400 hover:text-white hover:bg-red-500/20"
          title="Sign Out"
        >
          <LogOut size={20} />
        </button>
      </div>
    </nav>
  );
}
