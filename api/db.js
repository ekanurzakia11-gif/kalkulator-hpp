module.exports = async function (req, res) {
  const url = new URL(req.url, 'http://localhost');
  const targetPath = url.searchParams.get('p') || '';
  url.searchParams.delete('p');
  const qs = url.searchParams.toString();
  const target = 'https://supabase.co' + targetPath + (qs ? '?' + qs : '');

  try {
    const r = await fetch(target, {
      method: req.method,
      headers: {
        'apikey': req.headers['apikey'] || '',
        'Authorization': req.headers['authorization'] || '',
        'Content-Type': 'application/json',
        'Prefer': req.headers['prefer'] || 'return=representation'
      },
      body: (req.method === 'GET' || req.method === 'HEAD') ? undefined : (typeof req.body === 'string' ? req.body : JSON.stringify(req.body))
    });
    const data = await r.text();
    res.status(r.status).send(data);
  } catch (e) {
    res.status(500).json({ error: String(e) });
  }
};
