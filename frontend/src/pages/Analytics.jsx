import { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

export default function Analytics() {
  const [data, setData] = useState([]);
  const [pieData, setPieData] = useState([]);

  useEffect(() => {
    // Generate realistic looking mock data
    const mockData = Array.from({ length: 7 }).map((_, i) => ({
      name: `Day ${i + 1}`,
      landfill: Math.floor(Math.random() * 2000) + 1000,
      recycled: Math.floor(Math.random() * 3000) + 2000,
      composted: Math.floor(Math.random() * 1500) + 500,
    }));
    setData(mockData);

    setPieData([
      { name: 'Plastic', value: 400 },
      { name: 'Organic', value: 300 },
      { name: 'Paper', value: 300 },
      { name: 'Metal', value: 200 },
      { name: 'Glass', value: 100 },
    ]);
  }, []);

  const COLORS = ['#00B0FF', '#00E676', '#FFCA28', '#FF5252', '#E040FB'];

  return (
    <div className="flex flex-col gap-6 h-full p-2">
      <h2 className="text-2xl font-bold neon-text-secondary mb-4">Data Analytics & Reports</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 min-h-[400px]">
        {/* Area Chart Card */}
        <div className="glass-card p-6 flex flex-col h-full rounded-2xl">
          <h3 className="text-lg font-semibold text-gray-300 mb-4 flex items-center gap-2">
            Weekly Waste Distribution
            <span className="w-2 h-2 rounded-full bg-[#00E676] animate-pulse"></span>
          </h3>
          <div className="w-full flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRecycled" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00E676" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#00E676" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorLandfill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF5252" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#FF5252" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff1a" vertical={false} />
                <XAxis dataKey="name" stroke="#ffffff50" tick={{ fill: '#ffffff80', fontSize: 12 }} />
                <YAxis stroke="#ffffff50" tick={{ fill: '#ffffff80', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#161B28', borderColor: '#ffffff20', borderRadius: '12px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="recycled" stroke="#00E676" strokeWidth={2} fillOpacity={1} fill="url(#colorRecycled)" name="Recycled (kg)" />
                <Area type="monotone" dataKey="landfill" stroke="#FF5252" strokeWidth={2} fillOpacity={1} fill="url(#colorLandfill)" name="Landfill (kg)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart Card */}
        <div className="glass-card p-6 flex flex-col h-full rounded-2xl">
          <h3 className="text-lg font-semibold text-gray-300 mb-4">Material Breakdown</h3>
          <div className="w-full flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={110}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="rgba(255,255,255,0.05)"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#161B28', borderColor: '#ffffff20', borderRadius: '12px', padding: '10px' }}
                  itemStyle={{ color: '#fff', fontWeight: 'bold' }}
                />
                <Legend 
                  verticalAlign="bottom" 
                  height={36} 
                  iconType="circle"
                  formatter={(value) => <span style={{ color: '#ffffff90' }}>{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
