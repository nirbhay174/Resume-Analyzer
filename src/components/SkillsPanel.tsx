import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, ChevronDown } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface SkillsPanelProps {
  skillsByCategory: Record<string, string[]>;
  totalSkills: number;
  skillCoverageScore: number;
}

const CATEGORY_COLORS = [
  'hsl(260, 60%, 50%)',
  'hsl(var(--primary))',
  'hsl(var(--info))',
  'hsl(var(--success))',
  'hsl(38, 92%, 50%)',
  'hsl(var(--destructive))',
  'hsl(220, 9%, 46%)',
];

const DOT_COLORS = [
  'bg-purple-600',
  'bg-blue-600',
  'bg-cyan-500',
  'bg-green-500',
  'bg-orange-500',
  'bg-red-500',
  'bg-gray-500',
];

const SkillsPanel = ({ skillsByCategory, totalSkills, skillCoverageScore }: SkillsPanelProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const chartData = Object.entries(skillsByCategory).map(([category, skills]) => ({
    name: category.length > 15 ? category.substring(0, 12) + '...' : category,
    fullName: category,
    count: skills.length,
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-card rounded-xl card-shadow overflow-hidden"
    >
      <button onClick={() => setIsOpen(!isOpen)} className="w-full flex items-center justify-between p-5 text-left">
        <div>
          <h3 className="font-semibold text-foreground">Skills Intelligence</h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            {totalSkills} skills across {Object.keys(skillsByCategory).length}/{7} categories
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
            skillCoverageScore >= 60 ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'
          }`}>
            {skillCoverageScore}%
          </span>
          <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
            <ChevronDown className="w-5 h-5 text-muted-foreground" />
          </motion.div>
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 border-t border-border pt-4 space-y-5">
              {/* Bar Chart */}
              {chartData.length > 0 && (
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
                      <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }} angle={-35} textAnchor="end" height={60} />
                      <YAxis tickLine={false} axisLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }} allowDecimals={false} />
                      <Tooltip
                        contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px', fontSize: '12px' }}
                        formatter={(value: number) => [value, 'Skills']}
                        labelFormatter={(label: string, payload: any) => payload?.[0]?.payload?.fullName || label}
                      />
                      <Bar dataKey="count" radius={[4, 4, 0, 0]} barSize={28}>
                        {chartData.map((_entry, index) => (
                          <Cell key={index} fill={CATEGORY_COLORS[index % CATEGORY_COLORS.length]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}

              {/* Skills by Category */}
              <div className="space-y-4">
                {Object.entries(skillsByCategory).map(([category, skills], idx) => (
                  <div key={category}>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className={`w-2.5 h-2.5 rounded-full ${DOT_COLORS[idx % DOT_COLORS.length]}`} />
                      <p className="text-xs font-semibold text-muted-foreground tracking-wider">{category}</p>
                    </div>
                    <div className="flex flex-wrap gap-1.5 ml-4">
                      {skills.map((skill) => (
                        <span key={skill} className="text-xs bg-primary/10 text-primary px-2.5 py-1 rounded-md font-medium capitalize">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {Object.keys(skillsByCategory).length === 0 && (
                <p className="text-sm text-muted-foreground italic">No recognized skills detected.</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default SkillsPanel;
