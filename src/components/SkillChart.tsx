import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface SkillChartProps {
  atsScore: number;
  skillMatch: number;
  experienceScore: number;
  educationScore: number;
  communicationScore: number;
}

export default function SkillChart({
  atsScore,
  skillMatch,
  experienceScore,
  educationScore,
  communicationScore,
}: SkillChartProps) {
  // Format data for Recharts Bar Chart
  const data = [
    { name: 'ATS Optimize', value: atsScore },
    { name: 'Skill Match', value: skillMatch },
    { name: 'Experience', value: experienceScore * 10 },
    { name: 'Education', value: educationScore * 10 },
    { name: 'Communication', value: communicationScore * 10 },
  ];

  return (
    <div id="skills-chart-card" className="col-span-12 lg:col-span-6 bg-white rounded-3xl border border-zinc-200 p-6 shadow-sm flex flex-col justify-between h-full">
      <div>
        <h3 id="chart-title" className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
          Dimension Performance
        </h3>
        <p className="mt-1 text-xs text-zinc-400">
          Percentile scores across key structural hiring categories
        </p>
      </div>

      <div className="mt-6 h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f4f4f5" horizontal={false} />
            <XAxis 
              type="number" 
              domain={[0, 100]} 
              stroke="#a1a1aa" 
              fontSize={10} 
              tickFormatter={(val) => `${val}%`}
            />
            <YAxis 
              type="category" 
              dataKey="name" 
              stroke="#71717a" 
              fontSize={10} 
              width={90}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#ffffff',
                border: '1px solid #e4e4e7',
                borderRadius: '12px',
                fontSize: '11px',
              }}
              formatter={(value: any) => [`${value}%`, 'Value']}
            />
            <Bar 
              dataKey="value" 
              fill="#18181b" 
              radius={[0, 6, 6, 0]} 
              barSize={12}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

