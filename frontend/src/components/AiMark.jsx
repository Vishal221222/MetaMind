import { Bot, Sparkles } from 'lucide-react';

export default function AiMark({ className = '' }) {
  return (
    <span className={`ai-mark ${className}`} aria-hidden="true">
      <Bot className="ai-robot" strokeWidth={1.8} />
      <Sparkles className="ai-sparkle" strokeWidth={2} />
    </span>
  );
}
