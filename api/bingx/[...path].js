const UPSTREAM = 'https://open-api.bingx.com';

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Solo se permite GET' });
  const parts = req.query.path;
  const path = Array.isArray(parts) ? parts.join('/') : String(parts || '');
  const allowed = new Set([
    'openApi/swap/v2/quote/contracts',
    'openApi/swap/v2/quote/ticker',
    'openApi/swap/v3/quote/klines',
  ]);
  if (!allowed.has(path)) {
    return res.status(404).json({ error: 'Endpoint no disponible' });
  }

  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(req.query)) {
    if (key === 'path') continue;
    for (const item of Array.isArray(value) ? value : [value]) {
      if (item != null) query.append(key, String(item));
    }
  }

  try {
    const upstream = await fetch(`${UPSTREAM}/${path}?${query.toString()}`);
    const body = await upstream.text();
    res.setHeader('Cache-Control', 's-maxage=2, stale-while-revalidate=10');
    res.setHeader('Content-Type', upstream.headers.get('content-type') || 'application/json');
    return res.status(upstream.status).send(body);
  } catch {
    return res.status(502).json({ error: 'No se pudo conectar con BingX' });
  }
}
