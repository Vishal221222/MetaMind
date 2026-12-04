import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Brain } from 'lucide-react';

const examples = [
  'I keep postponing a task even though I want to finish it.',
  'I stay quiet in group conversations but talk freely with close friends.',
  'I often check my phone while trying to study.',
];

function isValidResponse(data) {
  return (
    data &&
    ['explore', 'clarify', 'support'].includes(data.mode) &&
    typeof data.reflection === 'string' &&
    data.reflection.trim().length > 0 &&
    typeof data.clarifying_question === 'string' &&
    typeof data.reflection_exercise === 'string' &&
    Array.isArray(data.missing_context) &&
    data.missing_context.every((item) => typeof item === 'string') &&
    Array.isArray(data.possible_explanations) &&
    data.possible_explanations.every(
      (item) =>
        item &&
        typeof item.concept === 'string' &&
        typeof item.explanation === 'string' &&
        typeof item.limitation === 'string'
    )
  );
}

export default function PsychologyConversation() {
  const [behavior, setBehavior] = useState('');
  const [context, setContext] = useState('');
  const [perspective, setPerspective] = useState('myself');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const controllerRef = useRef(null);
  const resultHeadingRef = useRef(null);
  const contextRef = useRef(null);

  useEffect(() => {
    return () => controllerRef.current?.abort();
  }, []);

  useEffect(() => {
    if (result) resultHeadingRef.current?.focus();
  }, [result]);

  function clearResponse() {
    setResult(null);
    setError('');
  }

  function resetForm() {
    controllerRef.current?.abort();
    controllerRef.current = null;

    setBehavior('');
    setContext('');
    setPerspective('myself');
    setResult(null);
    setError('');
    setLoading(false);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (controllerRef.current) return;

    const cleanedBehavior = behavior.trim();
    const cleanedContext = context.trim();

    if (cleanedBehavior.length < 20 || cleanedBehavior.length > 1500) {
      setError('Please describe the behavior using 20–1500 characters.');
      return;
    }

    if (cleanedContext.length > 1000) {
      setError('Please keep the context within 1000 characters.');
      return;
    }

    const controller = new AbortController();
    controllerRef.current = controller;

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch('/api/learn/psychology', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          perspective,
          behavior: cleanedBehavior,
          context: cleanedContext,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          typeof data?.detail === 'string'
            ? data.detail
            : `The request failed (${response.status}). Please try again.`
        );
      }

      if (!isValidResponse(data)) {
        throw new Error('The response was incomplete. Please try again.');
      }

      if (
        controller.signal.aborted ||
        controllerRef.current !== controller
      ) {
        return;
      }

      setResult(data);
    } catch (requestError) {
      if (
        requestError.name !== 'AbortError' &&
        controllerRef.current === controller
      ) {
        setError(
          requestError instanceof TypeError
            ? 'Could not reach FastAPI. Check that your backend is running.'
            : requestError.message
        );
      }
    } finally {
      if (controllerRef.current === controller) {
        controllerRef.current = null;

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
          <Brain size={18} aria-hidden="true" />
          Activity 04
        </span>

        <h1>Explore the story behind a behavior.</h1>

        <p className="ai-learning-description">
          Describe what you notice and the situation around it.
          Explore possible explanations without jumping to conclusions.
        </p>
      </div>

      <div className="psychology-note">
        <strong>A space for learning and reflection.</strong>
        <p>
          AI responses can be mistaken. This activity cannot diagnose
          conditions or establish another person’s motives.
        </p>
      </div>

      <form className="history-workbench" onSubmit={handleSubmit}>
        <h2>What have you noticed?</h2>

        <fieldset className="debate-position" disabled={loading}>
          <legend>Who is this about?</legend>

          <div className="debate-position-options">
            {[
              { value: 'myself', label: 'My own behavior' },
              { value: 'someone-else', label: 'Someone else’s behavior' },
            ].map((item) => (
              <label className="debate-position-option" key={item.value}>
                <input
                  type="radio"
                  name="psychology-perspective"
                  value={item.value}
                  checked={perspective === item.value}
                  onChange={() => {
                    setPerspective(item.value);
                    clearResponse();
                  }}
                />
                <span>{item.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <p className="history-hint">
          Try an example about yourself, or describe your own situation.
        </p>

        <div className="history-examples">
          {examples.map((example) => (
            <button
              key={example}
              type="button"
              className="history-example"
              aria-pressed={behavior === example}
              disabled={loading}
              onClick={() => {
                setBehavior(example);
                setPerspective('myself');
                setContext('');
                clearResponse();
              }}
            >
              {example}
            </button>
          ))}
        </div>

        <label className="history-label" htmlFor="psychology-behavior">
          Describe the behavior
        </label>

        <textarea
          id="psychology-behavior"
          className="history-input"
          rows={4}
          minLength={20}
          maxLength={1500}
          required
          disabled={loading}
          value={behavior}
          onChange={(event) => {
            setBehavior(event.target.value);
            clearResponse();
          }}
          placeholder="What happens? Describe something you observed."
          aria-describedby="psychology-behavior-help"
        />

        <div className="history-input-footer">
          <span id="psychology-behavior-help">
            Describe what happened rather than labeling the person.
          </span>
          <span>{behavior.length}/1500</span>
        </div>

        <label
          className="history-label psychology-context-label"
          htmlFor="psychology-context"
        >
          Context or additional details — Optional
        </label>

        <textarea
          id="psychology-context"
          ref={contextRef}
          className="history-input"
          rows={4}
          maxLength={1000}
          disabled={loading}
          value={context}
          onChange={(event) => {
            setContext(event.target.value);
            clearResponse();
          }}
          placeholder="When does it happen? What changes in other situations?"
          aria-describedby="psychology-context-help"
        />

        <div className="history-input-footer">
          <span id="psychology-context-help">
            Avoid names and identifying details.
          </span>
          <span>{context.length}/1000</span>
        </div>

        <p className="history-hint">
          Submitting sends this description and context to our AI provider.
          This page does not save them to your account or browser storage.
        </p>

        <div className="psychology-actions">
          <button
            className="history-submit"
            type="submit"
            disabled={loading || behavior.trim().length < 20}
          >
            {loading ? 'Preparing a reflection…' : 'Explore this behavior'}
          </button>

          <button
            className="debate-reset"
            type="button"
            onClick={resetForm}
          >
            Clear this page
          </button>
        </div>
      </form>

      <p className="history-request-status" role="status">
        {loading ? 'Considering your description and its context…' : ''}
      </p>

      {error && (
        <div className="history-error" role="alert">
          <strong>We couldn’t prepare a response.</strong>
          <p>{error}</p>
          <p>Your description is still in the form.</p>
        </div>
      )}

      {result && (
        <section
          className="psychology-results"
          aria-labelledby="psychology-result-heading"
        >
          <div className="history-result-panel">
            <h2
              id="psychology-result-heading"
              ref={resultHeadingRef}
              tabIndex={-1}
            >
              {result.mode === 'support'
                ? 'Support comes first'
                : result.mode === 'clarify'
                  ? 'Let’s understand the situation'
                  : 'A few possibilities to consider'}
            </h2>

            <p>{result.reflection}</p>
          </div>

          {result.mode === 'explore' && (
            <>
              {result.possible_explanations.map((item, index) => (
                <article
                  className="history-result-panel psychology-explanation"
                  key={index}
                >
                  <span className="psychology-possibility-label">
                    Possibility {index + 1} · Not a conclusion
                  </span>

                  <h3>{item.concept}</h3>
                  <p>{item.explanation}</p>

                  <div className="psychology-limitation">
                    <strong>What we cannot conclude</strong>
                    <p>{item.limitation}</p>
                  </div>
                </article>
              ))}

              {result.missing_context.length > 0 && (
                <article className="history-result-panel">
                  <h3>Context that could help</h3>
                  <ul>
                    {result.missing_context.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </article>
              )}

              {result.reflection_exercise.trim() && (
                <article className="history-result-panel">
                  <h3>An optional reflection exercise</h3>
                  <p>{result.reflection_exercise}</p>
                </article>
              )}
            </>
          )}

          <div className="psychology-question">
            <h3>A question to consider</h3>
            <p>{result.clarifying_question}</p>

            <button
              type="button"
              className="debate-reset"
              onClick={() => contextRef.current?.focus()}
            >
              Add context to my description
            </button>

            <p className="history-hint">
              Add your answer to the context field above, then submit
              again for an updated reflection.
            </p>
          </div>
        </section>
      )}
    </section>
  );
}