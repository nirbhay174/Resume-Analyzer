import { motion } from 'framer-motion';
import { Settings2, Layers, Zap } from 'lucide-react';

interface ScoreOverviewProps {
  atsScore: number;
  totalSkills: number;
  sectionCompletenessScore: number;
  experienceStrengthScore: number;
}

function getScoreColor(score: number): string {
  if (score >= 75) return 'text-success';
  if (score >= 50) return 'text-info';
  if (score >= 30) return 'text-warning';
  return 'text-destructive';
}

function getScoreLabel(score: number): string {
  if (score >= 75) return 'EXCELLENT';
  if (score >= 50) return 'GOOD';
  if (score >= 30) return 'AVERAGE';
  return 'NEEDS WORK';
}

function getStrokeColor(score: number): string {
  if (score >= 75) return 'hsl(var(--success))';
  if (score >= 50) return 'hsl(var(--info))';
  if (score >= 30) return 'hsl(var(--warning))';
  return 'hsl(var(--destructive))';
}

const ScoreOverview = ({ atsScore, totalSkills, sectionCompletenessScore, experienceStrengthScore }: ScoreOverviewProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-card rounded-xl card-shadow p-8"
    >
      <h3 className="text-lg font-bold text-foreground mb-6">ATS Score</h3>
      <div className="flex flex-col items-center">
        {/* Score Circle */}
        <div className="relative w-44 h-44 shrink-0">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="52" fill="none" stroke="hsl(var(--border))" strokeWidth="10" />
            <motion.circle
              cx="60" cy="60" r="52" fill="none"
              stroke={getStrokeColor(atsScore)}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 52}`}
              initial={{ strokeDashoffset: 2 * Math.PI * 52 }}
              animate={{ strokeDashoffset: 2 * Math.PI * 52 * (1 - atsScore / 100) }}
              transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.span
              className={`text-5xl font-bold ${getScoreColor(atsScore)}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              {atsScore}
            </motion.span>
            <span className="text-xs text-muted-foreground font-semibold tracking-wider mt-1">{getScoreLabel(atsScore)}</span>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="flex gap-4 mt-6 w-full">
          <QuickStat icon={<Settings2 className="w-4 h-4 text-primary" />} value={totalSkills.toString()} label="SKILLS" />
          <QuickStat icon={<Layers className="w-4 h-4 text-primary" />} value={`${sectionCompletenessScore}%`} label="STRUCTURE" />
          <QuickStat icon={<Zap className="w-4 h-4 text-primary" />} value={`${experienceStrengthScore}%`} label="EXPERIENCE" />
        </div>
      </div>
    </motion.div>
  );
};

function QuickStat({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="flex-1 bg-accent/50 rounded-lg p-3 text-center">
      <div className="flex justify-center mb-1">{icon}</div>
      <p className="text-lg font-bold text-foreground">{value}</p>
      <p className="text-[10px] text-muted-foreground font-semibold tracking-wider">{label}</p>
    </div>
  );
}

export default ScoreOverview;
