import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, Brain, Trophy, Heart, Activity } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import './Placeholder.css';

type PlaceholderPage = {
  title: string;
  icon: React.ReactNode;
  description: string;
  iconComponent: LucideIcon;
  color: string;
};

const pageDetails: Record<string, PlaceholderPage> = {
  'ai-buddy': {
    title: 'AI Buddy',
    icon: <Brain size={52} />,
    description: 'Your friendly AI companion for conversations, encouragement and personalised activities.',
    iconComponent: Brain,
    color: 'violet',
  },
  'brain-adventure': {
    title: 'Brain Adventure',
    icon: <Trophy size={52} />,
    description: 'Progress through missions, earn XP and unlock achievements.',
    iconComponent: Trophy,
    color: 'gold',
  },
  'mind-check': {
    title: 'Mind Check',
    icon: <Heart size={52} />,
    description: 'Reflect on your mood, energy, sleep and stress.',
    iconComponent: Heart,
    color: 'peach',
  },
  'mind-motion': {
    title: 'Mind & Motion',
    icon: <Activity size={52} />,
    description: 'Explore gentle movement, stretching and breathing activities.',
    iconComponent: Activity,
    color: 'mint',
  },
  'my-growth': {
    title: 'My Growth',
    icon: <Sparkles size={52} />,
    description: 'See your saved activity history and cognitive-training progress.',
    iconComponent: Sparkles,
    color: 'violet',
  },
};

interface PlaceholderProps {
  page: string;
}

export function Placeholder({ page }: PlaceholderProps) {
  const navigate = useNavigate();
  const item = pageDetails[page] || pageDetails['ai-buddy'];
  const Icon = item.iconComponent;

  return (
    <div className="page-container">
      <div className="coming-page">
        <div className="coming-emoji" style={{ color: `var(--color-${item.color})` }} aria-hidden="true">
          <Icon size={52} />
        </div>
        <div className="eyebrow">INFLUXNEURO WORKSPACE</div>
        <h1>{item.title}</h1>
        <p>{item.description}</p>
        <span className="soft-tag">Development in progress</span>
        <button className="primary-button" onClick={() => navigate('/')}>
          Return to dashboard <ArrowRight size={17} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}