export interface ExperienceResults {
  experienceStrengthScore: number;
  experienceIndicators: Record<string, boolean>;
}

export function analyzeExperience(text: string): ExperienceResults {
  const hasMetrics = /\d+%|\d+\+|\$\d+|increased by|reduced by|improved by/i.test(text);
  const hasActionVerbs = /developed|engineered|implemented|designed|built|led|managed/i.test(text);
  const hasProjects = /project|built|created|developed|launched/i.test(text);
  const hasRoles = /engineer|developer|analyst|manager|intern|lead|architect|consultant/i.test(text);
  const hasTimeline = /\d{4}\s*[-–]\s*\d{4}|\d{4}\s*[-–]\s*present|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec/i.test(text);
  const hasCompanies = /at\s+[A-Z]|inc\.|ltd\.|corp\.|company|organization/i.test(text);

  const experienceIndicators: Record<string, boolean> = {
    'Quantified Metrics': hasMetrics,
    'Action Verbs': hasActionVerbs,
    'Project References': hasProjects,
    'Role Descriptions': hasRoles,
    'Timeline Present': hasTimeline,
    'Company References': hasCompanies,
  };

  const trueCount = Object.values(experienceIndicators).filter(Boolean).length;
  const experienceStrengthScore = Math.round((trueCount / Object.keys(experienceIndicators).length) * 100);

  return { experienceStrengthScore, experienceIndicators };
}
