// Confirma no WhatsApp qual é o JID de um número antes de enviar.
// Muitos números brasileiros estão registrados sem o nono dígito; enviar para o JID errado
// "funciona" sem erro, mas a mensagem nunca chega.

function fail(message, statusCode) {
  return Object.assign(new Error(message), { statusCode });
}

export async function resolveDestination(sock, value) {
  const raw = String(value || '').trim();
  if (raw.includes('@')) return raw;
  const digits = raw.replace(/\D/g, '');
  if (digits.length < 10) throw fail('Invalid phone number or JID', 400);
  const [match] = (await sock.onWhatsApp(digits)) || [];
  if (!match?.exists) throw fail(`Number ${digits} is not on WhatsApp (check country and area code)`, 404);
  return match.jid;
}
