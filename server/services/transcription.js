const OPENAI_ENDPOINT = 'https://api.openai.com/v1/audio/transcriptions';
const DEEPGRAM_ENDPOINT = 'https://api.deepgram.com/v1/listen';
const PROMPT = 'Complaint report in Telugu, Hindi, or English. Common terms: UPI, WhatsApp, transaction ID, order number, refund, cyber crime, police station.';
const provider = () => (process.env.TRANSCRIPTION_PROVIDER || 'openai').toLowerCase();
const apiKey = () => provider() === 'deepgram'
  ? process.env.DEEPGRAM_API_KEY || process.env.TRANSCRIPTION_API_KEY
  : process.env.TRANSCRIPTION_API_KEY || process.env.OPENAI_API_KEY;

function languageCode(value) {
  const language = String(value || '').toLowerCase();
  if (language === 'te' || language.includes('telugu')) return 'te';
  if (language === 'hi' || language.includes('hindi')) return 'hi';
  if (language === 'en' || language.includes('english')) return 'en';
  return null;
}

export function transcriptionConfigured() {
  return Boolean(apiKey());
}

export async function transcribe(audio) {
  const key = apiKey();
  if (!key) {
    const error = new Error('Speech transcription is not configured.');
    error.status = 503;
    error.code = 'TRANSCRIPTION_NOT_CONFIGURED';
    throw error;
  }

  const wav = Buffer.from(audio, 'base64');
  if (wav.length < 44 || wav.toString('ascii', 0, 4) !== 'RIFF' || wav.toString('ascii', 8, 12) !== 'WAVE') {
    const error = new Error('Audio must be a valid WAV recording.');
    error.status = 400;
    error.code = 'INVALID_AUDIO';
    throw error;
  }

  if (provider() === 'deepgram') return transcribeWithDeepgram(wav, key);
  return transcribeWithOpenAI(wav, key);
}

async function transcribeWithOpenAI(wav, key) {
  const endpoint = process.env.TRANSCRIPTION_API_URL || OPENAI_ENDPOINT;
  const model = process.env.TRANSCRIPTION_MODEL || 'whisper-1';
  const form = new FormData();
  form.set('file', new Blob([wav], { type: 'audio/wav' }), 'recording.wav');
  form.set('model', model);
  form.set('response_format', 'verbose_json');
  form.set('prompt', PROMPT);

  let response;
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}` },
      body: form
    });
  } catch {
    const error = new Error('Could not connect to the speech transcription service.');
    error.status = 502;
    error.code = 'TRANSCRIPTION_UNAVAILABLE';
    throw error;
  }
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw providerError(response.status, result.error?.message || result.detail);
  return { text: result.text || '', detected_language: languageCode(result.language) };
}

async function transcribeWithDeepgram(wav, key) {
  const endpoint = new URL(process.env.DEEPGRAM_API_URL || DEEPGRAM_ENDPOINT);
  endpoint.searchParams.set('model', process.env.DEEPGRAM_MODEL || 'nova-3');
  endpoint.searchParams.set('language', 'multi');
  for (const language of ['te', 'hi', 'en']) endpoint.searchParams.append('language_hint', language);
  endpoint.searchParams.set('smart_format', 'true');

  let response;
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Token ${key}`,
        'Content-Type': 'audio/wav'
      },
      body: wav
    });
  } catch {
    const error = new Error('Could not connect to Deepgram.');
    error.status = 502;
    error.code = 'TRANSCRIPTION_UNAVAILABLE';
    throw error;
  }
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw providerError(response.status, result.err_msg || result.error || result.message);

  const channel = result.results?.channels?.[0];
  const alternative = channel?.alternatives?.[0];
  return {
    text: alternative?.transcript || '',
    detected_language: languageCode(channel?.detected_language || alternative?.language || alternative?.languages?.[0])
  };
}

function providerError(status, detail) {
  const error = new Error(String(detail || `Transcription service returned status ${status}.`));
  error.status = 502;
  error.code = status === 401 || status === 403
    ? 'TRANSCRIPTION_AUTH'
    : status === 429
      ? 'TRANSCRIPTION_LIMIT'
      : 'TRANSCRIPTION_REQUEST';
  return error;
}
