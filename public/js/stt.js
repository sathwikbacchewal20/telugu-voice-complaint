window.STT = (() => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  let transcriptionEnabled = false;
  let activeRecognition;
  let stopRecorder = () => {};
  const selectedLanguage = value => {
    if (!value) return null;
    const code = String(value).toLowerCase().split(/[-_]/)[0];
    return ['te', 'hi', 'en'].includes(code) ? code : null;
  };

  async function init() {
    try {
      const response = await fetch('/api/health');
      const health = await response.json();
      transcriptionEnabled = Boolean(health.transcription);
    } catch (error) {
      transcriptionEnabled = false;
    }
  }

  const ready = init();

  function available() {
    return transcriptionEnabled
      ? Boolean(navigator.mediaDevices?.getUserMedia && window.AudioContext)
      : Boolean(SpeechRecognition && navigator.mediaDevices?.getUserMedia);
  }

  function listen(done) {
    if (transcriptionEnabled && navigator.mediaDevices?.getUserMedia && window.AudioContext) {
      recordWithProvider(done).catch(() => window.voiceFailure('transcription-request'));
      return;
    }
    listenWithBrowser(done);
  }

  function listenWithBrowser(done) {
    if (!SpeechRecognition) {
      window.voiceFailure('unavailable');
      return;
    }
    const recognition = activeRecognition = new SpeechRecognition();
    const browserLanguage = String(navigator.language || '').toLowerCase().split(/[-_]/)[0];
    recognition.lang = { te: 'te-IN', hi: 'hi-IN', en: 'en-IN' }[browserLanguage] || 'en-IN';
    recognition.continuous = true;
    recognition.interimResults = true;
    let transcript = '';
    let completed = false;
    recognition.onresult = event => {
      transcript = [...event.results].map(result => result[0].transcript).join(' ');
      const live = document.querySelector('#live-transcript');
      if (live) live.textContent = transcript;
    };
    recognition.onerror = event => {
      completed = true;
      window.voiceFailure(event.error);
    };
    recognition.onend = () => {
      activeRecognition = null;
      if (!completed && transcript.trim()) done(transcript.trim(), LanguageService.detect(transcript));
      else if (!completed) window.voiceFailure('no-speech');
    };
    try {
      recognition.start();
    } catch (error) {
      window.voiceFailure(error.name === 'NotAllowedError' ? 'not-allowed' : 'unavailable');
    }
  }

  async function recordWithProvider(done) {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    const context = new AudioContext();
    const source = context.createMediaStreamSource(stream);
    const processor = context.createScriptProcessor(4096, 1, 1);
    const chunks = [];
    let lastVoice = Date.now();
    let detectedVoice = false;
    let closed = false;

    processor.onaudioprocess = event => {
      const chunk = new Float32Array(event.inputBuffer.getChannelData(0));
      chunks.push(chunk);
      if (chunk.some(value => Math.abs(value) > 0.035)) {
        detectedVoice = true;
        lastVoice = Date.now();
      }
      const live = document.querySelector('#live-transcript');
      if (live && !live.textContent) live.textContent = '🎙';
    };
    source.connect(processor);
    const silentOutput = context.createGain();
    silentOutput.gain.value = 0;
    processor.connect(silentOutput);
    silentOutput.connect(context.destination);

    const startedAt = Date.now();
    const timer = setInterval(() => {
      if ((detectedVoice && Date.now() - lastVoice > 1800) || Date.now() - startedAt > 120000) finish();
    }, 250);
    stopRecorder = finish;

    async function finish() {
      if (closed) return;
      closed = true;
      clearInterval(timer);
      processor.disconnect();
      silentOutput.disconnect();
      stream.getTracks().forEach(track => track.stop());
      const sampleRate = context.sampleRate;
      await context.close();
      if (!detectedVoice) {
        window.voiceFailure('no-speech');
        return;
      }

      try {
        const response = await fetch('/api/transcribe', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ audio: encodeWav(chunks, sampleRate) })
        });
        const result = await response.json();
        if (!response.ok) {
          const failure = result.code === 'TRANSCRIPTION_AUTH' ? 'transcription-auth'
            : result.code === 'TRANSCRIPTION_LIMIT' ? 'transcription-limit'
              : 'transcription-request';
          window.voiceFailure(failure);
          return;
        }
        if (!result.text?.trim()) {
          window.voiceFailure('no-speech');
          return;
        }
        done(result.text.trim(), selectedLanguage(result.detected_language) || LanguageService.detect(result.text));
      } catch (error) {
        window.voiceFailure('transcription-request');
      }
    }
  }

  function encodeWav(chunks, sampleRate) {
    const samples = chunks.reduce((all, chunk) => {
      all.push(...chunk);
      return all;
    }, []);
    const scale = sampleRate / 16000;
    const count = Math.floor(samples.length / scale);
    const buffer = new ArrayBuffer(44 + count * 2);
    const view = new DataView(buffer);
    const write = (offset, value) => [...value].forEach((character, i) => view.setUint8(offset + i, character.charCodeAt(0)));
    write(0, 'RIFF'); view.setUint32(4, 36 + count * 2, true); write(8, 'WAVEfmt ');
    view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true);
    view.setUint32(24, 16000, true); view.setUint32(28, 32000, true);
    view.setUint16(32, 2, true); view.setUint16(34, 16, true); write(36, 'data');
    view.setUint32(40, count * 2, true);
    for (let i = 0; i < count; i++) {
      const sample = samples[Math.floor(i * scale)] || 0;
      view.setInt16(44 + i * 2, Math.max(-1, Math.min(1, sample)) * 32767, true);
    }
    const bytes = new Uint8Array(buffer);
    let binary = '';
    for (let i = 0; i < bytes.length; i += 8192) binary += String.fromCharCode(...bytes.subarray(i, i + 8192));
    return btoa(binary);
  }

  function stop() {
    stopRecorder();
    activeRecognition?.stop();
  }

  return { available, listen, stop, ready, get on() { return transcriptionEnabled; } };
})();
