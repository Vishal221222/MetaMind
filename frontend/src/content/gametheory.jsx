import { Link } from 'react-router-dom';

export default function Content3() {
  return (
    <>
      <section id="intro" className="section">
        <h2>
          {"What is Game Theory?"}
        </h2>
        <p>
          {"Game theory is a mathematical and economic framework used to analyze situations where individuals or groups make decisions that affect each other. It is widely used in economics, business, politics, psychology, and AI."}
        </p>
        <div className="cards">
          <div className="info-card">
            <h3>
              {"Players"}
            </h3>
            <p>
              {"Decision makers in the game (individuals, firms, governments)."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Strategies"}
            </h3>
            <p>
              {"Possible actions each player can take."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Payoffs"}
            </h3>
            <p>
              {"The outcome or reward each player receives."}
            </p>
          </div>
        </div>
      </section>
      <section id="concepts" className="section">
        <h2>
          {"Key Concepts"}
        </h2>
        <div className="cards">
          <div className="info-card">
            <h3>
              {"Nash Equilibrium"}
            </h3>
            <p>
              {"A situation where no player can benefit by changing their strategy alone."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Dominant Strategy"}
            </h3>
            <p>
              {"The best strategy regardless of what others do."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Zero-Sum Game"}
            </h3>
            <p>
              {"One player's gain is another player's loss."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Prisoner’s Dilemma"}
            </h3>
            <p>
              {"Shows why rational individuals may not cooperate."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Mixed Strategy"}
            </h3>
            <p>
              {"Players randomize actions to remain unpredictable."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Repeated Games"}
            </h3>
            <p>
              {"Games played multiple times influencing long-term strategy."}
            </p>
          </div>
        </div>
      </section>
      <section className="section" id="real-life-applications">
        <h2>
          {"Real Life Applications"}
        </h2>
        <div className="cards">
          <div className="info-card">
            <h3>
              {"Business"}
            </h3>
            <p>
              {"Pricing strategies, competition, advertising decisions."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Politics"}
            </h3>
            <p>
              {"Voting systems, negotiations, international relations."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Technology"}
            </h3>
            <p>
              {"AI strategy, cybersecurity, algorithmic decisions."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Everyday Life"}
            </h3>
            <p>
              {"Negotiations, relationships, decision-making."}
            </p>
          </div>
        </div>
      </section>
      <section id="books" className="section">
        <h2>
          {"Game Theory Books"}
        </h2>
        <div className="book-grid">
          <div className="book-card">
            <span className="level">
              {"Beginner"}
            </span>
            <h3>
              {"The Art of Strategy"}
            </h3>
            <p>
              <strong>
                {"Author:"}
              </strong>
              {" Avinash Dixit"}
            </p>
            <p>
              {"Explains game theory using real-world examples."}
            </p>
            <a href="https://www.bing.com/ck/a?!&amp;&amp;p=4e9c5def206944c3111d8e6225b44d4e9313401439b5c94740acc90172546a03JmltdHM9MTc3NzY4MDAwMA&amp;ptn=3&amp;ver=2&amp;hsh=4&amp;fclid=0d94124d-cd85-6eba-13f4-0435cc776fc0&amp;psq=the+art+of+strategy+book+pdf+download&amp;u=a1aHR0cHM6Ly9jZG4uYm9va2V5LmFwcC9maWxlcy9wZGYvYm9vay9lbi90aGUtYXJ0LW9mLXN0cmF0ZWd5LnBkZg" className="download-btn">
              {"↓ Download / Read"}
            </a>
          </div>
          <div className="book-card">
            <span className="level">
              {"Beginner"}
            </span>
            <h3>
              {"Thinking Strategically"}
            </h3>
            <p>
              <strong>
                {"Author:"}
              </strong>
              {" Dixit & Nalebuff"}
            </p>
            <p>
              {"Simple introduction to strategic thinking."}
            </p>
            <a href="https://archive.org/details/thinkingstrategi0000dixi" className="download-btn" target="_blank">
              {"↓ Download / Read"}
            </a>
          </div>
          <div className="book-card">
            <span className="level">
              {"Intermediate"}
            </span>
            <h3>
              {"Game Theory 101"}
            </h3>
            <p>
              <strong>
                {"Author:"}
              </strong>
              {" William Spaniel"}
            </p>
            <p>
              {"Beginner-friendly explanation of core concepts."}
            </p>
            <a href="https://www.bing.com/ck/a?!&amp;&amp;p=82d3ebbed37762360ec147f39501e39dd6b849a80f9791755f04e597b1349603JmltdHM9MTc3NzY4MDAwMA&amp;ptn=3&amp;ver=2&amp;hsh=4&amp;fclid=0d94124d-cd85-6eba-13f4-0435cc776fc0&amp;psq=game+theory+101+the+complete+textbook+pdf&amp;u=a1aHR0cHM6Ly93d3cubm90YWJpbGl0eS5jb20vZy9kb3dubG9hZC9wZGYvMFQ4UzlTaXE4Q3NBVkhTS0d5WkthYy9HYW1lJTIwVGhlb3J5JTIwMTAxXyUyMFRoZSUyMENvbXBsZXRlJTIwVGV4dGJvb2slMjAoJTIwUERGRHJpdmUlMjApJTIwKDIpLnBkZg" className="download-btn">
              {"↓ Download / Read"}
            </a>
          </div>
          <div className="book-card">
            <span className="level">
              {"Advanced"}
            </span>
            <h3>
              {"Theory of Games"}
            </h3>
            <p>
              <strong>
                {"Author:"}
              </strong>
              {" John von Neumann"}
            </p>
            <p>
              {"Foundational academic work in game theory."}
            </p>
            <a href="https://archive.org/details/in.ernet.dli.2015.215284" className="download-btn">
              {"↓ Download / Read"}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
