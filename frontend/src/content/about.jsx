import { Link } from 'react-router-dom';

export default function Content11() {
  return (
    <>
      <section className="about-card" id="the-problem-with-single-lens-thinking">
        <h2>
          {"The Problem With Single-Lens Thinking"}
        </h2>
        <p>
          {"Studying a subject in isolation makes it easy to miss blind spots. An economic model can assume rational actors while ignoring cognitive bias; a historical account can highlight events while overlooking feedback loops; a technical system can optimize metrics while creating unintended social or ethical consequences. MetaMind is built to help you look across those boundaries."}
        </p>
      </section>
      <section className="about-card" id="how-the-11-disciplines-are-organized">
        <h2>
          {"How the 11 Disciplines Are Organized"}
        </h2>
        <div className="about-pillars">
          <div className="about-pillar">
            <span className="about-pillar-topics">
              {"Psychology · Philosophy · Behavioral Economics · Game Theory"}
            </span>
            <h3>
              {"Mind & Decisions"}
            </h3>
            <p>
              {"How human perception, values, incentives, and strategic trade-offs shape judgment and action."}
            </p>
          </div>
          <div className="about-pillar">
            <span className="about-pillar-topics">
              {"Historiography · Evolutionary Biology · Anthropology"}
            </span>
            <h3>
              {"Society & History"}
            </h3>
            <p>
              {"How adaptation, cultural institutions, and historical interpretation shape human societies over time."}
            </p>
          </div>
          <div className="about-pillar">
            <span className="about-pillar-topics">
              {"Systems Thinking · Linguistics · Semiotics · AI Ethics"}
            </span>
            <h3>
              {"Systems & Meaning"}
            </h3>
            <p>
              {"How feedback loops, language, signs, and ethical accountability govern complex and intelligent systems."}
            </p>
          </div>
        </div>
      </section>
      <section className="about-card" id="how-to-use-metamind">
        <h2>
          {"How to Use MetaMind"}
        </h2>
        <ul className="about-steps">
          <li>
            {"Start with the Topic Spotlight or search bar on the home page to pick a core question"}
          </li>
          <li>
            {"Compare connected disciplines on each topic page to spot overlapping mental models"}
          </li>
          <li>
            {"Cycle through all 11 areas—from Psychology and Game Theory to Semiotics and AI Ethics"}
          </li>
          <li>
            {"Return to the home grid anytime to trace how ideas connect across domains"}
          </li>
        </ul>
      </section>
      <div className="about-actions">
        <Link to="/#topics" className="about-btn-primary">
          {"Explore All 11 Topics"}
        </Link>
        <Link to="/" className="about-btn-secondary">
          {"Back to Home"}
        </Link>
      </div>
    </>
  );
}
