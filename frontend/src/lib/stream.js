// Buffer incomplete SSE events because a network chunk can split any line or character.
export async function readChatStream(body, onToken) {
  if (!body) throw new Error('The server did not return a chat response.');
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let completed = false;

  function processEvent(event) {
    const data = event.split(/\r?\n/)
      .filter((line) => line.startsWith('data:'))
      .map((line) => line.slice(5).trimStart()).join('\n');
    if (!data) return false;
    if (data === '[DONE]') return true;
    const payload = JSON.parse(data);
    if (payload.error) throw new Error(payload.error);
    if (typeof payload.token === 'string') onToken(payload.token);
    return false;
  }

  try {
    while (!completed) {
      const { value, done } = await reader.read();
      buffer += done ? decoder.decode() : decoder.decode(value, { stream: true });
      let boundary;
      while ((boundary = /\r?\n\r?\n/.exec(buffer))) {
        const event = buffer.slice(0, boundary.index);
        buffer = buffer.slice(boundary.index + boundary[0].length);
        if (processEvent(event)) {
          completed = true;
          break;
        }
      }
      if (done) {
        if (!completed && buffer.trim()) completed = processEvent(buffer);
        break;
      }
    }
    if (!completed) throw new Error('The reply was interrupted. Please try again.');
  } finally {
    await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}
