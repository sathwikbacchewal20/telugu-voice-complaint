window.LanguageService = {
  detect(value) {
    if (/[ఀ-౿]/u.test(value)) return 'te';
    if (/[ऀ-ॿ]/u.test(value)) return 'hi';
    const text = value.toLowerCase();
    if (/\b(namaste|mujhe|maine|paise|bheja|dhamki|shikayat|kharida|mila|kiya)\b/.test(text)) return 'hi';
    if (/\b(naku|naaku|nenu|chesanu|chేసాను|pampin|mosam|donga|chepparu|ledu)\b/.test(text)) return 'te';
    return 'en';
  },
  async changeDemoLanguage(data, language) {
    const response = await fetch('/api/localize', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data, language })
    });
    if (!response.ok) {
      const result = await response.json().catch(() => ({}));
      throw new Error(result.error || 'Could not change the sample language.');
    }
    return response.json();
  }
};
