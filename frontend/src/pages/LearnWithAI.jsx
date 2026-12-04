import {
  Sparkles,
  History,
  MessagesSquare,
  CircleHelp,
  Brain,
  Crown,
  Fingerprint,
  Pencil,
  Languages,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const activities = [
  {
  id: 'alternate-history',
  title: 'Alternate-History Explorer',
  category: 'History & imagination',
  description:
    'Change a moment in history and explore possible consequences, with facts and speculation clearly separated.',
  icon: History,
  color: 'peach',
  path: '/learn-with-ai/alternate-history',
},
  {
    path: '/learn-with-ai/philosophy-debate',
    title: 'Philosophy Debate',
    category: 'Ideas & arguments',
    description:
      'Defend your perspective, consider objections, and explore questions that have more than one reasonable answer.',
    icon: MessagesSquare,
    color: 'lavender',
  },
  {
    path: '/learn-with-ai/quiz',
    title: 'AI Quiz Studio',
    category: 'Knowledge & discovery',
    description:
      'Test your understanding across different subjects and learn from explanations tailored to your answers.',
    icon: CircleHelp,
    color: 'sage',
  },
  {
    path: '/learn-with-ai/psychology',
    title: 'Psychology Conversations',
    category: 'Mind & behavior',
    description:
      'Explore possible explanations for everyday behaviors through thoughtful questions, context, and psychological concepts.',
    icon: Brain,
    color: 'lavender',
  },
  {
  id: 'chess',
  title: 'AI Chess',
  category: 'Strategy & decisions',
  description:
    'Play against a computer opponent, explore legal moves, and practice planning ahead.',
  icon: Crown,
  color: 'peach',
  path: '/learn-with-ai/chess',
},
  {
    path: '/learn-with-ai/memory-heist',
    title: 'The Memory Heist',
    category: 'Observation & memory',
    description:
      'Witness a fictional event, hear conflicting accounts, and discover how your recollection changes along the way.',
    icon: Fingerprint,
    color: 'sage',
  },
  {
    path: '/learn-with-ai/invent-language',
    title: 'Invent a Language',
    category: 'Creativity & linguistics',
    description:
      'Create words and grammar rules, then test whether an AI character can communicate using your invention.',
    icon: Pencil,
    color: 'peach',
  },
  {
    path: '/learn-with-ai/languages',
    title: 'Language Missions',
    category: 'Conversation & practice',
    description:
      'Practice another language through everyday situations, interactive stories, and helpful corrections.',
    icon: Languages,
    color: 'lavender',
  },
];

function ActivityCard({ activity, index }) {
  const Icon = activity.icon;

  return (
    <article
      className={`ai-activity-card ai-activity-card--${activity.color}`}
      aria-labelledby={`${activity.id}-title`}
    >
      <div className="ai-activity-top">
        <span className="ai-activity-icon">
          <Icon size={25} strokeWidth={1.7} aria-hidden="true" />
        </span>

        <span className="ai-activity-number">
  ACTIVITY {String(index + 1).padStart(2, '0')}
</span>
      </div>

      <p className="ai-activity-category">{activity.category}</p>

      <h3 id={`${activity.id}-title`}>{activity.title}</h3>

     <div className="ai-activity-bottom">
  {activity.path ? (
    <Link className="ai-activity-launch" to={activity.path}>
      Open activity
      <span aria-hidden="true">↗</span>
    </Link>
  ) : (
    <>
      <span className="ai-activity-status">
        <span className="ai-status-dot" aria-hidden="true" />
        Coming soon
      </span>

      <span className="ai-activity-symbol" aria-hidden="true">
        ✦
      </span>
    </>
  )}
</div>
    </article>
  );
}

export default function LearnWithAI() {
  return (
    <section className="shell ai-learning-page">
      <div className="ai-learning-intro">
        <span className="ai-learning-label">
          <Sparkles size={18} aria-hidden="true" />
          A space for curious minds
        </span>

        <h1>Learn with AI</h1>

        <p className="ai-learning-description">
          What would you like to explore today? Challenge an idea,
          investigate a memory, or discover a new way to communicate.
        </p>
      </div>

      <section
        className="ai-activities"
        aria-labelledby="ai-activities-heading"
      >
        <div className="ai-activities-heading">
          <h2 id="ai-activities-heading">Find your next discovery</h2>
          <p>Eight experiences. Plenty of questions worth asking.</p>
        </div>

        <div className="ai-activities-grid">
  {activities.map((activity, index) => (
    <ActivityCard
      key={activity.id}
      activity={activity}
      index={index}
    />
  ))}
</div>
      </section>
    </section>
  );
}