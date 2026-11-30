const endpoint = process.env.LLM_API_URL || 'https://api.openai.com/v1/chat/completions';

export function llmConfigured() {
  return Boolean(process.env.LLM_API_KEY);
}

export async function completeJson(instruction, payload) {
  if (!llmConfigured()) return null;
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.LLM_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: process.env.LLM_MODEL || 'gpt-4o-mini',
      temperature: 0.1,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: instruction },
        { role: 'user', content: JSON.stringify(payload) }
      ]
    })
  });
  if (!response.ok) throw new Error(`Language model request failed with status ${response.status}.`);
  const result = await response.json();
  const content = result.choices?.[0]?.message?.content;
  if (typeof content !== 'string') throw new Error('Language model returned an empty response.');
  try {
    return JSON.parse(content);
  } catch {
    throw new Error('Language model returned invalid JSON.');
  }
}
