import { Link } from 'react-router-dom';

export default function Content2() {
  return (
    <>
      <section id="intro" className="section">
        <h2>
          {"What is Behavioral Economics?"}
        </h2>
        <p>
          {"Behavioral economics combines psychology and economics. It explains why people do not always make perfectly rational decisions. Instead, people use shortcuts, emotions, past experiences, and social signals while making choices."}
        </p>
        <div className="cards">
          <div className="info-card">
            <h3>
              {"Loss Aversion"}
            </h3>
            <p>
              {"People feel losses more strongly than equal gains."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Anchoring Bias"}
            </h3>
            <p>
              {"The first information we see affects our final decision."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Nudge Theory"}
            </h3>
            <p>
              {"Small design changes can guide people toward better decisions."}
            </p>
          </div>
        </div>
      </section>
      <section id="books" className="section">
        <h2>
          {"Behavioral Economics Books"}
        </h2>
        <p className="section-text">
          {"These books are useful for beginners, students, marketers, entrepreneurs, and anyone interested in decision-making."}
        </p>
        <div className="book-grid">
          <div className="book-card">
            <span className="level">
              {"Beginner"}
            </span>
            <h3>
              {"Thinking, Fast and Slow"}
            </h3>
            <p>
              <strong>
                {"Author:"}
              </strong>
              {" Daniel Kahneman"}
            </p>
            <p>
              {"A classic book about human thinking, decision-making, biases, and judgment."}
            </p>
            <a href="https://dn790002.ca.archive.org/0/items/DanielKahnemanThinkingFastAndSlow/Daniel%20Kahneman-Thinking%2C%20Fast%20and%20Slow%20%20.pdf" download="" className="download-btn">
              {"↓ Download / Read"}
            </a>
          </div>
          <div className="book-card">
            <span className="level">
              {"Beginner"}
            </span>
            <h3>
              {"Nudge"}
            </h3>
            <p>
              <strong>
                {"Author:"}
              </strong>
              {" Richard Thaler & Cass Sunstein"}
            </p>
            <p>
              {"Explains how small changes in choice design can improve decisions."}
            </p>
            <a href="https://virtualmmx.ddns.net/gbooks/NudgeTheFinalEdition.pdf" download="" className="download-btn">
              {"↓ Download / Read"}
            </a>
          </div>
          <div className="book-card">
            <span className="level">
              {"Beginner"}
            </span>
            <h3>
              {"Predictably Irrational"}
            </h3>
            <p>
              <strong>
                {"Author:"}
              </strong>
              {" Dan Ariely"}
            </p>
            <p>
              {"Shows how irrational human behavior follows predictable patterns."}
            </p>
            <a href="https://cdn.bookey.app/files/pdf/book/en/predictably-irrational.pdf" download="" className="download-btn">
              {"↓ Download / Read"}
            </a>
          </div>
          <div className="book-card">
            <span className="level">
              {"Intermediate"}
            </span>
            <h3>
              {"Misbehaving"}
            </h3>
            <p>
              <strong>
                {"Author:"}
              </strong>
              {" Richard H. Thaler"}
            </p>
            <p>
              {"The story of how behavioral economics changed traditional economics."}
            </p>
            <a href="https://pdfcoffee.com/misbehavingthe-making-of-behavioral-economics-5-pdf-free.html" download="" className="download-btn">
              {"↓ Download / Read"}
            </a>
          </div>
          <div className="book-card">
            <span className="level">
              {"Intermediate"}
            </span>
            <h3>
              {"Noise"}
            </h3>
            <p>
              <strong>
                {"Author:"}
              </strong>
              {" Kahneman, Sibony & Sunstein"}
            </p>
            <p>
              {"Explains why human judgments vary and how decision errors happen."}
            </p>
            <a href="https://www.bing.com/ck/a?!&amp;&amp;p=257c078a0ca99edd4b5b345b5c713fb4baea09d5b6d8ba96a1e2208f6ea9ef2dJmltdHM9MTc3NzY4MDAwMA&amp;ptn=3&amp;ver=2&amp;hsh=4&amp;fclid=0d94124d-cd85-6eba-13f4-0435cc776fc0&amp;psq=Noise+Kahneman%2c+Sibony+%26+Sunstein+pdf+book&amp;u=a1aHR0cHM6Ly9hcmNoaXZlLm9yZy9kb3dubG9hZC9hcl8yMDIxMTAyNC9CT09LUy5ZT1NTUi5DT00tTm9pc2UtQS1GbGF3LWluLUh1bWFuLUp1ZGdtZW50LnBkZg" target="_blank" rel="noopener noreferrer" download="" className="download-btn">
              {"↓ Download / Read"}
            </a>
          </div>
          <div className="book-card">
            <span className="level">
              {"Advanced"}
            </span>
            <h3>
              {"Choices, Values, and Frames"}
            </h3>
            <p>
              <strong>
                {"Author:"}
              </strong>
              {" Kahneman & Tversky"}
            </p>
            <p>
              {"A deeper academic book about prospect theory and decision-making."}
            </p>
            <a href="https://www.bing.com/ck/a?!&amp;&amp;p=497a4021d21e31c592dbdbb0298ce55b8342629c9ec3dfd35bfc0cb9b00efc9fJmltdHM9MTc3NzY4MDAwMA&amp;ptn=3&amp;ver=2&amp;hsh=4&amp;fclid=0d94124d-cd85-6eba-13f4-0435cc776fc0&amp;psq=Choices%2c+Values%2c+and+Frames+book+pdf&amp;u=a1aHR0cHM6Ly9jZG4uYm9va2V5LmFwcC9maWxlcy9wZGYvYm9vay9lbi9jaG9pY2VzLS12YWx1ZXMtLWFuZC1mcmFtZXMucGRm" download="" className="download-btn">
              {"↓ Download / Read"}
            </a>
          </div>
        </div>
      </section>
      <section id="resources" className="section">
        <h2>
          {"Quick Learning Guide"}
        </h2>
        <div className="resource-box">
          <h3>
            {"How to Study Behavioral Economics"}
          </h3>
          <p>
            {"Start with basic human biases, then learn how these biases affect money, marketing, business, politics, and daily decisions."}
          </p>
          <div className="quick-list">
            <p>
              <strong>
                {"Step 1:"}
              </strong>
              {" Learn core biases like loss aversion, anchoring, and framing."}
            </p>
            <p>
              <strong>
                {"Step 2:"}
              </strong>
              {" Understand real-life examples from shopping, saving, and investing."}
            </p>
            <p>
              <strong>
                {"Step 3:"}
              </strong>
              {" Study nudge theory and how choices are designed."}
            </p>
            <p>
              <strong>
                {"Step 4:"}
              </strong>
              {" Apply concepts to ads, business, apps, and public policy."}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
