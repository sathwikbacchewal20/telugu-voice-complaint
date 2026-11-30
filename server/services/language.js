import { completeJson } from './llm.js';

export async function detectLanguage(transcript, requestedLanguage) {
  if (['te', 'hi', 'en'].includes(requestedLanguage)) return requestedLanguage;
  if (/[ఀ-౿]/u.test(transcript)) return 'te';
  if (/[ऀ-ॿ]/u.test(transcript)) return 'hi';

  const roman = transcript.toLowerCase();
  if (/\b(namaste|mujhe|maine|paise|bheja|dhamki|shikayat|kharida|mila|kiya|hai|nahi)\b/.test(roman)) return 'hi';
  if (/\b(naku|naaku|nenu|chesanu|pampin|mosam|donga|chepparu|ledu|undi|avunu)\b/.test(roman)) return 'te';

  const result = await completeJson(
    'Identify whether this transcript is Telugu, Hindi, or English. Return only JSON: {"language":"te|hi|en"}. For transliterated speech, infer the spoken language.',
    { transcript }
  );
  return ['te', 'hi', 'en'].includes(result?.language) ? result.language : 'en';
}
