window.TTSService = {
  speak(value, language) {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
      throw new Error('Text-to-speech is not supported by this browser.');
    }
    const utterance = new SpeechSynthesisUtterance(value);
    utterance.lang = { te: 'te-IN', hi: 'hi-IN', en: 'en-IN' }[language] || 'en-IN';
    utterance.rate = 0.92;
    speechSynthesis.cancel();
    speechSynthesis.speak(utterance);
  }
};
