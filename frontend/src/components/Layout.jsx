import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function Layout() {
  return (
    <div className="flex h-screen bg-background text-white overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-y-auto">
        <header className="h-16 border-b border-white/10 glass-card mx-4 mt-4 mb-2 flex items-center justify-between px-6 z-10">
          <h1 className="text-xl font-bold tracking-wider neon-text-primary">GREEN<span className="text-white">GRID</span></h1>
          <div className="flex items-center gap-4">
            <div className="uppercase text-xs font-semibold tracking-widest text-[#00E676] bg-[#00E676]/10 px-3 py-1 rounded-full border border-[#00E676]/30">
              System Online
            </div>
          </div>
        </header>
        <main className="flex-1 p-4 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
