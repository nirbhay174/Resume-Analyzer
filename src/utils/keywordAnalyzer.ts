export interface KeywordMetrics {
  totalWordCount: number;
  technicalKeywordDensity: number;
  actionVerbFrequency: number;
  bulletPointUsage: number;
  actionVerbsFound: string[];
}

const ACTION_VERBS = [
  'developed', 'engineered', 'implemented', 'designed', 'optimized',
  'deployed', 'built', 'automated', 'analyzed', 'created',
  'managed', 'led', 'coordinated', 'improved', 'reduced',
  'increased', 'delivered', 'integrated', 'architected', 'streamlined',
  'spearheaded', 'launched', 'mentored', 'established', 'collaborated',
];

const TECHNICAL_KEYWORDS = [
  'api', 'database', 'algorithm', 'framework', 'architecture',
  'microservices', 'scalable', 'performance', 'optimization', 'security',
  'testing', 'deployment', 'integration', 'pipeline', 'agile',
  'scrum', 'devops', 'fullstack', 'backend', 'frontend',
];

export function analyzeKeywords(text: string): KeywordMetrics {
  const words = text.toLowerCase().split(/\s+/).filter(Boolean);
  const totalWordCount = words.length;

  const technicalCount = TECHNICAL_KEYWORDS.filter((kw) => text.toLowerCase().includes(kw)).length;
  const technicalKeywordDensity = Math.round((technicalCount / TECHNICAL_KEYWORDS.length) * 100);

  const actionVerbsFound = ACTION_VERBS.filter((v) => text.toLowerCase().includes(v));
  const actionVerbFrequency = Math.round((actionVerbsFound.length / ACTION_VERBS.length) * 100);

  const bulletLines = text.split('\n').filter((l) => /^[\s]*[•\-\*\u2022]/.test(l)).length;
  const totalLines = text.split('\n').filter((l) => l.trim()).length;
  const bulletPointUsage = totalLines > 0 ? Math.round((bulletLines / totalLines) * 100) : 0;

  return { totalWordCount, technicalKeywordDensity, actionVerbFrequency, bulletPointUsage, actionVerbsFound };
}
