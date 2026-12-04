import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, Play, BookOpen, Shuffle } from 'lucide-react';
import allTopics from '../content/topics.json';
import philosophers from '../content/philosophers.json';
import SubjectIcon, { subjectTone } from '../components/SubjectIcon.jsx';
import collage from '../assets/learning-collage.png';
import { topicImages } from '../content/topicImages.js';


const topics = allTopics.filter((topic) => topic.slug !== 'about');
const categories = ['All topics', ...new Set(topics.map((topic) => topic.category))];
const shortDescriptions = {
  psychology: 'Understand how we think, feel, learn, and make decisions.',
  philosophy: 'Explore questions of knowledge, meaning, and a life well lived.',
  economics: 'Discover the psychology behind everyday economic choices.',
  gametheory: 'Learn how strategy and cooperation shape our decisions.',
  historiography: 'Understand how history is written and interpreted.',
  'evolutionary-biology': 'Explore the processes that shape life and its diversity.',
  anthropology: 'Discover human cultures, societies, and ways of living.',
  'systems-thinking': 'Learn to see patterns, feedback, and the bigger picture.',
  linguistics: 'Explore how language works and shapes our experience.',
  semiotics: 'Understand the signs and symbols through which we create meaning.',
  'ai-ethics': 'Think through responsibility, fairness, and intelligent systems.',
};

export default function Home() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All topics');
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [videoError, setVideoError] = useState(false);
  useEffect(() => { document.title = 'MetaMind — Explore ideas'; }, []);
  const featured = topics[featuredIndex];
  const visibleTopics = topics.filter((topic) => {
    const matchesCategory = category === 'All topics' || topic.category === category;
    const text = `${topic.title} ${topic.description} ${topic.category} ${topic.sections.map((section) => section.title).join(' ')}`.toLowerCase();
    return matchesCategory && text.includes(query.trim().toLowerCase());
  });

  return (
    <div className="shell">
      <section className="home-intro">
        <div className="intro-copy">
          <p className="eyebrow">A little curiosity goes a long way</p>
          <h1>Big ideas.<br /><em>New perspectives.</em><br />Your next discovery.</h1>
          <p>Make sense of the mind, society, and the world around you. Explore 11 connected subjects, one interesting question at a time.</p>
          <div className="hero-actions">
            <Link className="button" to="/#topics">Explore subjects <ArrowRight size={18} aria-hidden="true" /></Link>
            <Link to="/learn-with-ai" className="home-ai-button">
  <span aria-hidden="true">✦</span>
  Learn with AI
  <span aria-hidden="true">↗</span>
</Link>
            <a className="video-link" href="#introduction"><span><Play size={14} fill="currentColor" aria-hidden="true" /></span>Watch introduction</a>
          </div>
        </div>
        <div className="hero-art">
          <img src={collage} alt="Paper collage of an open book, a classical sculpture, botanical leaves, a planet, and a chess piece" fetchPriority="high" width="1254" height="1254" />
        </div>
      </section>

      <section className={`featured tone-${subjectTone(featured.category)}`} aria-label="Featured topic">
        <div className="featured-icon"><SubjectIcon slug={featured.slug} /></div>
        <div className="featured-copy">
          <p className="eyebrow">Not sure where to start?</p>
          <h2><Link to={`/${featured.slug}`}>Discover {featured.title}</Link></h2>
          <p>{shortDescriptions[featured.slug]}</p>
        </div>
        <div className="featured-actions">
          <Link className="button button-light" to={`/${featured.slug}`}>Start learning <ArrowRight size={17} aria-hidden="true" /></Link>
          <button className="text-button" onClick={() => setFeaturedIndex((featuredIndex + 1) % topics.length)}><Shuffle size={14} aria-hidden="true" />Try another subject</button>
        </div>
      </section>

      <section className="topics-section" id="topics">
        <div className="section-top">
          <div><p className="eyebrow">Follow your curiosity</p><h2>Find your next subject.</h2><p>Start with the basics, explore key ideas, and find your next read.</p></div>
          <div className="search-field">
            <Search size={19} aria-hidden="true" />
            <label className="visually-hidden" htmlFor="topic-search">Search topics</label>
            <input id="topic-search" type="search" placeholder="Search a subject or idea…" value={query} onChange={(event) => setQuery(event.target.value)} />
          </div>
        </div>
        <div className="topic-filters" aria-label="Filter topics">
          {categories.map((item) => <button key={item} aria-pressed={item === category} onClick={() => setCategory(item)}>{item}</button>)}
        </div>
        <p className="results-count" role="status">{visibleTopics.length} {visibleTopics.length === 1 ? 'subject' : 'subjects'} to explore</p>
        <div className="topic-list">
          {visibleTopics.map((topic) => (
            <Link className={`topic-entry tone-${subjectTone(topic.category)}`} key={topic.slug} to={`/${topic.slug}`}>
              <div className="topic-card-image">
  <img
    src={topicImages[topic.slug]}
    alt=""
    loading="lazy"
    decoding="async"
    width="800"
    height="500"
    onError={(event) => {
      event.currentTarget.style.display = 'none';
    }}
  />

  <span className="topic-image-label" aria-hidden="true">
    Explore a new perspective
  </span>
</div>
              <div className="topic-card-top"><span className="subject-symbol"><SubjectIcon slug={topic.slug} /></span><span className="subject-category">{topic.category}</span></div>
              <h3>{topic.title}</h3>
              <p>{shortDescriptions[topic.slug]}</p>
              <div className="topic-card-bottom"><span>Explore subject</span><ArrowRight size={19} aria-hidden="true" /></div>
            </Link>
            
          ))}
          
        </div>
        {!visibleTopics.length && <div className="empty-search"><Search size={30} aria-hidden="true" /><p>No topics match your search.</p><button className="text-button" onClick={() => { setQuery(''); setCategory('All topics'); }}>Clear search and filters</button></div>}
      </section>

      <section className="connections" id="introduction">
        <div className="connections-copy"><p className="eyebrow">Learning without boundaries</p><h2>The best discoveries<br />happen <em>between subjects.</em></h2><p>Psychology explains the choices we study in economics. Philosophy helps us think about AI ethics. History adds context to both.</p><Link className="underlined" to="/about">Get to know MetaMind <ArrowRight size={17} aria-hidden="true" /></Link></div>
        <figure className="intro-film">
          <video controls playsInline preload="metadata" src="/static/1128.mp4" onError={() => setVideoError(true)} aria-label="Introduction to MetaMind" />
          <figcaption><Play size={14} aria-hidden="true" />{videoError ? 'The introduction video is unavailable. Please try again later.' : 'Watch a short introduction to MetaMind'}</figcaption>
        </figure>
      </section>

      <section className="thinkers">
        <div className="section-top"><div><p className="eyebrow">Ideas worth spending time with</p><h2>Meet the minds behind the ideas.</h2></div><Link className="underlined" to="/philosophy">Explore philosophy <ArrowRight size={17} aria-hidden="true" /></Link></div>
        <div className="thinker-list">{philosophers.map((person) => <div key={person.name}><BookOpen size={20} aria-hidden="true" /><h3>{person.name}</h3><p>{person.description}</p></div>)}</div>
      </section>
    </div>
  );
}
