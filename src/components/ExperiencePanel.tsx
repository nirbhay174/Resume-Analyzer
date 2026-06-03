import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, ChevronDown, CheckCircle2, XCircle } from 'lucide-react';

interface ExperiencePanelProps {
  experienceStrengthScore: number;
  experienceIndicators: Record<string, boolean>;
}

const IMPROVEMENT_TIPS: Record<string, string> = {
  'Quantified Metrics': 'Include numbers, percentages, dollar amounts to quantify impact.',
  'Action Verbs': 'Start bullet points with strong action verbs like "developed", "led", "optimized".',
  'Project References': 'Reference specific projects you contributed to or led.',
  'Role Descriptions': 'Clearly state your job title and role for each position.',
  'Timeline Present': 'Ensure dates are present for each role to show career progression.',
  'Company References': 'Include company/organization names for each position.',
};

function getScoreColor(score: number): string {
  if (score >= 75) return 'text-success';
  if (score >= 50) return 'text-warning';
  return 'text-destructive';
}

function getBarColor(score: number): string {
  if (score >= 75) return 'bg-success';
  if (score >= 50) return 'bg-warning';
  return 'bg-destructive';
}

const ExperiencePanel = ({ experienceStrengthScore, experienceIndicators }: ExperiencePanelProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const missingIndicators = Object.entries(experienceIndicators).filter(([, present]) => !present);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="bg-card rounded-xl card-shadow overflow-hidden"
    >
      <button onClick={() => setIsOpen(!isOpen)} className="w-full flex items-center justify-between p-5 text-left">
        <div>
          <h3 className="font-semibold text-foreground">Experience Quality</h3>
          <p className="text-xs text-muted-foreground mt-0.5">⚡ Strength Score</p>
        </div>
        <div className="flex items-center gap-3">
          <span className={`text-xl font-bold ${getScoreColor(experienceStrengthScore)}`}>
            {experienceStrengthScore}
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
              {/* Strength Bar */}
              <div className="h-2.5 bg-accent rounded-full overflow-hidden">
                <motion.div
                  className={`h-full rounded-full ${getBarColor(experienceStrengthScore)}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${experienceStrengthScore}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                />
              </div>

              {/* Indicators */}
              <div className="space-y-2">
                {Object.entries(experienceIndicators).map(([indicator, present]) => (
                  <div key={indicator} className="flex items-center justify-between py-1.5">
                    <div className="flex items-center gap-2">
                      {present
                        ? <CheckCircle2 className="w-4 h-4 text-success" />
                        : <XCircle className="w-4 h-4 text-destructive" />
                      }
                      <span className="text-sm text-foreground">{indicator}</span>
                    </div>
                    {present && (
                      <span className="text-xs bg-accent text-foreground px-2 py-0.5 rounded font-mono">
                        detected
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {/* Improvement Tips */}
              {missingIndicators.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">IMPROVEMENT TIPS</p>
                  <div className="space-y-2">
                    {missingIndicators.map(([indicator]) => (
                      <div key={indicator} className="bg-accent/50 rounded-lg px-4 py-3">
                        <p className="text-sm font-semibold text-foreground">{indicator}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{IMPROVEMENT_TIPS[indicator]}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ExperiencePanel;
