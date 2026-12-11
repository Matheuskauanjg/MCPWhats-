import test from 'node:test';
import assert from 'node:assert/strict';
import { silenceSessionDumps } from '../src/quiet-libsignal.js';

test('não deixa o libsignal imprimir sessões, mas mantém os outros logs', () => {
  const seen = [];
  const fake = { info: (...a) => seen.push(a), warn: (...a) => seen.push(a) };
  silenceSessionDumps(fake);
  const secret = { privKey: 'x' };
  fake.info('Closing session:', secret);
  fake.info('Opening session:', secret);
  fake.info('Removing old closed session:', secret);
  fake.warn('Session already closed', secret);
  fake.warn('Session already open', secret);
  fake.info('Migrating session to:', 'v1');
  fake.warn('outro aviso');
  assert.deepEqual(seen, [['Migrating session to:', 'v1'], ['outro aviso']]);
});
