import {
  Brain, Lightbulb, TrendingUp, Puzzle, Landmark, Dna,
  Users, Network, Languages, Eye, Bot, BookOpen,
} from 'lucide-react';

const icons = {
  psychology: Brain,
  philosophy: Lightbulb,
  economics: TrendingUp,
  gametheory: Puzzle,
  historiography: Landmark,
  'evolutionary-biology': Dna,
  anthropology: Users,
  'systems-thinking': Network,
  linguistics: Languages,
  semiotics: Eye,
  'ai-ethics': Bot,
};

export function subjectTone(category) {
  if (category === 'Mind & decisions') return 'lavender';
  if (category === 'Society & history') return 'peach';
  return 'sage';
}

export default function SubjectIcon({ slug, className = '' }) {
  const Icon = icons[slug] || BookOpen;
  return <Icon className={className} aria-hidden="true" strokeWidth={1.6} />;
}
