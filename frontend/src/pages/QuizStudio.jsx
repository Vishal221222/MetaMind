import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CircleHelp } from 'lucide-react';
import QuizPlayer from '../components/QuizPlayer.jsx';

const subjects = [
  { id: 'psychology', name: 'Psychology' },
  { id: 'philosophy', name: 'Philosophy' },
  { id: 'economics', name: 'Behavioral Economics' },
  { id: 'gametheory', name: 'Game Theory' },
  { id: 'historiography', name: 'Historiography' },
  { id: 'evolutionary-biology', name: 'Evolutionary Biology' },
  { id: 'anthropology', name: 'Anthropology' },
  { id: 'systems-thinking', name: 'Systems Thinking' },
  { id: 'linguistics', name: 'Linguistics' },
  { id: 'semiotics', name: 'Semiotics' },
  { id: 'ai-ethics', name: 'AI Ethics' },
];

const difficulties = [
  {
    id: 'beginner',
    name: 'Beginner',
    description: 'Recognize ideas and understand basic concepts.',
  },
  {
    id: 'intermediate',
    name: 'Intermediate',
    description: 'Apply concepts to examples and everyday situations.',
  },
  {
    id: 'advanced',
    name: 'Advanced',
    description: 'Compare explanations and reason through tricky scenarios.',
  },
];

export default function QuizStudio() {
  const [subjectId, setSubjectId] = useState('psychology');
  const [difficulty, setDifficulty] = useState('beginner');
  const [questionCount, setQuestionCount] = useState(5);
  const [setup, setSetup] = useState(null);

  function handleSubmit(event) {
    event.preventDefault();

    const selectedSubject = subjects.find(
      (subject) => subject.id === subjectId
    );

    const selectedDifficulty = difficulties.find(
      (item) => item.id === difficulty
    );

    setSetup({
      subjectId,
      difficultyId: difficulty,
      subject: selectedSubject.name,
      difficulty: selectedDifficulty.name,
      questionCount,
    });
  }

  return (
    <section className="shell ai-learning-page">
      <Link className="history-back" to="/learn-with-ai">
        <ArrowLeft size={17} aria-hidden="true" />
        All activities
      </Link>

      <div className="ai-learning-intro">
        <span className="ai-learning-label">
          <CircleHelp size={18} aria-hidden="true" />
          Activity 03
        </span>

        <h1>Find out what you know. Discover what you don’t.</h1>

        <p className="ai-learning-description">
          Pick a subject, choose your challenge, and learn from the
          explanations behind each answer.
        </p>
      </div>

      {!setup && (
        <form className="history-workbench" onSubmit={handleSubmit}>
          <h2>Build your quiz</h2>

          <label className="history-label" htmlFor="quiz-subject">
            What would you like to explore?
          </label>

          <select
            id="quiz-subject"
            className="quiz-select"
            value={subjectId}
            onChange={(event) => setSubjectId(event.target.value)}
          >
            {subjects.map((subject) => (
              <option key={subject.id} value={subject.id}>
                {subject.name}
              </option>
            ))}
          </select>

          <fieldset className="quiz-fieldset">
            <legend>Choose your challenge</legend>

            <div className="quiz-difficulty-grid">
              {difficulties.map((item) => (
                <label className="quiz-choice" key={item.id}>
                  <input
                    type="radio"
                    name="quiz-difficulty"
                    value={item.id}
                    checked={difficulty === item.id}
                    onChange={() => setDifficulty(item.id)}
                  />

                  <span>
                    <strong>{item.name}</strong>
                    <span className="quiz-choice-description">
                      {item.description}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="quiz-fieldset">
            <legend>How many questions?</legend>

            <div className="quiz-count-options">
              {[5, 10].map((count) => (
                <label className="quiz-choice" key={count}>
                  <input
                    type="radio"
                    name="quiz-count"
                    value={count}
                    checked={questionCount === count}
                    onChange={() => setQuestionCount(count)}
                  />
                  <span>{count} questions</span>
                </label>
              ))}
            </div>
          </fieldset>

          <p className="history-hint">
            No timer. Take your time and think through each answer.
          </p>

          <button type="submit" className="history-submit">
            Continue to quiz
          </button>
        </form>
      )}

      {setup && (
        <QuizPlayer
          setup={setup}
          onReset={() => setSetup(null)}
        />
      )}
    </section>
  );
}