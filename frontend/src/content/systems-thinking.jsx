import { Link } from 'react-router-dom';

export default function Content7() {
  return (
    <>
      <section id="intro" className="section">
        <h2>
          {"What is Systems Thinking?"}
        </h2>
        <p>
          {"Systems thinking is a problem-solving approach that focuses on the whole system instead of only individual parts. It helps us understand how elements interact, how causes and effects are connected, and why problems often repeat even after temporary solutions are applied."}
        </p>
        <p>
          {"Instead of asking only “What happened?”, systems thinking asks “Why does this pattern keep happening?” and “What structure is producing this behavior?” This makes it useful in business, environment, education, healthcare, technology, economics, politics, and personal decision-making."}
        </p>
        <div className="cards">
          <div className="info-card">
            <h3>
              {"Whole-System View"}
            </h3>
            <p>
              {"It studies the complete system, not just isolated pieces. The behavior of the whole system can be different from the behavior of its parts."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Feedback"}
            </h3>
            <p>
              {"Actions create results, and those results often return to influence the original action. This is called a feedback loop."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Patterns"}
            </h3>
            <p>
              {"Systems thinking looks for repeated patterns over time instead of reacting only to single events."}
            </p>
          </div>
        </div>
      </section>
      <section id="concepts" className="section">
        <h2>
          {"Core Concepts of Systems Thinking"}
        </h2>
        <div className="cards">
          <div className="info-card">
            <h3>
              {"System"}
            </h3>
            <p>
              {"A system is a group of connected parts working together. Examples include the human body, an ecosystem, a company, a school, a city, or an economy."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Interconnection"}
            </h3>
            <p>
              {"Parts of a system are connected. A change in one part can affect many other parts, sometimes in unexpected ways."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Feedback Loop"}
            </h3>
            <p>
              {"A feedback loop occurs when the output of a system returns as input and influences future behavior."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Delay"}
            </h3>
            <p>
              {"In many systems, effects appear after some time. Delays often make it difficult to understand the real cause of a problem."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Emergence"}
            </h3>
            <p>
              {"Emergence means the whole system creates behavior that cannot be fully explained by looking at individual parts alone."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Leverage Point"}
            </h3>
            <p>
              {"A leverage point is a place in a system where a small change can produce a large impact."}
            </p>
          </div>
        </div>
      </section>
      <section className="section" id="why-systems-thinking-matters">
        <h2>
          {"Why Systems Thinking Matters"}
        </h2>
        <div className="resource-box">
          <h3>
            {"Moving from Short-Term Fixes to Long-Term Solutions"}
          </h3>
          <p>
            {"Many problems are solved only at the surface level. For example, a company may solve low productivity by increasing pressure on employees. This may improve output temporarily, but it can also increase stress, burnout, and employee turnover. Systems thinking helps us see deeper causes instead of only symptoms."}
          </p>
          <div className="quick-list">
            <p>
              <strong>
                {"Better Decisions:"}
              </strong>
              {" Understand long-term consequences before acting."}
            </p>
            <p>
              <strong>
                {"Root Cause Analysis:"}
              </strong>
              {" Find the structure behind repeated problems."}
            </p>
            <p>
              <strong>
                {"Less Blame:"}
              </strong>
              {" Focus on system design instead of blaming individuals."}
            </p>
            <p>
              <strong>
                {"Smarter Planning:"}
              </strong>
              {" Predict side effects and unintended outcomes."}
            </p>
            <p>
              <strong>
                {"Complex Problem Solving:"}
              </strong>
              {" Handle problems with many connected factors."}
            </p>
          </div>
        </div>
      </section>
      <section id="loops" className="section">
        <h2>
          {"Feedback Loops"}
        </h2>
        <p>
          {"Feedback loops are one of the most important ideas in systems thinking. They explain how systems grow, stabilize, collapse, or repeat behavior over time."}
        </p>
        <div className="comparison-grid">
          <div className="comparison-card">
            <h3>
              {"Reinforcing Loop"}
            </h3>
            <p>
              {"A reinforcing loop increases change. It creates growth or decline. Example: More users bring more content, more content attracts more users, and the platform grows faster."}
            </p>
          </div>
          <div className="comparison-card">
            <h3>
              {"Balancing Loop"}
            </h3>
            <p>
              {"A balancing loop reduces change and tries to maintain stability. Example: Body temperature control keeps the body near a stable temperature."}
            </p>
          </div>
          <div className="comparison-card">
            <h3>
              {"Positive Feedback"}
            </h3>
            <p>
              {"Positive feedback strengthens the direction of change. It can create rapid growth, but it can also create collapse if the direction is negative."}
            </p>
          </div>
          <div className="comparison-card">
            <h3>
              {"Negative Feedback"}
            </h3>
            <p>
              {"Negative feedback resists change and keeps the system within limits. It is common in biological, mechanical, and social systems."}
            </p>
          </div>
        </div>
      </section>
      <section className="section process-section" id="how-to-think-in-systems">
        <h2>
          {"How to Think in Systems"}
        </h2>
        <div className="process-grid">
          <div className="process-card">
            <h3>
              {"Identify the System"}
            </h3>
            <p>
              {"Define the system boundary. Decide what is inside the system and what is outside it."}
            </p>
          </div>
          <div className="process-card">
            <h3>
              {"List the Parts"}
            </h3>
            <p>
              {"Identify important elements such as people, resources, rules, processes, incentives, and information flows."}
            </p>
          </div>
          <div className="process-card">
            <h3>
              {"Find Relationships"}
            </h3>
            <p>
              {"Study how parts affect one another. Look for cause-and-effect connections."}
            </p>
          </div>
          <div className="process-card">
            <h3>
              {"Look for Patterns"}
            </h3>
            <p>
              {"Observe repeated behavior over time. Patterns reveal the deeper structure of the system."}
            </p>
          </div>
          <div className="process-card">
            <h3>
              {"Identify Feedback Loops"}
            </h3>
            <p>
              {"Find loops that increase, decrease, stabilize, or delay system behavior."}
            </p>
          </div>
          <div className="process-card">
            <h3>
              {"Choose Leverage Points"}
            </h3>
            <p>
              {"Find the best place to intervene so that the system improves sustainably."}
            </p>
          </div>
        </div>
      </section>
      <section id="tools" className="section">
        <h2>
          {"Tools Used in Systems Thinking"}
        </h2>
        <div className="cards">
          <div className="info-card">
            <h3>
              {"Causal Loop Diagram"}
            </h3>
            <p>
              {"A causal loop diagram shows how different variables influence one another. It is useful for visualizing feedback loops."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Stock and Flow Diagram"}
            </h3>
            <p>
              {"This diagram shows what accumulates in a system and what changes those accumulations over time."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Iceberg Model"}
            </h3>
            <p>
              {"The iceberg model separates visible events from deeper patterns, structures, and mental models."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"System Mapping"}
            </h3>
            <p>
              {"System mapping visually shows actors, relationships, feedback, resources, and influence pathways."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Behavior Over Time Graph"}
            </h3>
            <p>
              {"This graph shows how a problem changes over time and helps identify trends rather than single events."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Leverage Point Analysis"}
            </h3>
            <p>
              {"This method identifies where small changes can create major improvements in the system."}
            </p>
          </div>
        </div>
      </section>
      <section className="section" id="the-iceberg-model">
        <h2>
          {"The Iceberg Model"}
        </h2>
        <p>
          {"The iceberg model is a simple but powerful tool in systems thinking. It shows that visible events are only the top layer. Deeper levels create those events."}
        </p>
        <div className="timeline-wrapper">
          <div className="timeline-line">
          </div>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-dot">
              </div>
              <h3>
                {"Events"}
              </h3>
              <p>
                {"What happened? This is the visible problem, such as a failed exam, delayed project, or sudden conflict."}
              </p>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot">
              </div>
              <h3>
                {"Patterns"}
              </h3>
              <p>
                {"What keeps happening? Patterns show whether the event is repeated over time."}
              </p>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot">
              </div>
              <h3>
                {"Structures"}
              </h3>
              <p>
                {"What system design is causing the pattern? This includes rules, incentives, habits, resources, and processes."}
              </p>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot">
              </div>
              <h3>
                {"Mental Models"}
              </h3>
              <p>
                {"What beliefs or assumptions created the structure? Mental models are the deepest layer of the system."}
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section" id="real-life-applications">
        <h2>
          {"Real-Life Applications"}
        </h2>
        <div className="cards">
          <div className="info-card">
            <h3>
              {"Business"}
            </h3>
            <p>
              {"Systems thinking helps companies improve operations, reduce bottlenecks, understand customer behavior, and avoid short-term decisions that damage long-term growth."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Environment"}
            </h3>
            <p>
              {"Climate change, pollution, biodiversity loss, and water scarcity are complex system problems with many interacting causes."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Healthcare"}
            </h3>
            <p>
              {"Healthcare systems involve patients, doctors, hospitals, medicines, insurance, policies, and behavior. Systems thinking improves coordination."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Education"}
            </h3>
            <p>
              {"Student performance depends on teaching quality, motivation, family, resources, curriculum, peer influence, and assessment systems."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Technology"}
            </h3>
            <p>
              {"Digital platforms, AI systems, cybersecurity, and social media all involve feedback loops, network effects, incentives, and unintended consequences."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Personal Life"}
            </h3>
            <p>
              {"Habits, productivity, health, money, relationships, and learning can be understood as systems with feedback loops and leverage points."}
            </p>
          </div>
        </div>
      </section>
      <section className="section" id="common-systems-thinking-mistakes">
        <h2>
          {"Common Systems Thinking Mistakes"}
        </h2>
        <div className="cards">
          <div className="info-card">
            <h3>
              {"Fixing Symptoms Only"}
            </h3>
            <p>
              {"Treating only the visible problem may give temporary relief but can leave the deeper cause unchanged."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Ignoring Delays"}
            </h3>
            <p>
              {"Some actions take time to show results. Ignoring delays can cause people to overreact or stop good solutions too early."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Linear Thinking"}
            </h3>
            <p>
              {"Linear thinking assumes one cause creates one effect. Complex systems usually have multiple causes and circular feedback."}
            </p>
          </div>
          <div className="info-card">
            <h3>
              {"Blaming Individuals"}
            </h3>
            <p>
              {"Systems thinking does not ignore responsibility, but it also asks how the system encourages certain behavior."}
            </p>
          </div>
        </div>
      </section>
      <section className="section" id="quick-glossary">
        <h2>
          {"Quick Glossary"}
        </h2>
        <div className="glossary-grid">
          <div className="glossary-item">
            <h3>
              {"System"}
            </h3>
            <p>
              {"A set of connected parts working together."}
            </p>
          </div>
          <div className="glossary-item">
            <h3>
              {"Feedback"}
            </h3>
            <p>
              {"When the result of an action returns to influence future action."}
            </p>
          </div>
          <div className="glossary-item">
            <h3>
              {"Leverage Point"}
            </h3>
            <p>
              {"A small place of change that can produce large system impact."}
            </p>
          </div>
          <div className="glossary-item">
            <h3>
              {"Delay"}
            </h3>
            <p>
              {"The time gap between cause and effect."}
            </p>
          </div>
          <div className="glossary-item">
            <h3>
              {"Emergence"}
            </h3>
            <p>
              {"Behavior of the whole system that arises from interactions among parts."}
            </p>
          </div>
          <div className="glossary-item">
            <h3>
              {"Boundary"}
            </h3>
            <p>
              {"The limit that defines what is inside or outside the system."}
            </p>
          </div>
        </div>
      </section>
      <section id="books" className="section">
        <h2>
          {"Recommended Books"}
        </h2>
        <p>
          {"These books are useful for beginners, students, entrepreneurs, designers, managers, and anyone who wants to understand complexity and decision-making."}
        </p>
        <div className="book-grid">
          <div className="book-card">
            <span className="level">
              {"Beginner"}
            </span>
            <h3>
              {"Thinking in Systems"}
            </h3>
            <p>
              <strong>
                {"Author:"}
              </strong>
              {" Donella H. Meadows"}
            </p>
            <p>
              {"One of the clearest introductions to systems thinking, feedback loops, delays, and leverage points."}
            </p>
            <a href="https://www.bing.com/ck/a?!&amp;&amp;p=f85d927d7f3ffed762be9d0eb4c5b998dd5e268ae396a65d95d71d9ee75e6b3aJmltdHM9MTc3ODI4NDgwMA&amp;ptn=3&amp;ver=2&amp;hsh=4&amp;fclid=0d94124d-cd85-6eba-13f4-0435cc776fc0&amp;psq=thinking+in+systems+pdf&amp;u=a1aHR0cHM6Ly9hcmNoaXZlLm9yZy9kb3dubG9hZC90aGlua2luZ19pbl9zeXN0ZW1zX2FfcHJpbWVyL3RoaW5raW5nX2luX3N5c3RlbXNfYV9wcmltZXIucGRm" target="_blank" className="download-btn">
              {"Read More"}
            </a>
          </div>
          <div className="book-card">
            <span className="level">
              {"Beginner"}
            </span>
            <h3>
              {"The Fifth Discipline"}
            </h3>
            <p>
              <strong>
                {"Author:"}
              </strong>
              {" Peter M. Senge"}
            </p>
            <p>
              {"Explains systems thinking in organizations and learning teams."}
            </p>
            <a href="https://www.bing.com/ck/a?!&amp;&amp;p=ff56f3733790e5853a6e89e9ed8ed3321fdb4910a71198d22a0954390e5ed4a8JmltdHM9MTc3ODI4NDgwMA&amp;ptn=3&amp;ver=2&amp;hsh=4&amp;fclid=0d94124d-cd85-6eba-13f4-0435cc776fc0&amp;psq=the+fifth+discipline+pdf+free&amp;u=a1aHR0cHM6Ly9kbjcyMDAwNS5jYS5hcmNoaXZlLm9yZy8wL2l0ZW1zL3RoZS1maWZ0aC1kaXNjaXBsaW5lL1RoZS1GaWZ0aC1EaXNjaXBsaW5lLnBkZg" target="_blank" className="download-btn">
              {"Read More"}
            </a>
          </div>
          <div className="book-card">
            <span className="level">
              {"Intermediate"}
            </span>
            <h3>
              {"Systems Thinking For Social Change"}
            </h3>
            <p>
              <strong>
                {"Author:"}
              </strong>
              {" David Peter Stroh"}
            </p>
            <p>
              {"Shows how systems thinking can be applied to social problems and policy."}
            </p>
            <a href="https://archive.org/details/systemsthinkingf0000stro" target="_blank" className="download-btn">
              {"Read More"}
            </a>
          </div>
          <div className="book-card">
            <span className="level">
              {"Intermediate"}
            </span>
            <h3>
              {"Business Dynamics"}
            </h3>
            <p>
              <strong>
                {"Author:"}
              </strong>
              {" John D. Sterman"}
            </p>
            <p>
              {"A detailed book on system dynamics, modeling, business feedback loops, and decision-making."}
            </p>
            <a href="https://archive.org/details/businessdynamics0000ster" target="_blank" className="download-btn">
              {"Read More"}
            </a>
          </div>
        </div>
      </section>
      <section className="section" id="mini-quiz">
        <h2>
          {"Mini Quiz"}
        </h2>
        <div className="quiz-box">
          <div className="quiz-item">
            <h3>
              {"1. What is systems thinking?"}
            </h3>
            <p>
              {"Systems thinking is a way of understanding problems by studying the whole system, relationships, feedback loops, patterns, and structures."}
            </p>
          </div>
          <div className="quiz-item">
            <h3>
              {"2. What is a feedback loop?"}
            </h3>
            <p>
              {"A feedback loop happens when the result of an action returns to influence future behavior in the system."}
            </p>
          </div>
          <div className="quiz-item">
            <h3>
              {"3. Why are leverage points important?"}
            </h3>
            <p>
              {"Leverage points are important because small changes in the right place can create large positive effects in a system."}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
