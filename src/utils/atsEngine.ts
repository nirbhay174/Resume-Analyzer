export interface ATSResults {
  atsScore: number;
  scoreBreakdown: Record<string, { weight: number; score: number; weighted: number }>;
}

interface AnalysisInputs {
  sectionCompletenessScore: number;
  skillCoverageScore: number;
  experienceStrengthScore: number;
  hasEducation: boolean;
  technicalKeywordDensity: number;
  totalWordCount: number;
  hasProjects: boolean;
}

export function computeATSScore(inputs: AnalysisInputs): ATSResults {
  const lengthScore = inputs.totalWordCount >= 300 && inputs.totalWordCount <= 1200 ? 100 :
    inputs.totalWordCount < 300 ? Math.round((inputs.totalWordCount / 300) * 100) :
    Math.max(0, 100 - Math.round(((inputs.totalWordCount - 1200) / 800) * 50));

  const components: Record<string, { weight: number; rawScore: number }> = {
    'Structure Completeness': { weight: 15, rawScore: inputs.sectionCompletenessScore },
    'Skills Intelligence': { weight: 20, rawScore: inputs.skillCoverageScore },
    'Experience Quality': { weight: 20, rawScore: inputs.experienceStrengthScore },
    'Education Presence': { weight: 10, rawScore: inputs.hasEducation ? 100 : 0 },
    'Keyword Intelligence': { weight: 15, rawScore: inputs.technicalKeywordDensity },
    'Resume Length': { weight: 10, rawScore: lengthScore },
    'Project Presence': { weight: 10, rawScore: inputs.hasProjects ? 100 : 0 },
  };

  const scoreBreakdown: Record<string, { weight: number; score: number; weighted: number }> = {};
  let atsScore = 0;

  for (const [key, { weight, rawScore }] of Object.entries(components)) {
    const weighted = Math.round((rawScore * weight) / 100);
    scoreBreakdown[key] = { weight, score: rawScore, weighted };
    atsScore += weighted;
  }

  atsScore = Math.min(100, atsScore);

  return { atsScore, scoreBreakdown };
}
