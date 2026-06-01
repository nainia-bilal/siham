export interface Skill {
  name: string;
  category: string;
  level: number; // 0-100 for visual indicator if needed
  color: string; // custom gradient/glow colors
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string[];
}

export interface Project {
  title: string;
  description: string;
  image: string;
  link: string;
  tags: string[];
  results?: string[];
}

export interface Education {
  degree: string;
  field: string;
  institution: string;
  period: string;
}
