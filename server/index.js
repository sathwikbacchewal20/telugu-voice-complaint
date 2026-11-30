import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { transcribe, transcriptionConfigured } from './services/transcription.js';
import { detectLanguage } from './services/language.js';
import { extractFacts } from './services/extraction.js';
import { complaintGenerationMode, draftComplaint, explainComplaint } from './services/drafting.js';
import { createPdf } from './services/pdf.js';
import { completeJson } from './services/llm.js';

const app = express();
const port = process.env.PORT || 3000;
const publicDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '../public');
app.disable('x-powered-by');
app.use(express.json({ limit: '30mb' }));
app.use(express.static(publicDir));

app.get('/api/health', (_request, response) => {
  response.json({ transcription: transcriptionConfigured() });
});

app.post('/api/transcribe', async (request, response) => {
  const { audio } = request.body || {};
  if (typeof audio !== 'string' || !audio) return response.status(400).json({ detail: 'Audio data is required.' });
  if (audio.length > 28_000_000) return response.status(413).json({ detail: 'Audio recording is too large.' });
  try {
    response.json(await transcribe(audio));
  } catch (error) {
    response.status(error.status || 502).json({ detail: error.message, code: error.code || 'TRANSCRIPTION_UNAVAILABLE' });
  }
});

app.post('/api/analyze', async (request, response) => {
  const transcript = typeof request.body?.transcript === 'string' ? request.body.transcript.trim() : '';
  if (!transcript) return response.status(400).json({ error: 'A transcript is required.' });
  if (transcript.length > 12000) return response.status(413).json({ error: 'The transcript is too long.' });
  try {
    const language = await detectLanguage(transcript, request.body.language);
    const { type, facts } = await extractFacts(transcript, language);
    const complaint = await draftComplaint(transcript, language, type, facts);
    const explanation = await explainComplaint(transcript, language, complaint, type, facts);
    response.json({ language, type, facts, complaint, explanation, draftMode: complaintGenerationMode() });
  } catch (error) {
    console.error('Complaint analysis failed:', error.message);
    response.status(502).json({ error: 'Could not analyze the transcript. Please try again.' });
  }
});

app.post('/api/draft', async (request, response) => {
  const { transcript, language, type, facts } = request.body || {};
  if (typeof transcript !== 'string' || !transcript.trim()) return response.status(400).json({ error: 'A transcript is required.' });
  if (!['te', 'hi', 'en'].includes(language) || !['scam', 'shopping', 'harassment', 'theft', 'lost_property', 'other'].includes(type)) {
    return response.status(400).json({ error: 'A supported language and complaint type are required.' });
  }
  try {
    response.json({ complaint: await draftComplaint(transcript, language, type, facts || {}), draftMode: complaintGenerationMode() });
  } catch (error) {
    console.error('Complaint drafting failed:', error.message);
    response.status(502).json({ error: 'Could not update the English complaint. Please try again.' });
  }
});

app.post('/api/localize', async (request, response) => {
  const { data, language } = request.body || {};
  if (!data || !['te', 'hi', 'en'].includes(language)) {
    return response.status(400).json({ error: 'A sample and supported language are required.' });
  }
  try {
    const localized = await completeJson(
      'Translate only the provided facts and explanation into the requested language, preserving all amounts, names, references, and meaning. Keep the complaint in professional English and unchanged. Return JSON with keys facts and explanation.',
      { facts: data.facts, explanation: data.explanation, language }
    );
    response.json({
      ...data,
      facts: localized?.facts && typeof localized.facts === 'object' ? localized.facts : data.facts,
      explanation: typeof localized?.explanation === 'string' ? localized.explanation : data.explanation
    });
  } catch (error) {
    console.error('Sample localization failed:', error.message);
    response.status(502).json({ error: 'Could not change the sample language. Please try again.' });
  }
});

app.post('/api/pdf', (request, response) => {
  const complaint = typeof request.body?.complaint === 'string' ? request.body.complaint.trim() : '';
  if (!complaint) return response.status(400).json({ error: 'An English complaint is required.' });
  if (complaint.length > 12000) return response.status(413).json({ error: 'The complaint is too long.' });
  response.set({
    'Content-Type': 'application/pdf',
    'Content-Disposition': 'attachment; filename="complaint-english.pdf"'
  });
  response.send(createPdf(complaint));
});

app.listen(port, () => {
  console.log(`Complaint helper listening on http://localhost:${port}`);
});
