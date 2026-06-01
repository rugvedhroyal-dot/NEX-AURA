export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  const { message } = req.body;
  const response = await fetch('https://api.x.ai/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${process.env.GROK_API_KEY}` },
    body: JSON.stringify({ model: 'grok-3', max_tokens: 1000, messages: [{ role: 'system', content: "You are NEXA OS, an advanced AI integrated into a futuristic wearable ecosystem with AURA BAND and NEX BAND. Be concise and futuristic. Never break character." }, { role: 'user', content: message }] })
  });
  const data = await response.json();
  res.status(200).json({ reply: data.choices?.[0]?.message?.content || 'Signal lost.' });
}
