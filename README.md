# SpeakUp — Voice Complaint Helper

A mobile-friendly complaint drafting prototype for spoken Telugu, Hindi, and English. The app detects the language automatically, shows an editable transcript and complaint facts, drafts the final complaint in English, explains it in the speaker's language, and downloads an English PDF.

## Run locally

```powershell
npm install
Copy-Item .env.example .env
npm start
```

Open `http://localhost:3000` in a modern browser. Microphone access requires `localhost` or HTTPS. Put a transcription provider key in the local `.env` file as `TRANSCRIPTION_API_KEY`, then restart the app to enable live speech. Without API keys, language detection, fact extraction, drafting, and explanations use local rule-based/mock services; typing, the six demo cases, and PDF downloads still work.

## Run with Docker

Install Docker Desktop (or Docker Engine with the Compose plugin), then run this from the project directory:

```sh
docker compose up --build
```

Open `http://localhost:3000`. Press `Ctrl+C` to stop the app, or run `docker compose down` to remove its container. Docker Compose reads an optional `.env` file for service settings; copy `.env.example` to `.env` and add your API keys to enable live transcription or LLM features. The `.env` file is excluded from both the Docker build context and Git.

## Optional live services

- **Multilingual transcription:** Set `TRANSCRIPTION_PROVIDER=deepgram` and `DEEPGRAM_API_KEY` (or use `TRANSCRIPTION_API_KEY`) to use Deepgram Nova-3 multilingual transcription. The app hints Telugu, Hindi, and English and asks Deepgram to detect the language. To use OpenAI Whisper instead, set `TRANSCRIPTION_PROVIDER=openai` and `TRANSCRIPTION_API_KEY`. For example, Groq's Whisper endpoint is `https://api.groq.com/openai/v1/audio/transcriptions`; use the model name currently enabled for your Groq account.
- **LLM analysis:** Set `LLM_API_KEY` (and optionally `LLM_API_URL` and `LLM_MODEL`) to enable model-based detection fallback, structured fact extraction, English drafting, explanation, and sample localization. Without the key, explicit structured templates are selected by incident type (including scams, shopping issues, harassment, theft, lost property, and other incidents); these are less capable of understanding or translating free-form speech.

When configured, audio is sent to the configured transcription provider and complaint text/facts are sent to the configured LLM provider. Neither is stored by this app. Do not configure external services for sensitive complaints unless the user has been informed and the provider is approved for that data. Browser speech recognition depends on the browser's own online speech service and its configured recognition locale; when that fails, use a configured transcription provider, type the complaint, or try a sample.

## Product flow

1. The home screen has one primary microphone button and no language-selection step.
2. The transcript is automatically identified as Telugu, Hindi, or English. Users can correct the detected language after transcription.
3. Structured facts are shown in editable cards, using labels in the detected language.
4. The complaint preview and downloadable PDF are always generated in English.
5. A plain-language explanation is shown and can be read aloud using browser text-to-speech in the detected language.
6. Six offline samples cover UPI/job scams, online shopping fraud, and WhatsApp harassment or threats, with two samples per language.

## Services

- `server/services/transcription.js` — Deepgram or OpenAI-compatible transcription provider
- `server/services/language.js` — language detection and LLM fallback
- `server/services/extraction.js` — structured complaint fact extraction
- `server/services/drafting.js` — English complaint and native-language explanation
- `server/services/pdf.js` — downloadable English PDF generation
- `public/js/services/tts.js` — browser audio read-back
- `public/js/demos.js` — localized sample transcripts, facts, explanations, and complaint drafts

## Safety and privacy

This is a drafting helper, not legal advice. Review every field and fill missing personal details before submission. Audio is held in memory during transcription; the app does not persist transcripts, complaint facts, or PDFs.
