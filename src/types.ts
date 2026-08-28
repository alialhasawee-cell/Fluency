export type PageView = 'courses' | 'ielts-prep' | 'about-founder' | 'resources';

export interface Course {
  id: string;
  title: string;
  badge?: string;
  badgeColor?: 'gold' | 'emerald' | 'primary';
  description: string;
  image: string;
  altText: string;
  iconName: string;
  iconColor: string;
  accentColor: string;
  duration: string;
  modulesCount: number;
  level: string;
  rating: number;
  syllabus: {
    week: string;
    title: string;
    description: string;
    lessons: string[];
  }[];
}

export interface ResourceItem {
  id: string;
  type: 'video' | 'pdf' | 'article';
  title: string;
  description: string;
  meta: string;
  badge?: string;
  image: string;
  icon: string;
  iconColor: string;
  actionIcon: string;
  contentSnippet?: string;
  fullContent?: string;
}

export interface SkillDetail {
  id: string;
  num: string;
  name: string;
  nameAr?: string;
  colorName: string;
  accentColor: string;
  percentage: number;
  icon: string;
  description: string;
  expandedDetails: string;
  subSkills: string[];
  avgBandImprovement: string;
}

export interface TimelineMilestone {
  period: string;
  title: string;
  description: string;
  image?: string;
  accentColor: string;
  highlightText?: string;
}
