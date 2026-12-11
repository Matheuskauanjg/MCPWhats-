import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveDestination } from '../src/resolve-destination.js';

const sockWith = result => ({ onWhatsApp: async () => result });

test('usa o JID que o WhatsApp devolve (caso do nono dígito)', async () => {
  const sock = sockWith([{ exists: true, jid: '554187654321@s.whatsapp.net' }]);
  assert.equal(await resolveDestination(sock, '+55 41 98765-4321'), '554187654321@s.whatsapp.net');
});

test('JID de grupo ou lid passa sem consulta', async () => {
  const sock = { onWhatsApp: async () => { throw new Error('não deveria consultar'); } };
  assert.equal(await resolveDestination(sock, '123@g.us'), '123@g.us');
  assert.equal(await resolveDestination(sock, '123@lid'), '123@lid');
});

test('número sem WhatsApp dá erro 404', async () => {
  for (const result of [[], undefined, [{ exists: false, jid: 'x' }]]) {
    await assert.rejects(resolveDestination(sockWith(result), '5541987654321'), { statusCode: 404 });
  }
});

test('número curto ou vazio dá erro 400', async () => {
  for (const to of ['', '12345']) await assert.rejects(resolveDestination(sockWith([]), to), { statusCode: 400 });
});
