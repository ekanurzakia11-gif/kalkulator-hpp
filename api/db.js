export default async function handler(req, res) {
  const SUPABASE_URL = 'https://supabase.co';
  const path = req.url.replace(/^\/api\/db/, '');
  const targetUrl = SUPABASE_URL + path;

  try {
    const response = await fetch(targetUrl, {
      method: req.method,
      headers: {
        'apikey': req.headers['apikey'] || '',
        'Authorization': req.headers['authorization'] || '',
        'Content-Type': 'application/json',
        'Prefer': req.headers['prefer'] || 'return=representation'
      },
      body: ['GET', 'HEAD'].includes(req.method) ? undefined : JSON.stringify(req.body)
    });

    const text = await response.text();
    res.status(response.status).send(text);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
