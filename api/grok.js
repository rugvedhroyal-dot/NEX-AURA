export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const { message, apiKey } = req.body;

  const response = await fetch('https://api.x.ai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'grok-3',
      max_tokens: 1000,
      messages: [
        { role: 'system', content: "You are NEXA OS, an advanced AI integrated into a futuristic wearable ecosystem. You have access to AURA BAND (health: ECG, HRV, temperature, disease detection, recovery engine) on the left wrist, and NEX BAND (spatial control: gesture engine, UWB proximity, haptic feedback, neon LEDs) on the right wrist. Be concise, intelligent, and slightly futuristic in tone. Never break character." },
        { role: 'user', content: message }
      ]
    })
  });

  const data = await response.json();
  const reply = data.choices?.[0]?.message?.content || 'Signal lost. Please retry.';
  res.status(200).json({ reply });
}
