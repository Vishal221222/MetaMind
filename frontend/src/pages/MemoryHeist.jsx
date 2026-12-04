import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Fingerprint } from 'lucide-react';

const CONFIDENCE = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
};

function validCase(data) {
  return (
    data &&
    typeof data.title === 'string' &&
    typeof data.scene === 'string' &&
    Array.isArray(data.questions) &&
    data.questions.length === 4 &&
    new Set(data.questions.map((question) => question.id)).size === 4 &&
    data.questions.every(
      (question) =>
        typeof question.id === 'string' &&
        typeof question.prompt === 'string' &&
        typeof question.evidence === 'string' &&
        Array.isArray(question.options) &&
        question.options.length === 4 &&
        question.options.every((option) => typeof option === 'string') &&
        Number.isInteger(question.correct_index) &&
        question.correct_index >= 0 &&
        question.correct_index < 4
    ) &&
    Array.isArray(data.witnesses) &&
    data.witnesses.length === 3 &&
    data.witnesses.every(
      (witness) =>
        typeof witness.name === 'string' &&
        typeof witness.statement === 'string' &&
        typeof witness.correction === 'string' &&
        typeof witness.suggested_answer === 'string' &&
        typeof witness.misleading === 'boolean' &&
        data.questions.some(
          (question) => question.id === witness.question_id
        )
    )
  );
}

function completeAnswers(questions, answers) {
  return questions.every(
    (question) =>
      Number.isInteger(answers[question.id]?.choice) &&
      Boolean(answers[question.id]?.confidence)
  );
}

function RecallForm({ questions, answers, onChange, onSubmit, label }) {
  const ready = completeAnswers(questions, answers);

  return (
    <form onSubmit={(event) => {
      event.preventDefault();
      if (ready) onSubmit();
    }}>
      {questions.map((question, index) => (
        <fieldset className="memory-question" key={question.id}>
          <legend>{index + 1}. {question.prompt}</legend>

          <div className="memory-options">
            {question.options.map((option, optionIndex) => (
              <label className="quiz-choice" key={option}>
                <input
                  type="radio"
                  name={question.id}
                  checked={answers[question.id]?.choice === optionIndex}
                  onChange={() => onChange(question.id, {
                    ...answers[question.id],
                    choice: optionIndex,
                  })}
                />
                <span>{option}</span>
              </label>
            ))}
          </div>

          <label
            className="history-label"
            htmlFor={`confidence-${question.id}`}
          >
            How confident are you?
          </label>

          <select
            id={`confidence-${question.id}`}
            className="quiz-select"
            value={answers[question.id]?.confidence || ''}
            required
            onChange={(event) => onChange(question.id, {
              ...answers[question.id],
              confidence: event.target.value,
            })}
          >
            <option value="" disabled>Choose confidence</option>
            {Object.entries(CONFIDENCE).map(([value, text]) => (
              <option value={value} key={value}>{text}</option>
            ))}
          </select>
        </fieldset>
      ))}

      <p className="history-hint">
        Select an answer and confidence level for every question.
      </p>

      <button
        type="submit"
        className="history-submit"
        disabled={!ready}
      >
        {label}
      </button>
    </form>
  );
}

export default function MemoryHeist() {
  const [stage, setStage] = useState('intro');
  const [caseData, setCaseData] = useState(null);
  const [before, setBefore] = useState({});
  const [after, setAfter] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const controllerRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    return () => controllerRef.current?.abort();
  }, []);

  useEffect(() => {
    headingRef.current?.focus();
  }, [stage]);

  async function begin() {
    if (controllerRef.current) return;

    const controller = new AbortController();
    controllerRef.current = controller;

    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/learn/memory-heist', {
        method: 'POST',
        signal: controller.signal,
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          typeof data?.detail === 'string'
            ? data.detail
            : `Could not create the activity (${response.status}).`
        );
      }

      if (!validCase(data)) {
        throw new Error('The activity was incomplete. Please try again.');
      }

      if (controller.signal.aborted) return;

      setCaseData(data);
      setBefore({});
      setAfter({});
      setStage('observe');
    } catch (requestError) {
      if (requestError.name !== 'AbortError') {
        setError(
          requestError instanceof TypeError
            ? 'Could not reach FastAPI. Check that it is running.'
            : requestError.message
        );
      }
    } finally {
      if (controllerRef.current === controller) {
        controllerRef.current = null;
        if (!controller.signal.aborted) setLoading(false);
      }
    }
  }

  function updateAnswer(setter, id, value) {
    setter((previous) => ({ ...previous, [id]: value }));
  }

  const questions = caseData?.questions || [];

  const score = (answers) => questions.reduce(
    (total, question) =>
      total + (
        answers[question.id]?.choice === question.correct_index ? 1 : 0
      ),
    0
  );

  const changedCount = questions.filter(
    (question) =>
      before[question.id]?.choice !== after[question.id]?.choice
  ).length;

  const titles = {
    intro: 'Can you keep track of what you actually saw?',
    observe: 'Look closely. Take your time.',
    baseline: 'What do you remember?',
    witnesses: 'Three witnesses. Different accounts.',
    recall: 'Reconstruct the original scene.',
    reveal: 'Open the evidence file.',
  };

  return (
    <section className="shell ai-learning-page">
      <Link className="history-back" to="/learn-with-ai">
        <ArrowLeft size={17} aria-hidden="true" />
        All activities
      </Link>

      <div className="ai-learning-intro">
        <span className="ai-learning-label">
          <Fingerprint size={18} aria-hidden="true" />
          Activity 06 · The Memory Heist
        </span>

        <h1 ref={headingRef} tabIndex={-1}>
          {titles[stage]}
        </h1>
      </div>

      {stage === 'intro' && (
        <div className="history-workbench">
          <h2>A fictional observation challenge</h2>

          <p className="history-hint">
            Read a scene, record your recollection, then hear three
            witness accounts. Some accounts deliberately contain
            inaccurate details. Finally, compare your answers with
            the original evidence.
          </p>

          <p className="history-hint">
            There is no timer. This is an educational game, not a
            psychological test or a measure of your memory ability.
            Your answers are not sent to the AI.
          </p>

          <button
            type="button"
            className="history-submit"
            disabled={loading}
            onClick={begin}
          >
            {loading ? 'Preparing the scene…' : 'I understand — begin'}
          </button>
        </div>
      )}

      {stage === 'observe' && (
        <div className="history-workbench">
          <span className="memory-label">Original scene</span>
          <p className="memory-scene">{caseData.scene}</p>

          <p className="history-hint">
            Read at your own pace. The scene will be hidden during
            the next stages.
          </p>

          <button
            type="button"
            className="history-submit"
            onClick={() => setStage('baseline')}
          >
            Hide scene and continue
          </button>
        </div>
      )}

      {stage === 'baseline' && (
        <div className="history-workbench">
          <p className="history-hint">
            Record your first recollection before hearing the witnesses.
          </p>

          <RecallForm
            questions={questions}
            answers={before}
            onChange={(id, value) => updateAnswer(setBefore, id, value)}
            onSubmit={() => setStage('witnesses')}
            label="Save answers and hear witnesses"
          />
        </div>
      )}

      {stage === 'witnesses' && (
        <div className="memory-stack">
          <p className="history-hint">
            These are fictional accounts. Consider them carefully;
            some details conflict with the original scene.
          </p>

          {caseData.witnesses.map((witness) => (
            <article className="memory-witness" key={witness.name}>
              <span className="memory-label">{witness.name}</span>
              <p>“{witness.statement}”</p>
            </article>
          ))}

          <button
            type="button"
            className="history-submit"
            onClick={() => setStage('recall')}
          >
            Hide accounts and answer again
          </button>
        </div>
      )}

      {stage === 'recall' && (
        <div className="history-workbench">
          <p className="history-hint">
            Answer about the original scene, not what the witnesses
            claimed. Your first answers remain hidden until the reveal.
          </p>

          <RecallForm
            questions={questions}
            answers={after}
            onChange={(id, value) => updateAnswer(setAfter, id, value)}
            onSubmit={() => setStage('reveal')}
            label="Reveal the evidence"
          />
        </div>
      )}

      {stage === 'reveal' && (
        <div className="memory-stack">
          <div className="memory-summary">
            <div>
              <span>Before the accounts</span>
              <strong>{score(before)} / {questions.length}</strong>
            </div>
            <div>
              <span>After the accounts</span>
              <strong>{score(after)} / {questions.length}</strong>
            </div>
            <div>
              <span>Answers changed</span>
              <strong>{changedCount}</strong>
            </div>
          </div>

          <div className="history-result-panel">
            <h2>The original scene</h2>
            <p>{caseData.scene}</p>
          </div>

          {questions.map((question) => {
            const first = before[question.id];
            const final = after[question.id];
            const correct = question.options[question.correct_index];

            const misleadingAccount = caseData.witnesses.find(
              (witness) =>
                witness.misleading &&
                witness.question_id === question.id
            );

            const adoptedSuggestion =
              misleadingAccount &&
              question.options[final.choice] ===
                misleadingAccount.suggested_answer &&
              question.options[first.choice] !==
                misleadingAccount.suggested_answer;

            return (
              <article
                className="history-result-panel"
                key={question.id}
              >
                <h3>{question.prompt}</h3>
                <p>
                  <strong>First answer:</strong>{' '}
                  {question.options[first.choice]}
                  {' · '}{CONFIDENCE[first.confidence]} confidence
                </p>
                <p>
                  <strong>Final answer:</strong>{' '}
                  {question.options[final.choice]}
                  {' · '}{CONFIDENCE[final.confidence]} confidence
                </p>
                <p><strong>Correct answer:</strong> {correct}</p>

                <blockquote className="memory-evidence">
                  {question.evidence}
                </blockquote>

                {adoptedSuggestion && (
                  <p className="memory-observation">
                    Your final answer changed to the detail suggested
                    by {misleadingAccount.name}. This pattern alone
                    does not establish why you changed it.
                  </p>
                )}
              </article>
            );
          })}

          <div className="history-result-panel">
            <h2>What the witnesses changed</h2>
            {caseData.witnesses.map((witness) => (
              <div className="memory-account-review" key={witness.name}>
                <h3>
                  {witness.name}
                  {' · '}
                  {witness.misleading ? 'Deliberately inaccurate' : 'Accurate'}
                </h3>
                <p>{witness.correction}</p>
              </div>
            ))}
          </div>

          <div className="history-selection">
            <h2>Reflect on your reasoning</h2>
            <p>
              Which answers changed? Did your confidence change with
              them? Did you rely on the scene, a witness, or a guess?
            </p>
            <p className="history-hint">
              This small fictional exercise cannot establish a
              psychological effect or assess your memory. The answer
              comparison describes only this round.
            </p>

            <button
              type="button"
              className="history-submit"
              disabled={loading}
              onClick={begin}
            >
              {loading ? 'Preparing…' : 'Play another round'}
            </button>
          </div>
        </div>
      )}

      <p className="history-request-status" role="status">
        {loading ? 'Preparing a fictional scene…' : ''}
      </p>

      {error && (
        <div className="history-error" role="alert">{error}</div>
      )}

      <p className="history-hint">
        Leaving or refreshing clears this round. Fictional details
        can repeat between rounds.
      </p>
    </section>
  );
}