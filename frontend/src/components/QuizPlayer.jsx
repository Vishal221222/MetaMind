import { useEffect, useRef, useState } from 'react';

const HISTORY_KEY = 'metamind.quiz.recent.v1';

function readHistory() {
  try {
    const stored = JSON.parse(
      localStorage.getItem(HISTORY_KEY) || '[]'
    );

    if (!Array.isArray(stored)) return [];

    return stored
      .filter(
        (question) =>
          typeof question === 'string' &&
          question.length > 0 &&
          question.length <= 700
      )
      .slice(-50);
  } catch {
    return [];
  }
}

function saveHistory(questions) {
  const combined = [
    ...readHistory(),
    ...questions.map((item) => item.question),
  ];

  try {
    localStorage.setItem(
      HISTORY_KEY,
      JSON.stringify([...new Set(combined)].slice(-50))
    );
    return true;
  } catch {
    return false;
  }
}

function validQuiz(data, count) {
  const questions = data?.quiz?.questions;

  return (
    typeof data?.quiz?.title === 'string' &&
    Array.isArray(questions) &&
    questions.length === count &&
    questions.every(
      (item) =>
        item &&
        typeof item.question === 'string' &&
        Array.isArray(item.options) &&
        item.options.length === 4 &&
        item.options.every((option) => typeof option === 'string') &&
        Number.isInteger(item.correct_index) &&
        item.correct_index >= 0 &&
        item.correct_index <= 3 &&
        typeof item.explanation === 'string'
    )
  );
}

export default function QuizPlayer({ setup, onReset }) {
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [current, setCurrent] = useState(0);
  const [finished, setFinished] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const controllerRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    return () => controllerRef.current?.abort();
  }, []);

  useEffect(() => {
    headingRef.current?.focus();
  }, [quiz, current, finished]);

  async function generateQuiz() {
    if (controllerRef.current) return;

    const controller = new AbortController();
    controllerRef.current = controller;

    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/learn/quiz', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          subject_id: setup.subjectId,
          difficulty: setup.difficultyId,
          question_count: setup.questionCount,
          recent_questions: readHistory(),
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          typeof data?.detail === 'string'
            ? data.detail
            : `Quiz generation failed (${response.status}).`
        );
      }

      if (!validQuiz(data, setup.questionCount)) {
        throw new Error('The quiz was incomplete. Please try again.');
      }

      if (controller.signal.aborted) return;

      const saved = saveHistory(data.quiz.questions);

      setNotice(
        saved
          ? ''
          : 'Question history could not be saved in this browser. Future quizzes may repeat questions.'
      );

      setQuiz(data.quiz);
      setAnswers(Array(data.quiz.questions.length).fill(null));
      setCurrent(0);
      setFinished(false);
    } catch (requestError) {
      if (requestError.name !== 'AbortError') {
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

  function chooseAnswer(optionIndex) {
    setAnswers((previous) =>
      previous.map((answer, index) =>
        index === current ? optionIndex : answer
      )
    );
  }

  const question = quiz?.questions[current];
  const answeredCount = answers.filter((answer) => answer !== null).length;
  const allAnswered = Boolean(quiz) && answeredCount === quiz.questions.length;

  const score = quiz
    ? quiz.questions.reduce(
        (total, item, index) =>
          total + (answers[index] === item.correct_index ? 1 : 0),
        0
      )
    : 0;

  return (
    <div className="quiz-player">
      <div className="quiz-session-bar">
        <p>
          <strong>{setup.subject}</strong>
          {' · '}{setup.difficulty}
          {' · '}{setup.questionCount} questions
        </p>

        <button
          type="button"
          className="debate-reset"
          disabled={loading}
          onClick={onReset}
        >
          Change setup
        </button>
      </div>

      {!quiz && (
        <div className="history-workbench">
          <h2>Ready for your quiz?</h2>

          <p className="history-hint">
            Recent questions saved in this browser will be excluded.
            Explanations appear after you finish.
          </p>

          <button
            type="button"
            className="history-submit"
            disabled={loading}
            onClick={generateQuiz}
          >
            {loading ? 'Generating questions…' : 'Generate quiz'}
          </button>
        </div>
      )}

      <p className="history-request-status" role="status">
        {loading ? 'Preparing your questions and checking for repeats…' : ''}
      </p>

      {error && (
        <div className="history-error" role="alert">
          {error}
        </div>
      )}

      {notice && (
        <p className="history-hint" role="status">{notice}</p>
      )}

      {quiz && !finished && (
        <section className="history-workbench">
          <p>
            Question {current + 1} of {quiz.questions.length}
            {' · '}{answeredCount} answered
          </p>

          <h2 id="current-question" ref={headingRef} tabIndex={-1}>
            {question.question}
          </h2>

          <fieldset
            className="quiz-answer-options"
            aria-labelledby="current-question"
          >
            {question.options.map((option, index) => (
              <label
                className="quiz-choice"
                key={`${current}-${index}`}
              >
                <input
                  type="radio"
                  name={`question-${current}`}
                  checked={answers[current] === index}
                  onChange={() => chooseAnswer(index)}
                />
                <span>{option}</span>
              </label>
            ))}
          </fieldset>

          <div className="quiz-navigation">
            <button
              type="button"
              className="debate-reset"
              disabled={current === 0}
              onClick={() => setCurrent((value) => value - 1)}
            >
              Previous
            </button>

            {current < quiz.questions.length - 1 ? (
              <button
                type="button"
                className="history-submit"
                onClick={() => setCurrent((value) => value + 1)}
              >
                Next question
              </button>
            ) : (
              <button
                type="button"
                className="history-submit"
                disabled={!allAnswered}
                onClick={() => {
                  if (allAnswered) setFinished(true);
                }}
              >
                Finish quiz
              </button>
            )}
          </div>

          {current === quiz.questions.length - 1 && !allAnswered && (
            <p className="history-hint">
              Answer every question before finishing. Use Previous
              to return to any unanswered questions.
            </p>
          )}
        </section>
      )}

      {quiz && finished && (
        <section>
          <div className="history-selection">
            <h2 ref={headingRef} tabIndex={-1}>
              Your score: {score} / {quiz.questions.length}
            </h2>
            <p>{quiz.title}</p>
            <p className="history-hint">
              Review the explanations below. AI-generated answers may
              contain mistakes.
            </p>
          </div>

          {quiz.questions.map((item, index) => {
            const correct = answers[index] === item.correct_index;

            return (
              <article className="history-workbench" key={index}>
                <p>
                  <strong>{correct ? 'Correct' : 'Needs review'}</strong>
                </p>

                <h3>{index + 1}. {item.question}</h3>

                <p>
                  <strong>Your answer:</strong>{' '}
                  {item.options[answers[index]]}
                </p>

                {!correct && (
                  <p>
                    <strong>Correct answer:</strong>{' '}
                    {item.options[item.correct_index]}
                  </p>
                )}

                <p>{item.explanation}</p>
              </article>
            );
          })}

          <button
            type="button"
            className="history-submit"
            disabled={loading}
            onClick={generateQuiz}
          >
            {loading ? 'Generating…' : 'Generate a fresh quiz'}
          </button>
        </section>
      )}
    </div>
  );
}