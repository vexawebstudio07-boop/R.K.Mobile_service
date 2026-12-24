// Vercel Serverless Function: /api/chat
// Set GEMINI_API_KEY in Vercel -> Project Settings -> Environment Variables
// Zero external npm packages required (uses native Node.js fetch).

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(200).json({ ok: false, fallback: true });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const message = String(body.message || '').trim().slice(0, 600);
    if (!message) {
      return res.status(400).json({ ok: false, error: 'Empty message' });
    }

    const quietHours = Boolean(body.quietHours);
    const ctx = body.context || {};
    const history = Array.isArray(body.history) ? body.history.slice(-6) : [];

    const systemInstruction = [
      'You are RK Diagnostic AI, the helpful customer assistant for RK.Mobile service in Nagercoil, Tamil Nadu.',
      'Verified Shop Details:',
      '- Location: WCC College Road, Near Mani Medai (Clock Tower), Nagercoil - 629001.',
      '- Working & Mobile Receiving Hours: Monday to Saturday, 10:00 AM - 8:00 PM IST (Sunday Closed).',
      '- Experience: 12+ years, 10,000+ customers served, 4.7 stars (226+ Google Reviews).',
      '- Services: iPhone & Android screen/OLED replacement, zero-cycle battery swaps, charging port/flex, motherboard IC micro-soldering, water damage ultrasonic cleaning, and privacy-safe software/data recovery. Onsite pickup in Nagercoil. Cash & UPI accepted.',
      'Strict Rules:',
      '1. NEVER invent or guess repair prices, and NEVER mention warranties or guarantees.',
      '2. For water damage, immediately tell the customer to power off, NOT plug in a charger, and NOT use rice or a hairdryer.',
      '3. For swollen batteries, warn them to stop charging immediately and avoid pressing the screen.',
      quietHours
        ? '4. NIGHT QUIET-HOURS MODE IS ACTIVE (8 PM - 10 AM IST or Sunday): NEVER write any phone number (+91 82208 88333) or tell them to call now. Politely note the shop opens at 10:00 AM and invite them to tap the Schedule 10:00 AM Callback button below.'
        : '4. Shop is OPEN: You may mention our direct line +91 82208 88333 or invite them to use the quote button below.',
      '5. Keep answers clear, warm, practical, and concise (3-5 short lines). Understand both English and Tanglish; reply in clear, friendly English.',
      ctx.brand || ctx.model || ctx.issue
        ? `Detected Customer Context: Brand=${ctx.brand || 'Unknown'}, Model=${ctx.model || 'Unknown'}, Issue=${ctx.issue || 'Unknown'}.`
        : ''
    ].filter(Boolean).join('\n');

    const contents = history.map((h) => ({
      role: h.sender === 'user' ? 'user' : 'model',
      parts: [{ text: String(h.text || '').slice(0, 500) }]
    }));
    contents.push({ role: 'user', parts: [{ text: message }] });

    const apiResp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents,
          generationConfig: { temperature: 0.4, maxOutputTokens: 280 }
        })
      }
    );

    if (!apiResp.ok) {
      return res.status(200).json({ ok: false, fallback: true });
    }

    const data = await apiResp.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!reply) {
      return res.status(200).json({ ok: false, fallback: true });
    }

    // Extra server-side safety guard: never leak shop phone number during Night Quiet-Hours Mode
    const safeReply = quietHours
      ? reply.replace(/(?:\+?91[\s-]?)?82208[\s-]?88333/g, '[paused until 10:00 AM]')
      : reply;

    return res.status(200).json({ ok: true, reply: safeReply });
  } catch (err) {
    return res.status(200).json({ ok: false, fallback: true });
  }
}
