import { Trophy, Medal, Star, TrendingUp } from 'lucide-react';

export default function Leaderboard() {
  const leaders = [
    { rank: 1, name: 'Alex Johnson', points: 15420, impact: '450 kg saved', trend: '+12%', avatar: 'AJ' },
    { rank: 2, name: 'Sarah Chen', points: 14200, impact: '410 kg saved', trend: '+8%', avatar: 'SC' },
    { rank: 3, name: 'Mike Ross', points: 12850, impact: '380 kg saved', trend: '+15%', avatar: 'MR' },
    { rank: 4, name: 'Emma Wilson', points: 11200, impact: '320 kg saved', trend: '+5%', avatar: 'EW' },
    { rank: 5, name: 'James Smith', points: 10500, impact: '290 kg saved', trend: '-2%', avatar: 'JS' },
  ];

  return (
    <div className="flex flex-col gap-6 h-full p-2 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-[#00E676] neon-text-primary tracking-wide flex items-center gap-3">
             <Trophy size={32} /> Citizen EcoPoints Leaderboard
          </h2>
          <div className="flex gap-2">
             <span className="px-3 py-1 bg-[#00E676]/10 text-[#00E676] border border-[#00E676]/30 rounded-full text-xs font-bold font-mono tracking-widest uppercase flex items-center gap-1">
                 <Star size={12}/> Season 4 Active
             </span>
          </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Top 3 Podium Cards */}
        {leaders.slice(0, 3).map((leader, index) => (
          <div key={leader.rank} className={`glass-card p-6 flex flex-col items-center justify-center relative overflow-hidden transition-transform duration-300 hover:-translate-y-2 ${
              index === 0 ? 'border-[#FFCA28] shadow-[0_0_20px_rgba(255,202,40,0.2)] scale-105 z-10' : 
              index === 1 ? 'border-gray-400 mt-4' : 
              'border-[#cd7f32] mt-4'
          }`}>
             {/* Background glow */}
             <div className={`absolute inset-0 opacity-20 bg-gradient-to-t ${
                index === 0 ? 'from-[#FFCA28]' : index === 1 ? 'from-gray-400' : 'from-[#cd7f32]'
             } to-transparent pointer-events-none`}></div>
             
             {index === 0 && <Medal size={40} className="text-[#FFCA28] absolute top-4 right-4 drop-shadow-[0_0_8px_rgba(255,202,40,0.8)]" />}
             
             <div className="w-20 h-20 rounded-full bg-white/10 border-2 border-white/20 flex items-center justify-center text-2xl font-black mb-4 z-10 shadow-lg">
                {leader.avatar}
             </div>
             
             <h3 className="text-xl font-bold text-white z-10">{leader.name}</h3>
             <p className="text-[#00E676] font-mono text-lg font-bold my-2 z-10">{leader.points.toLocaleString()} PTS</p>
             <p className="text-gray-400 text-sm z-10">{leader.impact}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {/* Remaining List */}
        {leaders.slice(3).map((leader) => (
          <div key={leader.rank} className="glass-card p-4 flex items-center gap-6 hover:bg-white-[0.05] transition-colors">
              <span className="text-2xl font-bold text-gray-500 w-8 text-center">#{leader.rank}</span>
              
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center font-bold">
                 {leader.avatar}
              </div>
              
              <div className="flex-1">
                 <h4 className="text-lg font-bold text-white">{leader.name}</h4>
                 <p className="text-gray-400 text-sm">{leader.impact}</p>
              </div>
              
              <div className="flex items-center gap-8">
                 <div className="text-right">
                    <p className="text-[#00E676] font-mono font-bold">{leader.points.toLocaleString()} PTS</p>
                    <p className={`text-xs flex items-center justify-end gap-1 ${leader.trend.startsWith('+') ? 'text-[#00B0FF]' : 'text-red-400'}`}>
                        {leader.trend.startsWith('+') && <TrendingUp size={12} />} {leader.trend} this week
                    </p>
                 </div>
              </div>
          </div>
        ))}
      </div>
    </div>
  );
}
