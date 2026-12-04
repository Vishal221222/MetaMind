import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Pencil } from 'lucide-react';

const STORAGE_KEY = 'metamind.language.workshop.v1';

function starterLanguage() {
  return {
    name: 'Luma',
    grammar:
      'Use subject–verb–object order. Words never change their spelling. ' +
      'Adjectives come after nouns. Sentences describe the present.',
    vocabulary: [
      { word: 'mi', meaning: 'I / me' },
      { word: 'tu', meaning: 'you' },
      { word: 'soma', meaning: 'learn' },
      { word: 'luma', meaning: 'language' },
      { word: 'navi', meaning: 'like' },
      { word: 'pako', meaning: 'book' },
    ],
  };
}

function validWorkshop(data) {
  return (
    data &&
    typeof data.name === 'string' &&
    data.name.length <= 60 &&
    typeof data.grammar === 'string' &&
    data.grammar.length <= 1000 &&
    Array.isArray(data.vocabulary) &&
    data.vocabulary.length <= 40 &&
    data.vocabulary.every(
      (item) =>
        item &&
        typeof item.word === 'string' &&
        item.word.length > 0 &&
        item.word.length <= 30 &&
        typeof item.meaning === 'string' &&
        item.meaning.length > 0 &&
        item.meaning.length <= 120
    ) &&
    new Set(
      data.vocabulary.map((item) => item.word.toLowerCase())
    ).size === data.vocabulary.length
  );
}

function loadWorkshop() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return validWorkshop(stored) ? stored : starterLanguage();
  } catch {
    return starterLanguage();
  }
}

function validResult(data) {
  return (
    data &&
    ['ready', 'needs_words', 'needs_clarification'].includes(data.status) &&
    typeof data.sentence === 'string' &&
    typeof data.english_meaning === 'string' &&
    typeof data.explanation === 'string' &&
    Array.isArray(data.missing_meanings) &&
    data.missing_meanings.every((item) => typeof item === 'string') &&
    Array.isArray(data.used_words) &&
    data.used_words.every(
      (item) =>
        item &&
        typeof item.word === 'string' &&
        typeof item.meaning === 'string'
    )
  );
}

export default function InventLanguage() {
  const [workshop, setWorkshop] = useState(loadWorkshop);
  const [newWord, setNewWord] = useState('');
  const [newMeaning, setNewMeaning] = useState('');
  const [dictionaryError, setDictionaryError] = useState('');
  const [message, setMessage] = useState('I learn language');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [storageError, setStorageError] = useState('');

  const controllerRef = useRef(null);
  const resultHeadingRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(workshop));
      setStorageError('');
    } catch {
      setStorageError(
        'This browser could not save your language. Changes may be lost when you leave.'
      );
    }
  }, [workshop]);

  useEffect(() => {
    return () => controllerRef.current?.abort();
  }, []);

  useEffect(() => {
    if (result) resultHeadingRef.current?.focus();
  }, [result]);

  function updateWorkshop(changes) {
    setWorkshop((previous) => ({ ...previous, ...changes }));
    setResult(null);
    setError('');
  }

  function addWord(event) {
    event.preventDefault();

    const word = newWord.trim();
    const meaning = newMeaning.trim();

    if (!word || !meaning) {
      setDictionaryError('Enter both a word and its meaning.');
      return;
    }

    if (workshop.vocabulary.length >= 40) {
      setDictionaryError('This workshop supports up to 40 words.');
      return;
    }

    if (
      workshop.vocabulary.some(
        (item) => item.word.toLowerCase() === word.toLowerCase()
      )
    ) {
      setDictionaryError('That word already exists. Edit its meaning below.');
      return;
    }

    updateWorkshop({
      vocabulary: [...workshop.vocabulary, { word, meaning }],
    });

    setNewWord('');
    setNewMeaning('');
    setDictionaryError('');
  }

  function changeMeaning(index, meaning) {
    updateWorkshop({
      vocabulary: workshop.vocabulary.map((item, itemIndex) =>
        itemIndex === index ? { ...item, meaning } : item
      ),
    });
  }

  function removeWord(index) {
    updateWorkshop({
      vocabulary: workshop.vocabulary.filter(
        (_, itemIndex) => itemIndex !== index
      ),
    });
    setDictionaryError('');
  }

  const canTest =
    workshop.name.trim().length > 0 &&
    workshop.grammar.trim().length > 0 &&
    workshop.vocabulary.length >= 3 &&
    workshop.vocabulary.every((item) => item.meaning.trim().length > 0) &&
    message.trim().length >= 3;

  async function testLanguage(event) {
    event.preventDefault();

    if (!canTest || controllerRef.current) return;

    const controller = new AbortController();
    controllerRef.current = controller;

    setLoading(true);
    setResult(null);
    setError('');

    try {
      const response = await fetch('/api/learn/invent-language', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          language_name: workshop.name.trim(),
          grammar: workshop.grammar.trim(),
          vocabulary: workshop.vocabulary.map((item) => ({
            word: item.word.trim(),
            meaning: item.meaning.trim(),
          })),
          message: message.trim(),
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          typeof data?.detail === 'string'
            ? data.detail
            : `The language test failed (${response.status}).`
        );
      }

      if (!validResult(data)) {
        throw new Error('The response was incomplete. Please try again.');
      }

      if (!controller.signal.aborted) setResult(data);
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

  return (
    <section className="shell ai-learning-page">
      <Link className="history-back" to="/learn-with-ai">
        <ArrowLeft size={17} aria-hidden="true" />
        All activities
      </Link>

      <div className="ai-learning-intro">
        <span className="ai-learning-label">
          <Pencil size={18} aria-hidden="true" />
          Activity 07
        </span>

        <h1>Your words. Your rules. A language of your own.</h1>

        <p className="ai-learning-description">
          Build a small dictionary, define its grammar, and see whether
          it can express what you want to say.
        </p>
      </div>

      <p className="history-hint" role="status">
        {storageError || 'Your language is saved automatically in this browser.'}
      </p>

      <div className="language-layout">
        <div className="language-editor">
          <section className="history-result-panel">
            <h2>Name and rules</h2>

            <label className="history-label" htmlFor="language-name">
              Language name
            </label>
            <input
              id="language-name"
              className="history-input"
              maxLength={60}
              value={workshop.name}
              disabled={loading}
              onChange={(event) =>
                updateWorkshop({ name: event.target.value })
              }
            />

            <label
              className="history-label language-field-label"
              htmlFor="language-grammar"
            >
              Grammar rules
            </label>
            <textarea
              id="language-grammar"
              className="history-input"
              rows={5}
              maxLength={1000}
              value={workshop.grammar}
              disabled={loading}
              onChange={(event) =>
                updateWorkshop({ grammar: event.target.value })
              }
            />

            <p className="history-hint">
              Describe word order, tense, questions, or negation.
              This version uses complete dictionary entries without
              changing their spelling.
            </p>
          </section>

          <section className="history-result-panel">
            <h2>Your dictionary · {workshop.vocabulary.length}/40</h2>

            <form onSubmit={addWord}>
              <label className="history-label" htmlFor="new-word">
                Invented word
              </label>
              <input
                id="new-word"
                className="history-input"
                placeholder="For example: veko"
                maxLength={30}
                required
                disabled={loading}
                value={newWord}
                onChange={(event) => setNewWord(event.target.value)}
              />

              <label
                className="history-label language-field-label"
                htmlFor="new-meaning"
              >
                English meaning
              </label>
              <input
                id="new-meaning"
                className="history-input"
                placeholder="For example: friend"
                maxLength={120}
                required
                disabled={loading}
                value={newMeaning}
                onChange={(event) => setNewMeaning(event.target.value)}
              />

              <button
                className="history-submit"
                type="submit"
                disabled={loading || workshop.vocabulary.length >= 40}
              >
                Add word
              </button>
            </form>

            {dictionaryError && (
              <p className="language-error" role="alert">
                {dictionaryError}
              </p>
            )}

            <ul className="language-dictionary">
              {workshop.vocabulary.map((item, index) => (
                <li key={item.word}>
                  <label htmlFor={`meaning-${index}`}>
                    {item.word}
                  </label>

                  <input
                    id={`meaning-${index}`}
                    className="language-meaning"
                    aria-label={`Meaning of ${item.word}`}
                    maxLength={120}
                    value={item.meaning}
                    disabled={loading}
                    onChange={(event) =>
                      changeMeaning(index, event.target.value)
                    }
                  />

                  <button
                    type="button"
                    className="language-remove"
                    aria-label={`Remove ${item.word}`}
                    disabled={loading}
                    onClick={() => removeWord(index)}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="language-testing">
          <form className="history-result-panel" onSubmit={testLanguage}>
            <h2>Put your language to the test</h2>

            <label className="history-label" htmlFor="language-message">
              What would you like to express?
            </label>

            <textarea
              id="language-message"
              className="history-input"
              rows={4}
              minLength={3}
              maxLength={500}
              required
              value={message}
              disabled={loading}
              onChange={(event) => {
                setMessage(event.target.value);
                setResult(null);
                setError('');
              }}
            />

            <p className="history-hint">
              Use at least three dictionary entries and non-empty
              grammar rules. Testing sends your language and message
              to the AI provider.
            </p>

            <button
              className="history-submit"
              type="submit"
              disabled={loading || !canTest}
            >
              {loading ? 'Testing your language…' : 'Try this message'}
            </button>
          </form>

          <p className="history-request-status" role="status">
            {loading ? 'Checking vocabulary and arranging words…' : ''}
          </p>

          {error && (
            <div className="history-error" role="alert">{error}</div>
          )}

          {result && (
            <section className="language-result">
              <h2 ref={resultHeadingRef} tabIndex={-1}>
                {result.status === 'ready'
                  ? `A sentence in ${workshop.name}`
                  : result.status === 'needs_words'
                    ? 'Your dictionary needs a few more meanings'
                    : 'Let’s clarify your rules'}
              </h2>

              {result.status === 'ready' && (
                <>
                  <p className="language-sentence">{result.sentence}</p>

                  <h3>AI’s interpretation</h3>
                  <p>{result.english_meaning}</p>

                  <div className="language-word-chips">
                    {result.used_words.map((item, index) => (
                      <span key={index}>
                        <strong>{item.word}</strong>
                        <small>{item.meaning}</small>
                      </span>
                    ))}
                  </div>
                </>
              )}

              <p>{result.explanation}</p>

              {result.missing_meanings.length > 0 && (
                <ul>
                  {result.missing_meanings.map((meaning, index) => (
                    <li key={index}>{meaning}</li>
                  ))}
                </ul>
              )}

              <p className="history-hint">
                Check whether the wording follows your intended rules.
                The vocabulary is constrained, but the AI’s interpretation
                of grammar and meaning can be wrong.
              </p>
            </section>
          )}
        </div>
      </div>
    </section>
  );
}