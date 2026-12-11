// O libsignal imprime o objeto da sessão (com chaves privadas) direto no console.
const SESSION_DUMP = /^(Closing session|Opening session|Removing old closed session|Session already (closed|open))/;

export function silenceSessionDumps(target = console) {
  for (const level of ['info', 'warn']) {
    const original = target[level].bind(target);
    target[level] = (...args) => {
      if (typeof args[0] === 'string' && SESSION_DUMP.test(args[0])) return;
      original(...args);
    };
  }
}
