import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, List, ChevronDown } from 'lucide-react';
import SubjectIcon, { subjectTone } from '../components/SubjectIcon.jsx';
import { contentComponents } from '../content/index.js';

export default function ReadingPage({ topic }) {
  const Content = contentComponents[topic.slug];
  const [activeSection, setActiveSection] = useState(topic.sections[0]?.id);
  const [contentsOpen, setContentsOpen] = useState(window.innerWidth > 800);

  useEffect(() => {
    document.title = `${topic.title} | MetaMind`;
    setActiveSection(topic.sections[0]?.id);
    const observer = new IntersectionObserver((entries) => {
      const current = entries.find((entry) => entry.isIntersecting);
      if (current) setActiveSection(current.target.id);
    }, { rootMargin: '-10% 0px -65% 0px' });
    topic.sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [topic]);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 801px)');
    const updateContents = () => setContentsOpen(media.matches);
    updateContents();
    media.addEventListener('change', updateContents);
    return () => media.removeEventListener('change', updateContents);
  }, []);

  return (
    <div className={`shell reading-page tone-${subjectTone(topic.category)}`}>
      <Link className="back-link" to="/#topics"><ArrowLeft size={16} aria-hidden="true" />All subjects</Link>
      <header className="reading-heading">
        <div className="reading-title-copy">
          <p className="eyebrow">{topic.category}</p>
          <h1>{topic.title}</h1>
          <p className="reading-description">{topic.description}</p>
          <div className="reading-meta"><span><BookOpen size={16} aria-hidden="true" />{topic.sections.length} sections</span><a href={`#${topic.sections[0]?.id}`} className="underlined">Start reading <ArrowRight size={16} aria-hidden="true" /></a></div>
        </div>
        <span className="reading-symbol"><SubjectIcon slug={topic.slug} /></span>
      </header>
      <div className="reading-layout">
        <aside className="contents">
          <details open={contentsOpen} onToggle={(event) => setContentsOpen(event.currentTarget.open)}>
            <summary><List size={19} aria-hidden="true" />In this subject<ChevronDown size={17} className="contents-chevron" aria-hidden="true" /></summary>
            <nav aria-label="On this page">
              {topic.sections.map((section) => <a key={section.id} href={`#${section.id}`} aria-current={activeSection === section.id ? 'location' : undefined} onClick={() => setActiveSection(section.id)}>{section.title}</a>)}
            </nav>
          </details>
        </aside>
        <article className="article-content"><Content /><Link className="back-link" to="/#topics"><ArrowLeft size={16} aria-hidden="true" />Find your next subject</Link></article>
      </div>
    </div>
  );
}
