import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface ScoreBreakdownChartProps {
  scoreBreakdown: Record<string, { weight: number; score: number; weighted: number }>;
}

const COLORS = [
  'hsl(220, 20%, 20%)',    // Structure - dark
  'hsl(var(--primary))',    // Skills - primary blue
  'hsl(var(--muted-foreground))', // Experience - gray
  'hsl(var(--success))',    // Education - green
  'hsl(38, 92%, 50%)',      // Keywords - orange
  'hsl(220, 9%, 60%)',      // Length - muted
  'hsl(220, 9%, 46%)',      // Projects - muted darker
];

const SHORT_LABELS: Record<string, string> = {
  'Structure Completeness': 'Structure',
  'Skills Intelligence': 'Skills',
  'Experience Quality': 'Experience',
  'Education Presence': 'Education',
  'Keyword Intelligence': 'Keywords',
  'Resume Length': 'Length',
  'Project Presence': 'Projects',
};

const ScoreBreakdownChart = ({ scoreBreakdown }: ScoreBreakdownChartProps) => {
  const data = Object.entries(scoreBreakdown).map(([key, { weight, weighted }]) => ({
    name: SHORT_LABELS[key] || key,
    value: weighted,
    max: weight,
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className="bg-card rounded-xl card-shadow p-8"
    >
      <h3 className="text-lg font-bold text-foreground mb-6">Score Breakdown</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 0, right: 20, bottom: 0, left: 0 }}>
            <XAxis type="number" domain={[0, 20]} tickLine={false} axisLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
            <YAxis type="category" dataKey="name" tickLine={false} axisLine={false} width={80} tick={{ fill: 'hsl(var(--foreground))', fontSize: 12 }} />
            <Tooltip
              cursor={{ fill: 'hsl(var(--accent))' }}
              contentStyle={{
                background: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
                fontSize: '12px',
              }}
              formatter={(value: number, _name: string, props: any) => [`${value}/${props.payload.max}`, 'Score']}
            />
            <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={20}>
              {data.map((_entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default ScoreBreakdownChart;
