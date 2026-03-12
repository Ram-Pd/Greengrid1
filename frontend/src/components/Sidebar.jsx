import { Link, useLocation } from 'react-router-dom';
import { Map, BarChart3, AlertTriangle, Users, Settings } from 'lucide-react';

export default function Sidebar() {
  const location = useLocation();

  const links = [
    { to: '/', icon: <Map size={20} />, label: 'City Map' },
    { to: '/analytics', icon: <BarChart3 size={20} />, label: 'Analytics' },
    { to: '/alerts', icon: <AlertTriangle size={20} />, label: 'Alerts' },
    { to: '/leaderboard', icon: <Users size={20} />, label: 'Citizens' },
  ];

  return (
    <aside className="w-64 glass-card m-4 flex flex-col items-center py-8 z-20">
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#00E676] to-[#00B0FF] flex items-center justify-center mb-10 shadow-[0_0_20px_rgba(0,230,118,0.5)]">
        <span className="text-2xl font-black text-background">GG</span>
      </div>

      <nav className="w-full px-4 flex flex-col gap-2 flex-1">
        {links.map((link) => {
          const isActive = location.pathname === link.to;
          return (
            <Link
              key={link.to}
              to={link.to}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                isActive 
                  ? 'bg-white/10 text-[#00E676] shadow-[inset_2px_0_0_0_#00E676]' 
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className={isActive ? 'neon-text-primary' : ''}>{link.icon}</span>
              <span className="font-medium">{link.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto px-4 w-full">
        <div className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white transition-colors cursor-pointer rounded-lg hover:bg-white/5">
          <Settings size={20} />
          <span className="font-medium">Settings</span>
        </div>
      </div>
    </aside>
  );
}
