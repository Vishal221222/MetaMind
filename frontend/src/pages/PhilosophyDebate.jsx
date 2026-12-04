import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, MessagesSquare } from 'lucide-react';

const topics = [
  {
    id: 'free-will',
    question: 'Do humans have free will?',
  },
  {
    id: 'ethical-ai',
    question: 'Should AI make important decisions about people?',
  },
  {
    id: 'greater-good',
    question: 'Can a good outcome justify a harmful action?',
  },
  {
    id: 'happiness',
    question: 'Is happiness the highest purpose of life?',
  },
];

const positions = [
  { value: 'agree', label: 'I lean toward yes' },
  { value: 'disagree', label: 'I lean toward no' },
  { value: 'undecided', label: 'I’m undecided' },
];

const MAX_ROUNDS = 6;

export default function PhilosophyDebate() {
  const [topicId, setTopicId] = useState(topics[0].id);
  const [position, setPosition] = useState('undecided');
  const [argument, setArgument] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const requestController = useRef(null);
  const latestReply = useRef(null);

  const selectedTopic = topics.find((topic) => topic.id === topicId);
  const rounds = messages.filter((message) => message.role === 'user').length;
  const started = messages.length > 0;
  const finished = rounds >= MAX_ROUNDS;

  useEffect(() => {
    return () => requestController.current?.abort();
  }, []);

  useEffect(() => {
    if (messages.length > 0) {
      latestReply.current?.focus();
    }
  }, [messages]);

  function resetDebate() {
    requestController.current?.abort();
    requestController.current = null;

    setMessages([]);
    setArgument('');
    setError('');
    setLoading(false);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    // The ref also prevents duplicate requests before React re-renders.
    if (requestController.current || finished) return;

    const text = argument.trim();

    if (text.length < 20 || text.length > 1500) {
      setError('Please write an argument between 20 and 1500 characters.');
      return;
    }

    const nextMessages = [
      ...messages,
      { role: 'user', content: text },
    ];

    const controller = new AbortController();
    requestController.current = controller;

    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/learn/philosophy-debate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          topic_id: topicId,
          position,
          messages: nextMessages.map(({ role, content }) => ({
            role,
            content,
          })),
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

      const fields = [
        'argument_summary',
        'counterargument',
        'follow_up_question',
      ];

      if (
        !data ||
        !fields.every(
          (field) =>
            typeof data[field] === 'string' &&
            data[field].trim().length > 0
        )
      ) {
        throw new Error('The reply was incomplete. Please try again.');
      }

      // Ignore a response if the debate was reset while it was loading.
      if (
        controller.signal.aborted ||
        requestController.current !== controller
      ) {
        return;
      }

      const assistantContent = [
        `Your argument: ${data.argument_summary}`,
        `Another perspective: ${data.counterargument}`,
        `Question: ${data.follow_up_question}`,
      ].join('\n\n');

      setMessages([
        ...nextMessages,
        {
          role: 'assistant',
          content: assistantContent,
          reply: data,
        },
      ]);

      setArgument('');
    } catch (requestError) {
      if (
        requestError.name !== 'AbortError' &&
        requestController.current === controller
      ) {
        setError(
          requestError instanceof TypeError
            ? 'Could not reach the server. Check that FastAPI is running.'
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
          <MessagesSquare size={18} aria-hidden="true" />
          Activity 02
        </span>

        <h1>Bring an idea. Be ready to question it.</h1>

        <p className="ai-learning-description">
          Explain your reasoning, explore another perspective, and
          decide whether your position changes.
        </p>
      </div>

      {!started && (
        <div className="history-workbench">
          <h2>Choose a question worth debating</h2>

          <div className="history-examples">
            {topics.map((topic) => (
              <button
                key={topic.id}
                type="button"
                className="history-example"
                aria-pressed={topicId === topic.id}
                disabled={loading}
                onClick={() => {
                  setTopicId(topic.id);
                  setArgument('');
                  setError('');
                }}
              >
                {topic.question}
              </button>
            ))}
          </div>

          <fieldset className="debate-position" disabled={loading}>
            <legend>Your starting position</legend>

            <div className="debate-position-options">
              {positions.map((item) => (
                <label
                  className="debate-position-option"
                  key={item.value}
                >
                  <input
                    type="radio"
                    name="debate-position"
                    value={item.value}
                    checked={position === item.value}
                    onChange={() => setPosition(item.value)}
                  />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      )}

      {started && (
        <section
          className="debate-conversation"
          aria-labelledby="debate-question"
        >
          <div className="debate-session-heading">
            <div>
              <p className="debate-round-count">
                {rounds} of {MAX_ROUNDS} rounds completed
              </p>
              <h2 id="debate-question">{selectedTopic.question}</h2>
            </div>

            <button
              type="button"
              className="debate-reset"
              onClick={resetDebate}
            >
              New debate
            </button>
          </div>

          <p className="history-hint">
            AI responses offer perspectives to examine, not final
            answers. This conversation is not saved after you leave.
          </p>

          <ol className="debate-message-list">
            {messages.map((message, index) => (
              <li
                key={index}
                className={`debate-message debate-message--${message.role}`}
              >
                {message.role === 'user' ? (
                  <>
                    <h3>Your argument · Round {Math.floor(index / 2) + 1}</h3>
                    <p className="debate-user-text">{message.content}</p>
                  </>
                ) : (
                  <>
                    <h3
                      ref={
                        index === messages.length - 1
                          ? latestReply
                          : null
                      }
                      tabIndex={-1}
                    >
                      MetaMind’s response
                    </h3>

                    <h4>How I understand your argument</h4>
                    <p>{message.reply.argument_summary}</p>

                    <h4>Another perspective</h4>
                    <p>{message.reply.counterargument}</p>

                    <div className="debate-follow-up">
                      <h4>A question to consider</h4>
                      <p>{message.reply.follow_up_question}</p>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ol>
        </section>
      )}

      {!finished ? (
        <form className="history-workbench" onSubmit={handleSubmit}>
          <label className="history-label" htmlFor="debate-argument">
            {started ? 'Your response' : 'Your opening argument'}
          </label>

          <textarea
            id="debate-argument"
            className="history-input"
            rows={5}
            minLength={20}
            maxLength={1500}
            required
            disabled={loading}
            value={argument}
            onChange={(event) => {
              setArgument(event.target.value);
              setError('');
            }}
            placeholder={
              started
                ? 'My response to that question is…'
                : 'I think this because… For example…'
            }
            aria-describedby="debate-input-help"
          />

          <div className="history-input-footer">
            <span id="debate-input-help">
              Explain a reason, give an example, or revise your position.
            </span>
            <span>{argument.length}/1500</span>
          </div>

          <button
            type="submit"
            className="history-submit"
            disabled={loading || argument.trim().length < 20}
          >
            {loading
              ? 'Considering your argument…'
              : started
                ? 'Send my response'
                : 'Start debate'}
          </button>
        </form>
      ) : (
        <div className="history-selection">
          <h2>Six rounds, several perspectives.</h2>
          <p>
            Revisit your opening argument. What would you keep,
            change, or investigate further?
          </p>
          <button
            type="button"
            className="history-submit"
            onClick={resetDebate}
          >
            Start a new debate
          </button>
        </div>
      )}

      <p className="history-request-status" role="status">
        {loading ? 'MetaMind is preparing a response.' : ''}
      </p>

      {error && (
        <div className="history-error" role="alert">
          <strong>We couldn’t get a reply.</strong>
          <p>{error}</p>
          <p>Your argument is still in the text box. You can try again.</p>
        </div>
      )}
    </section>
  );
}