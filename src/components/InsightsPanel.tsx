import { useState } from 'react';
import { CheckCircle2, AlertTriangle, XCircle, ChevronDown, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Insight } from '@/utils/insightEngine';

interface InsightsPanelProps {
  insights: Insight[];
}

const iconMap = {
  success: <CheckCircle2 className="w-4 h-4 text-success shrink-0" />,
  warning: <AlertTriangle className="w-4 h-4 text-warning shrink-0" />,
  error: <XCircle className="w-4 h-4 text-destructive shrink-0" />,
};

const bgMap = {
  success: 'bg-success/10',
  warning: 'bg-warning/10',
  error: 'bg-destructive/10',
};

const InsightsPanel = ({ insights }: InsightsPanelProps) => {
  const [isOpen, setIsOpen] = useState(true);
  const categories = [...new Set(insights.map((i) => i.category))];
  const warningCount = insights.filter((i) => i.type === 'warning' || i.type === 'error').length;
  const passedCount = insights.filter((i) => i.type === 'success').length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="bg-card rounded-xl card-shadow overflow-hidden"
    >
      <button onClick={() => setIsOpen(!isOpen)} className="w-full flex items-center justify-between p-6 text-left">
        <div>
          <h3 className="font-semibold text-foreground text-lg">Professional Insights</h3>
          <p className="text-xs text-muted-foreground mt-0.5">{insights.length} recommendations generated</p>
        </div>
        <div className="flex items-center gap-2">
          {warningCount > 0 && (
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-warning/10 text-warning border border-warning/30">
              {warningCount} warnings
            </span>
          )}
          {passedCount > 0 && (
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-success/10 text-success border border-success/30">
              {passedCount} passed
            </span>
          )}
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
            <div className="px-6 pb-6 border-t border-border pt-4 space-y-5">
              {categories.map((cat) => (
                <div key={cat}>
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">{cat} INSIGHTS</h4>
                  <div className="space-y-2">
                    {insights.filter((i) => i.category === cat).map((insight, idx) => (
                      <div key={idx} className={`flex items-start gap-3 px-4 py-3 rounded-lg ${bgMap[insight.type]}`}>
                        {iconMap[insight.type]}
                        <p className="text-sm text-foreground">{insight.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default InsightsPanel;
