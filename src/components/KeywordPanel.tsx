import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart3, ChevronDown } from 'lucide-react';
import type { KeywordMetrics } from '@/utils/keywordAnalyzer';

interface KeywordPanelProps {
  keywordMetrics: KeywordMetrics;
}

const KeywordPanel = ({ keywordMetrics }: KeywordPanelProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="bg-card rounded-xl card-shadow overflow-hidden"
    >
      <button onClick={() => setIsOpen(!isOpen)} className="w-full flex items-center justify-between p-5 text-left">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
            <BarChart3 className="w-5 h-5" />
          </div>
          <h3 className="font-semibold text-foreground">Keyword Intelligence</h3>
        </div>
        <div className="flex items-center gap-3">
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
              {/* Metric Cards */}
              <div className="grid grid-cols-2 gap-3">
                <MetricCard label="TOTAL WORDS" value={keywordMetrics.totalWordCount.toString()} />
                <MetricCard label="TECH DENSITY" value={`${keywordMetrics.technicalKeywordDensity}%`} />
                <MetricCard label="ACTION VERBS" value={keywordMetrics.actionVerbsFound.length.toString()} />
                <MetricCard label="BULLET POINTS" value={`${keywordMetrics.bulletPointUsage}%`} />
              </div>

              {/* Top Action Verbs */}
              {keywordMetrics.actionVerbsFound.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">TOP ACTION VERBS</p>
                  <div className="flex flex-wrap gap-2">
                    {keywordMetrics.actionVerbsFound.map((verb) => (
                      <span key={verb} className="text-xs bg-accent text-foreground px-3 py-1.5 rounded-full font-medium border border-border">
                        {verb}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Density Bars */}
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">DENSITY ANALYSIS</p>
                <div className="space-y-3">
                  <DensityBar label="Technical Keyword Density" value={keywordMetrics.technicalKeywordDensity} color="bg-primary" />
                  <DensityBar label="Action Verb Density" value={keywordMetrics.actionVerbFrequency} color="bg-success" />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-accent/50 rounded-lg p-3">
      <p className="text-[10px] text-muted-foreground font-semibold tracking-wider mb-1">{label}</p>
      <p className="text-xl font-bold text-foreground font-mono">{value}</p>
    </div>
  );
}

function DensityBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-sm text-foreground">{label}</span>
        <span className="text-sm font-semibold text-foreground">{value}%</span>
      </div>
      <div className="h-2 bg-accent rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${color}`}
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(value, 100)}%` }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
        />
      </div>
    </div>
  );
}

export default KeywordPanel;
