import test from 'node:test';
import assert from 'node:assert/strict';
import { allowedRedirect, isKnownClientMetadataId } from '../src/oauth-clients.js';

test('aceita os callbacks do ChatGPT e do Claude', () => {
  for (const uri of [
    'https://chatgpt.com/connector_platform_oauth_redirect',
    'https://chatgpt.com/connector/oauth/abc',
    'https://claude.ai/api/mcp/auth_callback',
    'https://claude.com/api/mcp/auth_callback',
    'http://localhost:53123/callback',
    'http://127.0.0.1:8080/callback'
  ]) assert.equal(allowedRedirect(uri), true, uri);
});

test('recusa outros destinos', () => {
  for (const uri of [
    'https://evil.com/api/mcp/auth_callback',
    'https://claude.ai.evil.com/api/mcp/auth_callback',
    'https://claude.ai/outra',
    'http://claude.ai/api/mcp/auth_callback',
    'http://localhost.evil.com/callback',
    'http://192.168.0.10/callback',
    'http://user@localhost/callback',
    ''
  ]) assert.equal(allowedRedirect(uri), false, uri);
});

test('reconhece client_id por documento de metadados', () => {
  assert.equal(isKnownClientMetadataId('https://chatgpt.com/oauth/client.json'), true);
  assert.equal(isKnownClientMetadataId('https://chatgpt.com/oauth/x/client.json'), true);
  assert.equal(isKnownClientMetadataId('https://claude.ai/oauth/mcp-oauth-client-metadata'), true);
  assert.equal(isKnownClientMetadataId('https://claude.ai/oauth/claude-code-client-metadata'), true);
  assert.equal(isKnownClientMetadataId('https://evil.com/oauth/mcp-oauth-client-metadata'), false);
});
