import { AlertCircle, Trash, Navigation, Clock } from 'lucide-react';

export default function Alerts() {
  const alerts = [
    { id: 1, type: 'critical', title: 'BIN-4123 Overflowing', location: 'Downtown Sector 4', description: 'Immediate collection requested. Bin capacity exceeded 105%.', time: '10 mins ago' },
    { id: 2, type: 'warning', title: 'Predicted Hotspot', location: 'Central Park East', description: 'AI predicts high overflow probability due to weekend event.', time: '1 hour ago' },
    { id: 3, type: 'info', title: 'Truck #12 Route Deviation', location: 'Highway 99', description: 'Driver deviated from optimal AI route. Performance impacted.', time: '2 hours ago' },
    { id: 4, type: 'critical', title: 'Sensor Offline', location: 'Industrial Zone', description: 'Smart Bin Sensor #901 dropped connection.', time: '3 hours ago' }
  ];

  return (
    <div className="flex flex-col gap-6 h-full p-2 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold neon-text-secondary tracking-wide">System Alerts & Active Incidents</h2>
          <div className="flex gap-2">
             <span className="px-3 py-1 bg-red-500/10 text-red-500 border border-red-500/30 rounded-full text-xs font-bold font-mono tracking-widest uppercase">2 Critical</span>
             <span className="px-3 py-1 bg-yellow-500/10 text-yellow-500 border border-yellow-500/30 rounded-full text-xs font-bold font-mono tracking-widest uppercase">1 Warning</span>
          </div>
      </div>
      
      <div className="flex flex-col gap-4">
        {alerts.map((alert) => (
          <div key={alert.id} className={`glass-card p-6 border-l-4 ${
             alert.type === 'critical' ? 'border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.15)]' : 
             alert.type === 'warning' ? 'border-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.15)]' : 
             'border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.15)]'
          } flex flex-col sm:flex-row items-start gap-6 transition-all duration-300 hover:scale-[1.01] hover:bg-white-[0.08]`}>
             
             <div className={`mt-1 p-3 rounded-full ${
                 alert.type === 'critical' ? 'bg-red-500/20' : 
                 alert.type === 'warning' ? 'bg-yellow-500/20' : 
                 'bg-blue-500/20'
             } relative`}>
                {alert.type === 'critical' && <span className="absolute inset-0 rounded-full border border-red-500/50 animate-ping"></span>}
                {alert.type === 'critical' ? <Trash className="text-red-500" size={28} /> : 
                 alert.type === 'warning' ? <AlertCircle className="text-yellow-500" size={28} /> : 
                 <Navigation className="text-blue-500" size={28} />}
             </div>

             <div className="flex-1">
                <div className="flex justify-between items-start">
                    <h3 className="font-bold text-xl text-white tracking-wide">{alert.title}</h3>
                    <span className="flex items-center gap-1 text-gray-500 text-xs font-mono bg-black/30 px-2 py-1 rounded">
                        <Clock size={12} /> {alert.time}
                    </span>
                </div>
                <p className="text-[#00B0FF] text-sm my-1 tracking-wide uppercase text-xs font-bold">{alert.location}</p>
                <p className="text-gray-400 text-sm leading-relaxed mt-2">{alert.description}</p>
                
                {alert.type === 'critical' && (
                  <div className="mt-4 flex gap-3">
                      <button className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white text-xs font-bold uppercase tracking-wider rounded transition-colors shadow-[0_0_10px_rgba(239,68,68,0.5)]">
                          Dispatch Truck
                      </button>
                      <button className="px-4 py-2 bg-transparent border border-gray-600 hover:border-gray-400 text-gray-300 text-xs font-bold uppercase tracking-wider rounded transition-colors">
                          Dismiss
                      </button>
                  </div>
                )}
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}
