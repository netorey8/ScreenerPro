const UPSTREAM = 'https://fapi.binance.com';
const ALLOWED = new Set([
  'futures/data/openInterestHist',
  'fapi/v1/klines',
]);

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Solo se permite GET' });
  const pathParts = req.query.path;
  const path = Array.isArray(pathParts) ? pathParts.join('/') : String(pathParts || '');
  if (!ALLOWED.has(path)) return res.status(404).json({ error: 'Endpoint no disponible' });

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
    res.setHeader('Cache-Control', 's-maxage=30, stale-while-revalidate=30');
    res.setHeader('Content-Type', upstream.headers.get('content-type') || 'application/json');
    return res.status(upstream.status).send(body);
  } catch {
    return res.status(502).json({ error: 'No se pudo conectar con Binance Futures' });
  }
}
