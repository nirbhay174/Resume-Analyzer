import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileSearch, Layers, RefreshCw } from 'lucide-react';
import UploadCard from '@/components/UploadCard';
import ScoreOverview from '@/components/ScoreOverview';
import ScoreBreakdownChart from '@/components/ScoreBreakdownChart';
import AnalysisPanel from '@/components/AnalysisPanel';
import SkillsPanel from '@/components/SkillsPanel';
import KeywordPanel from '@/components/KeywordPanel';
import ExperiencePanel from '@/components/ExperiencePanel';
import InsightsPanel from '@/components/InsightsPanel';
import { analyzeResume, type AnalysisResult } from '@/utils/analyzeResume';

const Index = () => {
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = async (file: File) => {
    setIsProcessing(true);
    setError(null);
    setResult(null);
    try {
      const analysis = await analyzeResume(file);
      setResult(analysis);
    } catch (err: any) {
      setError(err.message || 'Failed to analyze resume.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleNewAnalysis = () => {
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg score-gradient flex items-center justify-center score-shadow">
              <FileSearch className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground tracking-tight">Resume Analyzer AI</h1>
              <p className="text-xs text-muted-foreground">Intelligent Resume Evaluation Platform</p>
            </div>
          </div>
          {result && (
            <button
              onClick={handleNewAnalysis}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              New Analysis
            </button>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10 space-y-8">
        {/* Upload Section */}
        {!result && (
          <>
            <section className="text-center space-y-2 mb-2">
              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-3xl font-bold text-foreground"
              >
                Evaluate Your Resume
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.15 }}
                className="text-muted-foreground max-w-lg mx-auto"
              >
                Upload your PDF resume to get an enterprise-grade ATS analysis with structured NLP insights.
              </motion.p>
            </section>
            <UploadCard onFileSelect={handleFileSelect} isProcessing={isProcessing} error={error} />
          </>
        )}

        {/* Results Dashboard */}
        {result && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            {/* Score Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ScoreOverview
                atsScore={result.atsScore}
                totalSkills={result.totalSkills}
                sectionCompletenessScore={result.sectionCompletenessScore}
                experienceStrengthScore={result.experienceStrengthScore}
              />
              <ScoreBreakdownChart scoreBreakdown={result.scoreBreakdown} />
            </div>

            {/* Analysis Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Section Detection */}
              <AnalysisPanel title="Section Detection" icon={<Layers className="w-5 h-5" />} score={result.sectionCompletenessScore} delay={0.2}>
                <p className="text-xs text-muted-foreground mb-3">
                  {Object.values(result.sectionsDetected).filter(Boolean).length}/{Object.keys(result.sectionsDetected).length} sections found
                </p>
                <div className="space-y-2">
                  {Object.entries(result.sectionsDetected).map(([section, detected]) => (
                    <div key={section} className="flex items-center justify-between py-1.5">
                      <span className="text-sm capitalize text-foreground">{section}</span>
                      <span className={`text-xs font-semibold ${
                        detected ? 'text-success' : 'text-destructive'
                      }`}>
                        {detected ? 'Found' : 'Missing'}
                      </span>
                    </div>
                  ))}
                </div>
              </AnalysisPanel>

              {/* Skills */}
              <SkillsPanel
                skillsByCategory={result.skillsByCategory}
                totalSkills={result.totalSkills}
                skillCoverageScore={result.skillCoverageScore}
              />

              {/* Keywords */}
              <KeywordPanel keywordMetrics={result.keywordMetrics} />

              {/* Experience */}
              <ExperiencePanel
                experienceStrengthScore={result.experienceStrengthScore}
                experienceIndicators={result.experienceIndicators}
              />
            </div>

            {/* Insights */}
            <InsightsPanel insights={result.insights} />

            {/* Footer */}
            <div className="text-center pt-4 pb-8">
              <p className="text-xs text-muted-foreground">
                Resume Analyzer AI — Built by Divyansh Sharma, AI & Data Science, IIT Jodhpur
              </p>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
};

export default Index;
