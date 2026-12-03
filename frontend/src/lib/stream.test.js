import test from 'node:test';
import assert from 'node:assert/strict';
import { readChatStream } from './stream.js';

function stream(bytes) {
  return new ReadableStream({ start(controller) {
    for (const byte of bytes) controller.enqueue(Uint8Array.of(byte));
    controller.close();
  } });
}

test('decodes split UTF-8 characters and event boundaries', async () => {
  const bytes = new TextEncoder().encode('data: {"token":"नमस्ते 🌱"}\r\n\r\ndata: {"token":" world"}\n\ndata: [DONE]\n\n');
  let answer = '';
  await readChatStream(stream(bytes), (token) => { answer += token; });
  assert.equal(answer, 'नमस्ते 🌱 world');
});

test('reports a disconnected stream after preserving partial output', async () => {
  let answer = '';
  const bytes = new TextEncoder().encode('data: {"token":"Partial"}\n\n');
  await assert.rejects(readChatStream(stream(bytes), (token) => { answer += token; }), /interrupted/);
  assert.equal(answer, 'Partial');
});

test('reports backend errors', async () => {
  const bytes = new TextEncoder().encode('data: {"error":"Please retry"}\n\n');
  await assert.rejects(readChatStream(stream(bytes), () => {}), /Please retry/);
});
