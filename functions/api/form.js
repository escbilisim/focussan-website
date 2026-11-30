/**
 * İnsan Kaynakları ve Müşteri İlişkileri form gönderimi (Cloudflare Pages Function).
 * Cloudflare > Pages > Settings > Variables and Secrets:
 *   RESEND_API_KEY (secret), FORM_FROM, HR_TO, CRM_TO
 * Ayarlar eksikse 503 döner ve hiçbir veri gönderilmez.
 */
const MAX_TOTAL = 10 * 1024 * 1024;

const KINDS = {
  hr: {
    to: 'HR_TO',
    title: 'İş Başvurusu',
    required: ['ad', 'telefon', 'uyruk', 'adres', 'cinsiyet', 'dogum_tarihi', 'dogum_yeri'],
    fields: { ad: 'Ad Soyad', telefon: 'Telefon', eposta: 'E-posta', uyruk: 'Uyruk', ulke: 'Ülke', adres: 'Adres', cinsiyet: 'Cinsiyet', dogum_tarihi: 'Doğum Tarihi', dogum_yeri: 'Doğum Yeri', ehliyet: 'Ehliyet', askerlik: 'Askerlik Durumu', ogrenim: 'Öğrenim Durumu', alan: 'Çalışmak istediği alan', mesaj: 'Kendisi hakkında' },
    files: { foto: 'image/' },
  },
  crm: {
    to: 'CRM_TO',
    title: 'Öneri / Şikayet',
    required: ['ad', 'mesaj'],
    fields: { ad: 'Ad Soyad', telefon: 'Telefon', eposta: 'E-posta', konu: 'Konu', mesaj: 'Mesaj', memnuniyet: 'Memnuniyet (1-5)' },
    files: { foto: 'image/', video: 'video/' },
  },
};

const reply = (status, error) => Response.json(error ? { error } : { ok: true }, { status });

function toBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let out = '';
  for (let i = 0; i < bytes.length; i += 0x8000) out += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(out);
}

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) return reply(403, 'origin');
  if (Number(request.headers.get('Content-Length') || 0) > MAX_TOTAL + 100_000) return reply(413, 'size');

  let data;
  try {
    data = await request.formData();
  } catch {
    return reply(400, 'form');
  }
  const kind = data.get('kind');
  if (kind !== 'hr' && kind !== 'crm') return reply(400, 'kind');
  const cfg = KINDS[kind];
  if (data.get('website')) return reply(200); // bot tuzağı

  const text = (k) => {
    const v = data.get(k);
    return typeof v === 'string' ? v.trim().slice(0, 4000) : '';
  };
  if (cfg.required.some((k) => !text(k)) || text('kvkk') !== 'evet') return reply(400, 'required');
  if (!text('telefon') && !text('eposta')) return reply(400, 'contact');
  const email = text('eposta');
  if (email && !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) return reply(400, 'email');

  if (!env.RESEND_API_KEY || !env.FORM_FROM || !env[cfg.to]) return reply(503, 'not-configured');

  const attachments = [];
  let total = 0;
  for (const [field, prefix] of Object.entries(cfg.files)) {
    const file = data.get(field);
    if (!file || typeof file === 'string' || !file.size) continue;
    total += file.size;
    if (total > MAX_TOTAL) return reply(413, 'size');
    if (!file.type.startsWith(prefix) || file.type.includes('svg')) return reply(400, 'filetype');
    const ext = (file.name.match(/\.[a-z0-9]{2,5}$/i) || [''])[0].toLowerCase();
    if (!['.jpg', '.jpeg', '.png', '.webp', '.mp4', '.mov', '.webm'].includes(ext)) return reply(400, 'filetype');
    attachments.push({ filename: field + ext, content: toBase64(await file.arrayBuffer()) });
  }

  const body = Object.entries(cfg.fields)
    .filter(([k]) => text(k))
    .map(([k, label]) => `${label}: ${text(k)}`)
    .join('\n');

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.FORM_FROM,
      to: [env[cfg.to]],
      reply_to: email || undefined,
      subject: `${cfg.title} · ${text('ad').replace(/\s+/g, ' ').slice(0, 80)}`,
      text: body,
      attachments,
    }),
  });
  return res.ok ? reply(200) : reply(502, 'send');
}
