const $ = selector => document.querySelector(selector);
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

const COPY = {
  en: {
    speak: 'Describe your problem in any language', speakButton: 'Speak', submit: 'Continue', demo: 'Try a sample', type: 'Type instead',
    privacy: 'Your recording is used only to prepare this draft.', detected: 'Detected language',
    change: 'Change language', save: 'Use this language', cancel: 'Cancel', finish: 'Finish recording',
    transcript: 'Your transcript', facts: 'Complaint facts', issue: 'Complaint type',
    amount: 'Amount', date: 'Date / time', platform: 'Platform / seller',
    reference: 'Transaction / order reference', location: 'Location', item: 'Property / item',
    person: 'Person involved', time: 'Time', details: 'What happened',
    templateNotice: 'Structured draft: the complaint is tailored to the incident type and facts below. For deeper language understanding, configure an LLM key.',
    complaint: 'Final complaint in English.', explanation: 'Explanation in your language',
    download: 'Download English PDF', read: 'Read explanation aloud', regenerate: 'Update complaint',
    home: 'Start over', editHint: 'You can edit these facts before downloading.',
    types: {
      scam: 'Online payment / job scam', shopping: 'Online shopping fraud',
      harassment: 'WhatsApp harassment or threats', theft: 'Theft of property',
      lost_property: 'Lost property', other: 'Other complaint'
    },
    language: { te: 'Telugu', hi: 'Hindi', en: 'English' },
    explainText: 'This is a draft based on the details you shared. Review every detail, fill in any missing personal information, and submit it to the relevant authority. This is not legal advice.',
    listening: 'Listening… speak naturally.', unavailable: 'Speech recognition is unavailable. You can type your complaint or try a sample.',
    analyzing: 'Preparing your complaint…', error: 'Could not prepare your complaint. Please try again.',
    sampleLanguage: 'Sample language', eyebrow: 'VOICE-FIRST COMPLAINT HELPER',
    topNote: 'Your voice. Your rights.', footer: 'A helpful first draft, not legal advice. Review details before submitting.',
    voiceNetwork: 'The browser speech service could not connect. Set up a transcription API key in .env and restart the app, or type your complaint.',
    transcriptionConfigure: 'Live transcription is not configured. Add an OpenAI or compatible speech API key as TRANSCRIPTION_API_KEY in .env, restart the app, or type your complaint/use a sample.',
    voicePermission: 'Microphone access was blocked. Allow microphone access for this site in your browser settings, then try again.',
    voiceUnavailable: 'No speech was transcribed. Check your microphone and try again, or type your complaint.',
    transcriptionAuth: 'The transcription service rejected its API key. Check TRANSCRIPTION_API_KEY in .env, then restart the app. Do not paste the key here.',
    transcriptionLimit: 'The transcription service limit or account quota was reached. Check the provider account, or type your complaint.',
    transcriptionRequest: 'The transcription service could not process this recording. Check its API settings and try again, or type your complaint.',
    retry: 'Try speaking again'
  },
  te: {
    speak: 'మీ సమస్యను ఏ భాషలోనైనా చెప్పండి', speakButton: 'మాట్లాడండి', submit: 'కొనసాగించండి', demo: 'నమూనా చూడండి', type: 'టైప్ చేయండి',
    privacy: 'ఈ డ్రాఫ్ట్ తయారీకి మాత్రమే మీ రికార్డింగ్ ఉపయోగించబడుతుంది.', detected: 'గుర్తించిన భాష',
    change: 'భాష మార్చండి', save: 'ఈ భాషను ఉపయోగించండి', cancel: 'రద్దు', finish: 'రికార్డింగ్ ముగించండి',
    transcript: 'మీ ట్రాన్స్‌క్రిప్ట్', facts: 'ఫిర్యాదు వివరాలు', issue: 'ఫిర్యాదు రకం',
    amount: 'మొత్తం', date: 'తేదీ / సమయం', platform: 'ప్లాట్‌ఫారమ్ / విక్రేత',
    reference: 'లావాదేవీ / ఆర్డర్ రిఫరెన్స్', location: 'ప్రదేశం', item: 'వస్తువు',
    person: 'సంబంధిత వ్యక్తి', time: 'సమయం', details: 'ఏం జరిగింది',
    templateNotice: 'వివరాల ఆధారంగా ఈ ఫిర్యాదు రకం ప్రకారం డ్రాఫ్ట్ తయారైంది. మరింత భాషా విశ్లేషణ కోసం LLM కీని అమర్చండి.',
    complaint: 'Final complaint in English.', explanation: 'మీ భాషలో వివరణ',
    download: 'ఇంగ్లీష్ PDF డౌన్‌లోడ్', read: 'వివరణను వినండి', regenerate: 'ఫిర్యాదును నవీకరించండి',
    home: 'మళ్లీ ప్రారంభించండి', editHint: 'డౌన్‌లోడ్ చేసే ముందు ఈ వివరాలను సవరించవచ్చు.',
    types: {
      scam: 'ఆన్‌లైన్ చెల్లింపు / ఉద్యోగ మోసం', shopping: 'ఆన్‌లైన్ షాపింగ్ మోసం',
      harassment: 'వాట్సాప్ వేధింపులు లేదా బెదిరింపులు', theft: 'వస్తువు దొంగతనం',
      lost_property: 'తప్పిపోయిన వస్తువు', other: 'ఇతర ఫిర్యాదు'
    },
    language: { te: 'తెలుగు', hi: 'హిందీ', en: 'ఇంగ్లీష్' },
    explainText: 'మీరు అందించిన వివరాల ఆధారంగా ఈ డ్రాఫ్ట్ తయారైంది. ప్రతి వివరాన్ని పరిశీలించి, మిస్సైన వ్యక్తిగత సమాచారాన్ని నింపి సంబంధిత అధికారికి సమర్పించండి. ఇది న్యాయ సలహా కాదు.',
    listening: 'వింటున్నాం… సహజంగా మాట్లాడండి.', unavailable: 'స్పీచ్ రికగ్నిషన్ అందుబాటులో లేదు. ఫిర్యాదును టైప్ చేయండి లేదా నమూనాను ప్రయత్నించండి.',
    analyzing: 'మీ ఫిర్యాదును సిద్ధం చేస్తున్నాం…', error: 'ఫిర్యాదును సిద్ధం చేయలేకపోయాం. మళ్లీ ప్రయత్నించండి.',
    sampleLanguage: 'నమూనా భాష', eyebrow: 'వాయిస్ ఫిర్యాదు సహాయకం',
    topNote: 'మీ మాట. మీ హక్కు.', footer: 'ఇది ప్రారంభ డ్రాఫ్ట్ మాత్రమే, న్యాయ సలహా కాదు. సమర్పించే ముందు వివరాలు పరిశీలించండి.',
    voiceNetwork: 'బ్రౌజర్ స్పీచ్ సేవకు కనెక్ట్ కాలేకపోయింది. .env ఫైల్‌లో ట్రాన్స్‌క్రిప్షన్ API కీని అమర్చి యాప్‌ను మళ్లీ ప్రారంభించండి లేదా ఫిర్యాదును టైప్ చేయండి.',
    transcriptionConfigure: 'లైవ్ ట్రాన్స్‌క్రిప్షన్ సెటప్ కాలేదు. OpenAI లేదా దానికి అనుకూలమైన స్పీచ్ API కీని .env ఫైల్‌లో TRANSCRIPTION_API_KEY గా పెట్టి యాప్‌ను మళ్లీ ప్రారంభించండి; లేదా ఫిర్యాదును టైప్ చేయండి/నమూనా చూడండి.',
    voicePermission: 'మైక్రోఫోన్ అనుమతి నిలిపివేయబడింది. బ్రౌజర్ సెట్టింగ్స్‌లో ఈ సైట్‌కు మైక్రోఫోన్ అనుమతి ఇచ్చి మళ్లీ ప్రయత్నించండి.',
    voiceUnavailable: 'మాటలు ట్రాన్స్‌క్రైబ్ కాలేదు. మైక్రోఫోన్‌ను పరిశీలించి మళ్లీ ప్రయత్నించండి లేదా ఫిర్యాదును టైప్ చేయండి.',
    transcriptionAuth: 'ట్రాన్స్‌క్రిప్షన్ సేవ API కీని అంగీకరించలేదు. .env ఫైల్‌లో TRANSCRIPTION_API_KEY సరిచూసి యాప్‌ను మళ్లీ ప్రారంభించండి. కీని ఇక్కడ పంచుకోవద్దు.',
    transcriptionLimit: 'ట్రాన్స్‌క్రిప్షన్ సేవ పరిమితి లేదా ఖాతా కోటా చేరింది. ప్రొవైడర్ ఖాతాను పరిశీలించండి లేదా ఫిర్యాదును టైప్ చేయండి.',
    transcriptionRequest: 'ట్రాన్స్‌క్రిప్షన్ సేవ ఈ రికార్డింగ్‌ను ప్రాసెస్ చేయలేకపోయింది. API సెట్టింగ్స్ పరిశీలించి మళ్లీ ప్రయత్నించండి లేదా ఫిర్యాదును టైప్ చేయండి.',
    retry: 'మళ్లీ మాట్లాడండి'
  },
  hi: {
    speak: 'अपनी समस्या किसी भी भाषा में बताएं', speakButton: 'बोलें', submit: 'आगे बढ़ें', demo: 'एक नमूना देखें', type: 'टाइप करें',
    privacy: 'आपकी रिकॉर्डिंग केवल यह ड्राफ़्ट तैयार करने के लिए उपयोग होती है।', detected: 'पहचानी गई भाषा',
    change: 'भाषा बदलें', save: 'यह भाषा चुनें', cancel: 'रद्द करें', finish: 'रिकॉर्डिंग पूरी करें',
    transcript: 'आपकी ट्रांसक्रिप्ट', facts: 'शिकायत के तथ्य', issue: 'शिकायत का प्रकार',
    amount: 'राशि', date: 'तारीख / समय', platform: 'प्लेटफ़ॉर्म / विक्रेता',
    reference: 'लेन-देन / ऑर्डर संदर्भ', location: 'स्थान', item: 'वस्तु / संपत्ति',
    person: 'संबंधित व्यक्ति', time: 'समय', details: 'क्या हुआ',
    templateNotice: 'यह ड्राफ़्ट चुने गए घटना प्रकार और तथ्यों के अनुसार बनाया गया है। बेहतर भाषा-विश्लेषण के लिए LLM key सेट करें।',
    complaint: 'Final complaint in English.', explanation: 'आपकी भाषा में व्याख्या',
    download: 'अंग्रेज़ी PDF डाउनलोड करें', read: 'व्याख्या सुनें', regenerate: 'शिकायत अपडेट करें',
    home: 'फिर से शुरू करें', editHint: 'डाउनलोड करने से पहले इन तथ्यों को संपादित कर सकते हैं।',
    types: {
      scam: 'ऑनलाइन भुगतान / नौकरी धोखाधड़ी', shopping: 'ऑनलाइन खरीदारी धोखाधड़ी',
      harassment: 'WhatsApp उत्पीड़न या धमकी', theft: 'संपत्ति की चोरी',
      lost_property: 'खोई हुई वस्तु', other: 'अन्य शिकायत'
    },
    language: { te: 'तेलुगु', hi: 'हिन्दी', en: 'अंग्रेज़ी' },
    explainText: 'यह ड्राफ़्ट आपके बताए विवरणों पर आधारित है। सभी जानकारी जाँचें, छूटी हुई निजी जानकारी भरें और संबंधित प्राधिकरण को दें। यह कानूनी सलाह नहीं है।',
    listening: 'सुन रहे हैं… सामान्य रूप से बोलें।', unavailable: 'वाक् पहचान उपलब्ध नहीं है। शिकायत टाइप करें या नमूना देखें।',
    analyzing: 'आपकी शिकायत तैयार हो रही है…', error: 'शिकायत तैयार नहीं हो सकी। कृपया फिर कोशिश करें।',
    sampleLanguage: 'नमूने की भाषा', eyebrow: 'आवाज़ से शिकायत सहायक',
    topNote: 'आपकी आवाज़। आपके अधिकार।', footer: 'यह शुरुआती मसौदा है, कानूनी सलाह नहीं। जमा करने से पहले सभी विवरण जाँचें।',
    voiceNetwork: 'ब्राउज़र की वाक् सेवा से संपर्क नहीं हो सका। .env में transcription API key जोड़कर ऐप फिर शुरू करें, या शिकायत टाइप करें।',
    transcriptionConfigure: 'लाइव ट्रांसक्रिप्शन सेट नहीं है। OpenAI या compatible speech API key को .env में TRANSCRIPTION_API_KEY के रूप में जोड़ें और ऐप फिर शुरू करें; या शिकायत टाइप करें/नमूना देखें।',
    voicePermission: 'माइक्रोफ़ोन की अनुमति बंद है। ब्राउज़र सेटिंग में इस साइट को माइक्रोफ़ोन की अनुमति दें और फिर कोशिश करें।',
    voiceUnavailable: 'आवाज़ ट्रांसक्राइब नहीं हुई। माइक्रोफ़ोन जाँचकर फिर कोशिश करें या शिकायत टाइप करें।',
    transcriptionAuth: 'Transcription सेवा ने API key अस्वीकार की। .env में TRANSCRIPTION_API_KEY जाँचें और ऐप फिर शुरू करें। Key यहाँ साझा न करें।',
    transcriptionLimit: 'Transcription सेवा की सीमा या खाते का quota पूरा हो गया है। Provider खाता जाँचें या शिकायत टाइप करें।',
    transcriptionRequest: 'Transcription सेवा यह recording प्रोसेस नहीं कर सकी। API सेटिंग जाँचें और फिर कोशिश करें, या शिकायत टाइप करें।',
    retry: 'फिर से बोलें'
  }
};

const state = { language: 'en', override: null, transcript: '', data: null, demo: false };
const text = key => COPY[state.language]?.[key] ?? COPY.en[key];
const render = html => {
  $('#app').innerHTML = html;
  document.documentElement.lang = state.language;
  $('.topbar-note').textContent = text('topNote');
  $('.footer').textContent = text('footer');
};
const languageLabel = code => COPY[state.language].language[code] || COPY.en.language[code];

function home() {
  state.data = null;
  state.transcript = '';
  state.override = null;
  state.demo = false;
  render(`
    <section class="hero">
      <div class="eyebrow">${escapeHtml(text('eyebrow'))}</div>
      <h1>మీ సమస్యను ఏ భాషలోనైనా చెప్పండి</h1>
      <h1 lang="hi">अपनी समस्या किसी भी भाषा में बताएं</h1>
      <h1 lang="en">Describe your problem in any language</h1>
      <button class="mic" id="speak" aria-label="${escapeHtml(text('speakButton'))}" onclick="startRecording()">🎙</button>
      <div class="mic-label">${escapeHtml(text('speakButton'))}</div>
      <p class="privacy">${escapeHtml(text('privacy'))}</p>
      <button class="text-button" onclick="showTyping()">${escapeHtml(text('type'))}</button>
    </section>
    <section class="samples">
      <h2>${escapeHtml(text('demo'))}</h2>
      <div class="sample-grid">${DEMO_CASES.map((sample, index) => `
        <button class="sample-card" onclick="openDemo(${index})">
          <span class="sample-language">${escapeHtml(COPY[state.language].language[sample.language])}</span>
          <strong>${escapeHtml(COPY[state.language].types[sample.type])}</strong>
          <span>${escapeHtml(sample.shortTitle)}</span>
        </button>`).join('')}
      </div>
    </section>`);
}

function startRecording() {
  STT.ready.then(() => {
    if (!STT.on) {
      voiceFailure('transcription-configure');
      return;
    }
    if (!STT.available()) {
      voiceFailure('unavailable');
      return;
    }
    beginRecording();
  });
}

function beginRecording() {
  if (!window.STT || !STT.available()) {
    render(`<section class="card"><p>${escapeHtml(text('unavailable'))}</p><button class="button" onclick="showTyping()">${escapeHtml(text('type'))}</button></section>`);
    return;
  }
  render(`<section class="listening">
    <div class="pulse">🎙</div><h2>${escapeHtml(text('listening'))}</h2>
    <p id="live-transcript"></p><button class="button secondary" onclick="STT.stop()">${escapeHtml(COPY[state.language].finish)}</button>
  </section>`);
  STT.listen((transcript, detected) => prepare(transcript, detected));
}

function showTyping() {
  render(`<section class="card"><h2>${escapeHtml(text('transcript'))}</h2>
    <textarea id="typed-transcript" rows="6" placeholder="${escapeHtml(text('speak'))}"></textarea>
    <button class="button" onclick="submitTyped()">${escapeHtml(text('submit'))}</button>
  </section>`);
}

function voiceFailure(reason) {
  const message = reason === 'network' ? text('voiceNetwork')
    : reason === 'not-allowed' || reason === 'service-not-allowed' ? text('voicePermission')
      : reason === 'transcription-configure' ? text('transcriptionConfigure')
        : reason === 'transcription-auth' ? text('transcriptionAuth')
        : reason === 'transcription-limit' ? text('transcriptionLimit')
          : reason === 'transcription-request' ? text('transcriptionRequest')
            : text('voiceUnavailable');
  render(`<section class="card error" role="alert">
    <p>${escapeHtml(message)}</p>
    <button class="button" onclick="startRecording()">${escapeHtml(text('retry'))}</button>
    <button class="button secondary" onclick="showTyping()">${escapeHtml(text('type'))}</button>
    <button class="text-button" onclick="home()">${escapeHtml(text('demo'))}</button>
  </section>`);
}

function submitTyped() {
  const transcript = $('#typed-transcript').value.trim();
  if (transcript) prepare(transcript);
}

async function prepare(transcript, detected = null) {
  state.transcript = transcript;
  state.demo = false;
  state.language = detected || LanguageService.detect(transcript);
  render(`<section class="card busy" aria-live="polite">${escapeHtml(text('analyzing'))}</section>`);
  try {
    const response = await fetch('/api/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ transcript, language: state.override || undefined })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || text('error'));
    state.data = result;
    state.language = result.language;
    showResult();
  } catch (error) {
    render(`<section class="card error">${escapeHtml(error.message || text('error'))}
      <button class="button secondary" onclick="showTyping()">${escapeHtml(text('type'))}</button></section>`);
  }
}

function openDemo(index) {
  const sample = DEMO_CASES[index];
  state.demo = true;
  state.language = sample.language;
  state.transcript = sample.transcript;
  state.data = { ...structuredClone(sample), complaint: sample.complaint.replaceAll('\\n', '\n') };
  showResult();
}

function showResult() {
  const t = text;
  const labels = {
    amount: t('amount'), date: t('date'), platform: t('platform'),
    time: t('time'), location: t('location'), item: t('item'), person: t('person'),
    reference: t('reference'), details: t('details')
  };
  const facts = state.data.facts || {};
  const fields = Object.keys(labels).filter(key => facts[key] != null).map(key => `
    <label class="fact"><span>${escapeHtml(labels[key])}</span>
      <input data-fact="${key}" value="${escapeHtml(facts[key])}"></label>`).join('');
  const detected = languageLabel(state.data.language);
  const explain = state.data.explanation || t('explainText');
  render(`
    <section class="result-head">
      <div class="detected"><span>${escapeHtml(t('detected'))}:</span> <strong>${escapeHtml(detected)}</strong>
        <button class="text-button compact" onclick="showLanguagePicker()">${escapeHtml(t('change'))}</button></div>
      <div id="language-picker"></div>
      ${state.demo ? `<div class="demo-badge">${escapeHtml(t('sampleLanguage'))}: ${escapeHtml(detected)}</div>` : ''}
    </section>
    <section class="transcript card">
      <h2>${escapeHtml(t('transcript'))}</h2>
      <p lang="${escapeHtml(state.data.language)}" dir="${state.data.language === 'en' ? 'ltr' : 'auto'}">${escapeHtml(state.transcript)}</p>
    </section>
    <section class="facts card">
      <div class="section-title"><h2>${escapeHtml(t('facts'))}</h2><span>${escapeHtml(t('editHint'))}</span></div>
      <div class="fact-grid">
        <label class="fact"><span>${escapeHtml(t('issue'))}</span>
          <select data-fact="type">${Object.keys(COPY[state.language].types).map(type => `<option value="${type}" ${state.data.type === type ? 'selected' : ''}>${escapeHtml(COPY[state.language].types[type])}</option>`).join('')}</select>
        </label>${fields || `<p>${escapeHtml(t('details'))}</p>`}
      </div>
      <button class="button secondary" onclick="updateComplaint()">${escapeHtml(t('regenerate'))}</button>
    </section>
    <section class="complaint card">
      <div class="complaint-heading"><span class="english-tag">ENGLISH · OFFICIAL DRAFT</span><h2>Final complaint in English.</h2>
        ${state.data.draftMode === 'llm' ? '' : `<p class="draft-mode">${escapeHtml(t('templateNotice'))}</p>`}
      </div>
      <article id="complaint-text" class="paper">${escapeHtml(state.data.complaint)}</article>
      <button class="button" onclick="downloadPdf()">${escapeHtml(t('download'))}</button>
    </section>
    <section class="explanation card">
      <h2>${escapeHtml(t('explanation'))}</h2>
      <p id="explanation-text" lang="${escapeHtml(state.data.language)}">${escapeHtml(explain)}</p>
      <button class="button secondary" onclick="TTSService.speak($('#explanation-text').textContent, state.data.language)">${escapeHtml(t('read'))} 🔊</button>
    </section>
    <button class="text-button start-over" onclick="home()">${escapeHtml(t('home'))}</button>`);
}

function showLanguagePicker() {
  $('#language-picker').innerHTML = `<div class="language-picker">
    ${['te', 'hi', 'en'].map(code => `<button class="language-option" onclick="changeLanguage('${code}')">${escapeHtml(languageLabel(code))}</button>`).join('')}
    <button class="text-button compact" onclick="$('#language-picker').innerHTML=''">${escapeHtml(text('cancel'))}</button>
  </div>`;
}

async function changeLanguage(language) {
  state.override = language;
  try {
    if (state.demo) {
      state.data = await LanguageService.changeDemoLanguage(state.data, language);
      state.data.language = language;
      state.language = language;
      showResult();
      return;
    }
    await prepare(state.transcript, language);
  } catch (error) {
    $('#language-picker').insertAdjacentHTML('beforeend', `<p class="inline-error">${escapeHtml(error.message || text('error'))}</p>`);
  }
}

async function updateComplaint() {
  const facts = Object.fromEntries([...document.querySelectorAll('[data-fact]')].map(input => [input.dataset.fact, input.value]));
  state.data.facts = facts;
  state.data.type = facts.type || state.data.type;
  try {
    const response = await fetch('/api/draft', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ transcript: state.transcript, language: state.data.language, type: state.data.type, facts })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || text('error'));
    state.data.complaint = result.complaint;
    $('#complaint-text').textContent = result.complaint;
  } catch (error) {
    $('#complaint-text').insertAdjacentHTML('beforebegin', `<p class="inline-error">${escapeHtml(error.message || text('error'))}</p>`);
  }
}

async function downloadPdf() {
  const complaint = $('#complaint-text').innerText.trim();
  try {
    const response = await fetch('/api/pdf', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ complaint })
    });
    if (!response.ok) throw new Error((await response.json()).error || text('error'));
    const url = URL.createObjectURL(await response.blob());
    const link = document.createElement('a');
    link.href = url;
    link.download = 'complaint-english.pdf';
    link.click();
    URL.revokeObjectURL(url);
  } catch (error) {
    $('#complaint-text').insertAdjacentHTML('beforebegin', `<p class="inline-error">${escapeHtml(error.message || text('error'))}</p>`);
  }
}

home();
