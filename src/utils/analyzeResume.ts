import { extractTextFromPDF } from './parser';
import { normalizeText } from './normalizer';
import { detectSections, type SectionResults } from './sectionDetector';
import { analyzeSkills, type SkillResults } from './skillAnalyzer';
import { analyzeKeywords, type KeywordMetrics } from './keywordAnalyzer';
import { analyzeExperience, type ExperienceResults } from './experienceAnalyzer';
import { computeATSScore, type ATSResults } from './atsEngine';
import { generateInsights, type Insight } from './insightEngine';

export interface AnalysisResult {
  atsScore: number;
  scoreBreakdown: ATSResults['scoreBreakdown'];
  sectionsDetected: SectionResults['sectionsDetected'];
  sectionCompletenessScore: number;
  skillsByCategory: SkillResults['skillsByCategory'];
  totalSkills: number;
  skillCoverageScore: number;
  keywordMetrics: KeywordMetrics;
  experienceStrengthScore: number;
  experienceIndicators: ExperienceResults['experienceIndicators'];
  insights: Insight[];
}

export async function analyzeResume(file: File): Promise<AnalysisResult> {
  const rawText = await extractTextFromPDF(file);
  const normalized = normalizeText(rawText);

  const sections = detectSections(rawText);
  const skills = analyzeSkills(normalized);
  const keywords = analyzeKeywords(rawText);
  const experience = analyzeExperience(rawText);

  const ats = computeATSScore({
    sectionCompletenessScore: sections.sectionCompletenessScore,
    skillCoverageScore: skills.skillCoverageScore,
    experienceStrengthScore: experience.experienceStrengthScore,
    hasEducation: sections.sectionsDetected.education,
    technicalKeywordDensity: keywords.technicalKeywordDensity,
    totalWordCount: keywords.totalWordCount,
    hasProjects: sections.sectionsDetected.projects,
  });

  const insights = generateInsights({
    sectionsDetected: sections.sectionsDetected,
    skillCoverageScore: skills.skillCoverageScore,
    totalSkills: skills.totalSkills,
    experienceStrengthScore: experience.experienceStrengthScore,
    experienceIndicators: experience.experienceIndicators,
    technicalKeywordDensity: keywords.technicalKeywordDensity,
    actionVerbFrequency: keywords.actionVerbFrequency,
    totalWordCount: keywords.totalWordCount,
    atsScore: ats.atsScore,
  });

  return {
    atsScore: ats.atsScore,
    scoreBreakdown: ats.scoreBreakdown,
    sectionsDetected: sections.sectionsDetected,
    sectionCompletenessScore: sections.sectionCompletenessScore,
    skillsByCategory: skills.skillsByCategory,
    totalSkills: skills.totalSkills,
    skillCoverageScore: skills.skillCoverageScore,
    keywordMetrics: keywords,
    experienceStrengthScore: experience.experienceStrengthScore,
    experienceIndicators: experience.experienceIndicators,
    insights,
  };
}
