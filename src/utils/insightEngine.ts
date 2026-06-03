export interface Insight {
  category: string;
  type: 'success' | 'warning' | 'error';
  message: string;
}

interface InsightInputs {
  sectionsDetected: Record<string, boolean>;
  skillCoverageScore: number;
  totalSkills: number;
  experienceStrengthScore: number;
  experienceIndicators: Record<string, boolean>;
  technicalKeywordDensity: number;
  actionVerbFrequency: number;
  totalWordCount: number;
  atsScore: number;
}

export function generateInsights(inputs: InsightInputs): Insight[] {
  const insights: Insight[] = [];

  // Structure
  if (!inputs.sectionsDetected.summary) insights.push({ category: 'Structure', type: 'warning', message: 'Add a professional summary section to make a strong first impression.' });
  if (!inputs.sectionsDetected.projects) insights.push({ category: 'Structure', type: 'warning', message: 'Include a dedicated projects section to showcase practical work.' });
  if (!inputs.sectionsDetected.certifications) insights.push({ category: 'Structure', type: 'warning', message: 'Consider adding certifications to validate your expertise.' });
  if (inputs.sectionsDetected.experience && inputs.sectionsDetected.education && inputs.sectionsDetected.skills) {
    insights.push({ category: 'Structure', type: 'success', message: 'Core resume sections (experience, education, skills) are present.' });
  }

  // Skills
  if (inputs.skillCoverageScore < 30) insights.push({ category: 'Skills', type: 'error', message: 'Very low skill diversity detected. Add skills across multiple categories.' });
  else if (inputs.skillCoverageScore < 60) insights.push({ category: 'Skills', type: 'warning', message: 'Expand skill representation across more technical categories.' });
  else insights.push({ category: 'Skills', type: 'success', message: 'Good skill diversity across multiple technical categories.' });

  if (inputs.totalSkills < 5) insights.push({ category: 'Skills', type: 'error', message: 'Very few skills detected. Ensure skills are clearly listed.' });

  // Experience
  if (!inputs.experienceIndicators['Quantified Metrics']) insights.push({ category: 'Experience', type: 'warning', message: 'Add quantified achievements (%, $, numbers) to experience descriptions.' });
  if (!inputs.experienceIndicators['Action Verbs']) insights.push({ category: 'Experience', type: 'warning', message: 'Use stronger action verbs to describe accomplishments.' });
  if (inputs.experienceStrengthScore >= 80) insights.push({ category: 'Experience', type: 'success', message: 'Strong experience descriptions with good detail.' });

  // Keywords
  if (inputs.actionVerbFrequency < 20) insights.push({ category: 'Keywords', type: 'warning', message: 'Increase use of action verbs like "developed", "engineered", "optimized".' });
  if (inputs.technicalKeywordDensity < 20) insights.push({ category: 'Keywords', type: 'warning', message: 'Increase technical keyword density for better ATS compatibility.' });
  else insights.push({ category: 'Keywords', type: 'success', message: 'Good technical keyword presence detected.' });

  // ATS
  if (inputs.totalWordCount < 300) insights.push({ category: 'ATS', type: 'error', message: 'Resume is too short. Aim for 400–800 words for optimal ATS scoring.' });
  if (inputs.totalWordCount > 1200) insights.push({ category: 'ATS', type: 'warning', message: 'Resume may be too long. Consider condensing to 1–2 pages.' });
  if (inputs.atsScore >= 75) insights.push({ category: 'ATS', type: 'success', message: 'ATS score is strong. Resume is well-optimized for tracking systems.' });
  else if (inputs.atsScore >= 50) insights.push({ category: 'ATS', type: 'warning', message: 'ATS score is average. Follow the recommendations to improve.' });
  else insights.push({ category: 'ATS', type: 'error', message: 'ATS score is low. Significant improvements needed for ATS compatibility.' });

  return insights;
}
