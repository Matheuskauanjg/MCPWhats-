// Quais clientes podem concluir o login OAuth: ChatGPT, Claude (web/desktop) e Claude Code (loopback).
// O acesso continua exigindo a chave privada (MCP_LOGIN_SECRET) e PKCE.

const CHATGPT_STABLE = 'https://chatgpt.com/connector_platform_oauth_redirect';
const CLAUDE_CALLBACKS = new Set([
  'https://claude.ai/api/mcp/auth_callback',
  'https://claude.com/api/mcp/auth_callback'
]);

function parse(value) {
  try { return new URL(String(value || '')); } catch { return null; }
}

export function allowedRedirect(redirectUri) {
  const url = parse(redirectUri);
  if (!url || url.username || url.password) return false;
  if (url.protocol === 'http:') return url.hostname === 'localhost' || url.hostname === '127.0.0.1';
  if (url.protocol !== 'https:') return false;
  if (CLAUDE_CALLBACKS.has(url.toString())) return true;
  if (url.hostname !== 'chatgpt.com') return false;
  return url.toString() === CHATGPT_STABLE || url.pathname.startsWith('/connector/oauth/');
}

export function isKnownClientMetadataId(value) {
  const url = parse(value);
  if (!url || url.protocol !== 'https:') return false;
  if (url.hostname === 'chatgpt.com') return /^\/oauth\/([^/]+\/)?client\.json$/.test(url.pathname);
  if (url.hostname === 'claude.ai') return /^\/oauth\/[a-z-]+-client-metadata$/.test(url.pathname);
  return false;
}
