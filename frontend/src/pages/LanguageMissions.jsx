import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Languages } from 'lucide-react';

const STORAGE_KEY = 'metamind.language.progress.v1';

const LANGUAGES = [
  { id: 'spanish', name: 'Spanish', greeting: 'Hola' },
  { id: 'french', name: 'French', greeting: 'Bonjour' },
  { id: 'german', name: 'German', greeting: 'Hallo' },
  { id: 'hindi', name: 'Hindi', greeting: 'नमस्ते' },
  { id: 'japanese', name: 'Japanese', greeting: 'こんにちは' },
];

const UNITS = [
  {
    id: 'greetings',
    name: 'First words',
    description: 'Greetings, goodbyes, and polite expressions.',
  },
  {
    id: 'introductions',
    name: 'Meet someone',
    description: 'Names and simple introductions.',
  },
  {
    id: 'everyday',
    name: 'Everyday moments',
    description: 'Simple requests for food, water, and directions.',
  },
];

const VALID_KEYS = new Set(
  LANGUAGES.flatMap((language) =>
    UNITS.map((unit) => `${language.id}:${unit.id}`)
  )
);

function readProgress() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');

    return Array.isArray(data)
      ? [...new Set(data.filter((key) => VALID_KEYS.has(key)))]
      : [];
  } catch {
    return [];
  }
}

function validLesson(data) {
  return (
    data?.lesson &&
    typeof data.lesson.title === 'string' &&
    typeof data.lesson.learning_tip === 'string' &&
    Array.isArray(data.lesson.exercises) &&
    data.lesson.exercises.length === 5 &&
    data.lesson.exercises.every(
      (item) =>
        item &&
        ['meaning', 'translation', 'complete'].includes(item.kind) &&
        typeof item.prompt === 'string' &&
        typeof item.explanation === 'string' &&
        Array.isArray(item.options) &&
        item.options.length === 4 &&
        item.options.every((option) => typeof option === 'string') &&
        Number.isInteger(item.correct_index) &&
        item.correct_index >= 0 &&
        item.correct_index <= 3
    )
  );
}

export default function LanguageMissions() {
  const [language, setLanguage] = useState('spanish');
  const [completed, setCompleted] = useState(readProgress);
  const [session, setSession] = useState(null);
  const [screen, setScreen] = useState('path');
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [rejected, setRejected] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const [hearts, setHearts] = useState(3);
  const [firstTryCount, setFirstTryCount] = useState(0);
  const [earnedXp, setEarnedXp] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [saveError, setSaveError] = useState('');

  const controllerRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    return () => controllerRef.current?.abort();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
      setSaveError('');
    } catch {
      setSaveError('Progress could not be saved in this browser.');
    }
  }, [completed]);

  useEffect(() => {
    headingRef.current?.focus();
  }, [screen, index]);

  const languageInfo = LANGUAGES.find((item) => item.id === language);
  const question = session?.lesson.exercises[index];
  const totalXp = completed.length * 30;

  async function startUnit(unit) {
    if (controllerRef.current) return;

    const controller = new AbortController();
    controllerRef.current = controller;

    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/learn/language-missions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({ language, unit: unit.id }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          typeof data?.detail === 'string'
            ? data.detail
            : `Lesson generation failed (${response.status}).`
        );
      }

      if (
        !validLesson(data) ||
        data.language !== language ||
        data.unit !== unit.id
      ) {
        throw new Error('The lesson was incomplete. Please try again.');
      }

      if (controller.signal.aborted) return;

      setSession({
        language,
        unit: unit.id,
        lesson: data.lesson,
      });

      resetAnswers();
      setScreen('learn');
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

  function resetAnswers() {
    setIndex(0);
    setSelected(null);
    setRejected([]);
    setFeedback(null);
    setHearts(3);
    setFirstTryCount(0);
    setEarnedXp(0);
  }

  function checkAnswer() {
    if (selected === null || feedback || hearts <= 0) return;

    if (selected === question.correct_index) {
      if (rejected.length === 0) {
        setFirstTryCount((value) => value + 1);
      }
      setFeedback('correct');
    } else {
      setRejected((previous) => [...previous, selected]);
      setHearts((value) => value - 1);
      setFeedback('incorrect');
    }
  }

  function continueLesson() {
    if (feedback !== 'correct') return;

    if (index === session.lesson.exercises.length - 1) {
      const key = `${session.language}:${session.unit}`;
      const isNew = !completed.includes(key);

      setEarnedXp(isNew ? 30 : 0);

      if (isNew) {
        setCompleted((previous) =>
          previous.includes(key) ? previous : [...previous, key]
        );
      }

      setScreen('complete');
      return;
    }

    setIndex((value) => value + 1);
    setSelected(null);
    setRejected([]);
    setFeedback(null);
  }

  function backToPath() {
    setScreen('path');
    setSession(null);
    setError('');
  }

  return (
    <section className="shell ai-learning-page">
      <Link className="history-back" to="/learn-with-ai">
        <ArrowLeft size={17} aria-hidden="true" />
        All activities
      </Link>

      <div className="ai-learning-intro">
        <span className="ai-learning-label">
          <Languages size={18} aria-hidden="true" />
          Activity 08
        </span>

        <h1>Small lessons. New ways to connect.</h1>

        <p className="ai-learning-description">
          Learn everyday words and phrases through short,
          interactive language missions.
        </p>
      </div>

      <div className="mission-stats">
        <span><strong>{totalXp}</strong> XP</span>
        <span><strong>{completed.length}</strong> lessons completed</span>
      </div>

      {saveError && <p role="status">{saveError}</p>}

      {screen === 'path' && (
        <>
          <div className="mission-languages">
            {LANGUAGES.map((item) => (
              <button
                key={item.id}
                type="button"
                className="mission-language"
                aria-pressed={language === item.id}
                disabled={loading}
                onClick={() => {
                  setLanguage(item.id);
                  setError('');
                }}
              >
                <strong>{item.greeting}</strong>
                <span>{item.name}</span>
              </button>
            ))}
          </div>

          <h2 className="mission-path-heading" ref={headingRef} tabIndex={-1}>
            Your {languageInfo.name} path
          </h2>

          <div className="mission-path">
            {UNITS.map((unit, unitIndex) => {
              const key = `${language}:${unit.id}`;
              const done = completed.includes(key);
              const unlocked =
                unitIndex === 0 ||
                completed.includes(`${language}:${UNITS[unitIndex - 1].id}`);

              return (
                <article className="mission-unit" key={unit.id}>
                  <span className="mission-node" aria-hidden="true">
                    {done ? '✓' : unitIndex + 1}
                  </span>

                  <div>
                    <h3>{unit.name}</h3>
                    <p>{unit.description}</p>
                    <button
                      type="button"
                      className="history-submit"
                      disabled={loading || !unlocked}
                      onClick={() => startUnit(unit)}
                    >
                      {!unlocked
                        ? 'Complete the previous lesson'
                        : done
                          ? 'Practice again'
                          : 'Start lesson'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}

      <p className="history-request-status" role="status">
        {loading ? 'Preparing your language lesson…' : ''}
      </p>

      {error && <div className="history-error" role="alert">{error}</div>}

      {screen === 'learn' && session && (
        <section className="history-workbench">
          <span className="memory-label">Learn before you play</span>
          <h2 ref={headingRef} tabIndex={-1}>{session.lesson.title}</h2>
          <p className="mission-tip">{session.lesson.learning_tip}</p>

          <div className="mission-actions">
            <button
              type="button"
              className="history-submit"
              onClick={() => setScreen('exercise')}
            >
              Begin exercises
            </button>
            <button
              type="button"
              className="debate-reset"
              onClick={backToPath}
            >
              Back to path
            </button>
          </div>
        </section>
      )}

      {screen === 'exercise' && question && (
        <section className="history-workbench">
          <div className="mission-exercise-top">
            <span>Exercise {index + 1} of 5</span>
            <span aria-label={`${hearts} hearts remaining`}>
              <span aria-hidden="true">{'♥'.repeat(hearts)}{'♡'.repeat(3 - hearts)}</span>
            </span>
          </div>

          <progress
            className="mission-progress"
            max={5}
            value={index + (feedback === 'correct' ? 1 : 0)}
            aria-label="Exercises completed"
          />

          <h2 id="mission-question" ref={headingRef} tabIndex={-1}>
            {question.prompt}
          </h2>

          <fieldset
            className="mission-options"
            aria-labelledby="mission-question"
            disabled={Boolean(feedback) || hearts === 0}
          >
            {question.options.map((option, optionIndex) => (
              <label className="quiz-choice" key={optionIndex}>
                <input
                  type="radio"
                  name={`mission-question-${index}`}
                  checked={selected === optionIndex}
                  disabled={rejected.includes(optionIndex)}
                  onChange={() => setSelected(optionIndex)}
                />
                <span>{option}</span>
              </label>
            ))}
          </fieldset>

          {!feedback && (
            <button
              type="button"
              className="history-submit"
              disabled={selected === null}
              onClick={checkAnswer}
            >
              Check answer
            </button>
          )}

          {feedback && (
            <div
              className={`mission-feedback ${
                feedback === 'correct' ? 'is-correct' : 'is-incorrect'
              }`}
              role="status"
            >
              <h3>
                {feedback === 'correct'
                  ? 'You got it!'
                  : hearts > 0
                    ? 'Not quite. Give it another try.'
                    : 'Time to review and restart.'}
              </h3>

              {(feedback === 'correct' || hearts === 0) && (
                <>
                  <p>
                    <strong>Answer:</strong>{' '}
                    {question.options[question.correct_index]}
                  </p>
                  <p>{question.explanation}</p>
                </>
              )}
            </div>
          )}

          {feedback === 'correct' && (
            <button
              type="button"
              className="history-submit"
              onClick={continueLesson}
            >
              {index === 4 ? 'Finish lesson' : 'Continue'}
            </button>
          )}

          {feedback === 'incorrect' && hearts > 0 && (
            <button
              type="button"
              className="history-submit"
              onClick={() => {
                setSelected(null);
                setFeedback(null);
              }}
            >
              Try another answer
            </button>
          )}

          {hearts === 0 && (
            <button
              type="button"
              className="history-submit"
              onClick={() => {
                resetAnswers();
                setScreen('learn');
              }}
            >
              Review and retry this lesson
            </button>
          )}

          <details className="mission-help">
            <summary>Review the learning tip</summary>
            <p>{session.lesson.learning_tip}</p>
          </details>

          <button
            type="button"
            className="debate-reset"
            onClick={backToPath}
          >
            Leave lesson
          </button>
        </section>
      )}

      {screen === 'complete' && (
        <section className="history-selection">
          <h2 ref={headingRef} tabIndex={-1}>Lesson complete!</h2>
          <p className="mission-earned">+{earnedXp} XP</p>
          <p>{firstTryCount} of 5 exercises correct on the first attempt.</p>
          <p className="history-hint">
            {earnedXp
              ? 'Your progress is recorded. Continue along your learning path.'
              : 'Practice completed. XP is awarded once per lesson.'}
          </p>
          <button
            type="button"
            className="history-submit"
            onClick={backToPath}
          >
            Return to learning path
          </button>
        </section>
      )}

      <p className="history-hint mission-disclaimer">
        AI-generated introductory practice; translations may contain
        mistakes. Progress is saved in this browser. XP records lesson
        completion, not language proficiency.
      </p>
    </section>
  );
}