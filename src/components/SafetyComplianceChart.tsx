import React from 'react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip, 
  Legend 
} from 'recharts';

interface SafetyComplianceChartProps {
  totalGear: number;
  selectedGear: number;
  totalProcedures: number;
  selectedProcedures: number;
}

export function SafetyComplianceChart({ 
  totalGear, 
  selectedGear, 
  totalProcedures, 
  selectedProcedures 
}: SafetyComplianceChartProps) {
  
  const gearPercent = totalGear > 0 ? (selectedGear / totalGear) * 100 : 100;
  const procPercent = totalProcedures > 0 ? (selectedProcedures / totalProcedures) * 100 : 100;
  
  // Weighted Average: 60% PPE, 40% Procedures
  const overallCompliance = (gearPercent * 0.6) + (procPercent * 0.4);

  const data = [
    { name: 'Compliant', value: Math.round(overallCompliance) },
    { name: 'Pending', value: 100 - Math.round(overallCompliance) },
  ];

  const COLORS = ['#22c55e', '#27272a']; // green-500, zinc-800

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-4 mb-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-[10px] font-black uppercase text-zinc-500 tracking-widest">Compliance Analysis</h3>
          <p className="text-xl font-black text-white">{Math.round(overallCompliance)}% READY</p>
        </div>
        <div className="text-right">
          <p className="text-[9px] font-bold text-zinc-500 uppercase">
            PPE: {selectedGear}/{totalGear}
          </p>
          <p className="text-[9px] font-bold text-zinc-500 uppercase">
            PROC: {selectedProcedures}/{totalProcedures}
          </p>
        </div>
      </div>

      <div className="h-40 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="80%"
              startAngle={180}
              endAngle={0}
              innerRadius={60}
              outerRadius={80}
              paddingAngle={0}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '4px' }}
              itemStyle={{ color: '#fff', fontSize: '10px', fontWeight: 'bold' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      
      <div className="mt-[-20px] flex justify-center">
        <span className={Math.round(overallCompliance) === 100 ? "text-green-500 font-black text-[10px] uppercase animate-pulse" : "text-zinc-500 font-bold text-[10px] uppercase"}>
          {Math.round(overallCompliance) === 100 ? "Mission Ready" : "Safety Check in Progress"}
        </span>
      </div>
    </div>
  );
}
