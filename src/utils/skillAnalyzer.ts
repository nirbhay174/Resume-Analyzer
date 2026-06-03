export interface SkillResults {
  skillsByCategory: Record<string, string[]>;
  totalSkills: number;
  skillCoverageScore: number;
}

const SKILL_TAXONOMY: Record<string, string[]> = {
  'Programming Languages': ['python', 'java', 'javascript', 'typescript', 'c++', 'c#', 'go', 'rust', 'ruby', 'php', 'swift', 'kotlin', 'scala', 'r', 'matlab', 'perl', 'dart'],
  'Web Development': ['react', 'angular', 'vue', 'next.js', 'node.js', 'express', 'django', 'flask', 'spring', 'html', 'css', 'tailwind', 'bootstrap', 'graphql', 'rest api', 'webpack', 'vite'],
  'Data Engineering': ['spark', 'hadoop', 'kafka', 'airflow', 'etl', 'data pipeline', 'pandas', 'numpy', 'dbt', 'snowflake', 'bigquery', 'redshift'],
  'AI/ML': ['machine learning', 'deep learning', 'tensorflow', 'pytorch', 'nlp', 'computer vision', 'neural network', 'scikit-learn', 'keras', 'hugging face', 'llm', 'gpt', 'transformers', 'reinforcement learning'],
  'Databases': ['sql', 'mysql', 'postgresql', 'mongodb', 'redis', 'elasticsearch', 'dynamodb', 'cassandra', 'firebase', 'supabase', 'sqlite', 'oracle'],
  'Cloud & DevOps': ['aws', 'azure', 'gcp', 'docker', 'kubernetes', 'terraform', 'ci/cd', 'jenkins', 'github actions', 'linux', 'nginx', 'serverless', 'lambda'],
  'Tools': ['git', 'jira', 'figma', 'postman', 'vs code', 'jupyter', 'tableau', 'power bi', 'slack', 'notion', 'confluence'],
};

export function analyzeSkills(text: string): SkillResults {
  const normalizedText = text.toLowerCase();
  const skillsByCategory: Record<string, string[]> = {};
  let totalSkills = 0;

  for (const [category, skills] of Object.entries(SKILL_TAXONOMY)) {
    const found = skills.filter((skill) => normalizedText.includes(skill));
    if (found.length > 0) {
      skillsByCategory[category] = found;
      totalSkills += found.length;
    }
  }

  const categoriesWithSkills = Object.keys(skillsByCategory).length;
  const totalCategories = Object.keys(SKILL_TAXONOMY).length;
  const skillCoverageScore = Math.round((categoriesWithSkills / totalCategories) * 100);

  return { skillsByCategory, totalSkills, skillCoverageScore };
}
