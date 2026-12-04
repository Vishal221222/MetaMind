import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, History } from 'lucide-react';

const examples = [
  'What if the printing press had appeared 500 years earlier?',
  'What if the Library of Alexandria had survived?',
  'What if the internet had been invented in the 1920s?',
];

export default function AlternateHistory() {
  const [scenario, setScenario] = useState('');
  const [submittedScenario, setSubmittedScenario] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const requestController = useRef(null);
  const resultHeading = useRef(null);

  // Cancel the browser request if the user leaves this page.
  useEffect(() => {
    return () => requestController.current?.abort();
  }, []);

  // Move keyboard focus to the new result after it appears.
  useEffect(() => {
    if (result) resultHeading.current?.focus();
  }, [result]);

  function updateScenario(value) {
    setScenario(value);
    setError('');
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const question = scenario.trim();

    if (loading) return;

    if (question.length < 10) {
      setError('Please write a question with at least 10 characters.');
      return;
    }

    const controller = new AbortController();
    requestController.current = controller;

    setLoading(true);
    setError('');
    setResult(null);
    setSubmittedScenario(question);

    try {
      const response = await fetch('/api/learn/alternate-history', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ scenario: question }),
        signal: controller.signal,
      });

      // A proxy or server error may return HTML rather than JSON.
      const data = await response.json().catch(() => null);

      if (!response.ok) {
        const message =
          typeof data?.detail === 'string'
            ? data.detail
            : `The request failed (${response.status}). Please try again.`;

        throw new Error(message);
      }

      if (
        !data ||
        data.accepted !== true ||
        typeof data.title !== 'string' ||
        typeof data.historical_background !== 'string' ||
        typeof data.turning_point !== 'string' ||
        !Array.isArray(data.assumptions) ||
        !data.assumptions.every((item) => typeof item === 'string') ||
        !Array.isArray(data.uncertainties) ||
        !data.uncertainties.every((item) => typeof item === 'string') ||
        !Array.isArray(data.timeline) ||
        data.timeline.length < 3 ||
        !data.timeline.every(
          (item) =>
            item &&
            typeof item.period === 'string' &&
            typeof item.title === 'string' &&
            typeof item.description === 'string'
        )
      ) {
        throw new Error(
          'The response was incomplete. Please generate the timeline again.'
        );
      }

      setResult(data);
    } catch (requestError) {
      if (requestError.name !== 'AbortError') {
        setError(
          requestError instanceof TypeError
            ? 'Could not reach the server. Check that your backend is running.'
            : requestError.message
        );
      }
    } finally {
      if (requestController.current === controller) {
        requestController.current = null;

        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }
  }

  return (
    <section className="shell ai-learning-page">
      <Link className="history-back" to="/learn-with-ai">
        <ArrowLeft size={17} aria-hidden="true" />
        All activities
      </Link>

      <div className="ai-learning-intro">
        <span className="ai-learning-label">
          <History size={18} aria-hidden="true" />
          Activity 01
        </span>

        <h1>History took one path. Imagine another.</h1>

        <p className="ai-learning-description">
          Change a moment in the past and explore what might follow.
          Compare historical background with an imagined chain of events.
        </p>
      </div>

      <form className="history-workbench" onSubmit={handleSubmit}>
        <h2>Choose your turning point</h2>

        <p className="history-hint">
          Pick an example or write your own “What if?” question.
        </p>

        <div className="history-examples">
          {examples.map((example) => (
            <button
              key={example}
              type="button"
              className="history-example"
              aria-pressed={scenario === example}
              disabled={loading}
              onClick={() => updateScenario(example)}
            >
              {example}
            </button>
          ))}
        </div>

        <label className="history-label" htmlFor="history-scenario">
          Your alternate-history question
        </label>

        <textarea
          id="history-scenario"
          className="history-input"
          value={scenario}
          onChange={(event) => updateScenario(event.target.value)}
          placeholder="What if..."
          rows={4}
          minLength={10}
          maxLength={600}
          required
          disabled={loading}
          aria-describedby="history-input-help"
        />

        <div className="history-input-footer">
          <span id="history-input-help">
            Choose one event and describe what changes.
          </span>
          <span>{scenario.length}/600</span>
        </div>

        <button
          className="history-submit"
          type="submit"
          disabled={loading || scenario.trim().length < 10}
        >
          {loading ? 'Exploring possibilities…' : 'Explore this timeline'}
        </button>
      </form>

      <p className="history-request-status" role="status">
        {loading
          ? 'Building your alternate timeline. This may take a little time.'
          : ''}
      </p>

      {error && (
        <div className="history-error" role="alert">
          <strong>We couldn’t create this timeline.</strong>
          <p>{error}</p>
        </div>
      )}

      {result && (
        <section
          className="history-results"
          aria-labelledby="history-result-heading"
        >
          <p className="history-result-label">Your alternate timeline</p>

          <h2
            id="history-result-heading"
            ref={resultHeading}
            tabIndex={-1}
          >
            {result.title}
          </h2>

          <p className="history-submitted-question">
            {submittedScenario}
          </p>

          <p className="history-disclaimer">
            This is an AI-generated thought experiment. Historical
            background is unverified; timeline events are fictional
            possibilities, not predictions.
          </p>

          <div className="history-context-grid">
            <article className="history-result-panel">
              <span className="history-panel-label">
                Historical background · Unverified
              </span>
              <h3>Before the change</h3>
              <p>{result.historical_background}</p>
            </article>

            <article className="history-result-panel history-change-panel">
              <span className="history-panel-label">
                Imagined change
              </span>
              <h3>The turning point</h3>
              <p>{result.turning_point}</p>
            </article>
          </div>

          <article className="history-result-panel">
            <h3>Assumptions behind this scenario</h3>
            <ul>
              {result.assumptions.map((assumption, index) => (
                <li key={index}>{assumption}</li>
              ))}
            </ul>
          </article>

          <h3 className="history-timeline-heading">
            One possible chain of events
          </h3>

          <ol className="history-timeline">
            {result.timeline.map((event, index) => (
              <li className="history-timeline-item" key={index}>
                <span className="history-step-number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <article className="history-event">
                  <p className="history-event-period">{event.period}</p>
                  <h4>{event.title}</h4>
                  <p>{event.description}</p>
                  <span className="history-fiction-label">
                    Speculative outcome
                  </span>
                </article>
              </li>
            ))}
          </ol>

          <article className="history-result-panel">
            <h3>Where the story could change</h3>
            <ul>
              {result.uncertainties.map((uncertainty, index) => (
                <li key={index}>{uncertainty}</li>
              ))}
            </ul>
          </article>
        </section>
      )}
    </section>
  );
}