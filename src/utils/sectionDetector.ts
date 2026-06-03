export interface SectionResults {
  sectionsDetected: Record<string, boolean>;
  sectionCompletenessScore: number;
}

const SECTION_PATTERNS: Record<string, RegExp[]> = {
  summary: [/summary/i, /objective/i, /profile/i, /about\s?me/i],
  education: [/education/i, /academic/i, /university/i, /degree/i, /bachelor/i, /master/i],
  experience: [/experience/i, /work\s?history/i, /employment/i, /professional/i],
  skills: [/skills/i, /technical\s?skills/i, /competencies/i, /proficiencies/i],
  projects: [/projects/i, /portfolio/i, /personal\s?projects/i],
  certifications: [/certifications/i, /certificates/i, /licensed/i, /accreditation/i],
  achievements: [/achievements/i, /awards/i, /honors/i, /accomplishments/i],
};

export function detectSections(text: string): SectionResults {
  const sectionsDetected: Record<string, boolean> = {};

  for (const [section, patterns] of Object.entries(SECTION_PATTERNS)) {
    sectionsDetected[section] = patterns.some((p) => p.test(text));
  }

  const total = Object.keys(SECTION_PATTERNS).length;
  const found = Object.values(sectionsDetected).filter(Boolean).length;
  const sectionCompletenessScore = Math.round((found / total) * 100);

  return { sectionsDetected, sectionCompletenessScore };
}
