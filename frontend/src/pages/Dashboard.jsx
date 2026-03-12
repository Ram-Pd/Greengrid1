import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Activity, Truck, Trash2, Zap, AlertTriangle } from 'lucide-react';

// Fix leaflet icon issue natively in React
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    // Mock fetch stats
    setTimeout(() => {
      setStats({
        activeTrucks: 12,
        binsTotal: 450,
        hotspots: 3,
        efficiency: 92
      });
    }, 500);
  }, []);

  const mapCenter = [40.7128, -74.0060];

  return (
    <div className="flex flex-col gap-6 h-full">
      {/* Stats row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Active Trucks', value: stats?.activeTrucks || '-', icon: <Truck className="text-[#00B0FF]" /> },
          { label: 'Smart Bins', value: stats?.binsTotal || '-', icon: <Trash2 className="text-[#00E676]" /> },
          { label: 'Predicted Hotspots', value: stats?.hotspots || '-', icon: <Activity className="text-red-500" /> },
          { label: 'System Efficiency', value: `${stats?.efficiency || '-'}%`, icon: <Zap className="text-yellow-400" /> },
        ].map((stat, i) => (
          <div key={i} className="glass-card p-5 flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm font-medium">{stat.label}</p>
              <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
            </div>
            <div className="p-3 rounded-full bg-white/5">{stat.icon}</div>
          </div>
        ))}
      </div>

      {/* Map Section */}
      <div className="flex-1 glass-card overflow-hidden relative rounded-2xl flex flex-col">
          <div className="p-4 border-b border-white/10 flex justify-between items-center">
              <h2 className="text-lg font-bold">Live Waste Map & Route Optimization</h2>
             <div className="flex items-center gap-2">
                 <span className="w-2 h-2 rounded-full bg-[#00E676] animate-pulse"></span>
                 <span className="text-xs text-[#00E676] tracking-wider uppercase">Live Tracking Active</span>
             </div>
          </div>
          <div className="flex-1 w-full bg-[#0B0F1A] relative">
            {/* Overlay Gradient for neon feel */}
             <div className="absolute inset-0 z-[400] pointer-events-none shadow-[inset_0_0_80px_rgba(11,15,26,1)]"></div>
             
             <MapContainer center={mapCenter} zoom={13} style={{ height: '100%', width: '100%' }} zoomControl={false}>
                {/* Dark matter styled tiles */}
                <TileLayer
                  url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
                />
                
                {/* Mock Markers */}
                <Marker position={[40.7128, -74.0060]}>
                  <Popup className="custom-popup">
                    <div className="text-black font-bold flex items-center gap-2"><Trash2 size={14} className="text-red-500" /> Hub A (Critical)</div>
                    <div className="text-gray-600 text-xs">Fill Level: 95%</div>
                  </Popup>
                </Marker>

                <Marker position={[40.7200, -73.9900]}>
                  <Popup className="custom-popup">
                    <div className="text-black font-bold flex items-center gap-2"><Trash2 size={14} className="text-yellow-500" /> Hub B (Warning)</div>
                    <div className="text-gray-600 text-xs">Fill Level: 70%</div>
                  </Popup>
                </Marker>

                <Marker position={[40.7300, -74.0150]}>
                  <Popup className="custom-popup">
                    <div className="text-black font-bold flex items-center gap-2"><Trash2 size={14} className="text-[#00E676]" /> Hub C (Normal)</div>
                    <div className="text-gray-600 text-xs">Fill Level: 30%</div>
                  </Popup>
                </Marker>

                {/* Hotspot Alert */}
                <Marker position={[40.7150, -74.0200]}>
                  <Popup>
                    <div className="text-black font-bold flex items-center gap-2"><Activity size={14} className="text-red-600"/> Predicted Hotspot</div>
                    <div className="text-gray-600 text-xs">Overflow in 2 hours</div>
                  </Popup>
                </Marker>

                {/* Optimized Route Polyline */}
                <Polyline 
                  positions={[
                    [40.7128, -74.0060],
                    [40.7150, -74.0200],
                    [40.7300, -74.0150],
                    [40.7200, -73.9900]
                  ]} 
                  color="#00B0FF" 
                  weight={4}
                  opacity={0.8}
                  dashArray="10, 10"
                />
            </MapContainer>
          </div>
      </div>
    </div>
  );
}
