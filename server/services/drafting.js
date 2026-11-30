import { completeJson, llmConfigured } from './llm.js';

const TYPE_NAMES = {
  scam: 'online payment or job scam',
  shopping: 'online shopping complaint',
  harassment: 'online harassment or threats',
  theft: 'theft of personal property',
  lost_property: 'loss of personal property',
  other: 'the incident described below'
};

const EXPLANATIONS = {
  te: 'మీరు అందించిన వివరాల ఆధారంగా ఈ డ్రాఫ్ట్ తయారైంది. ప్రతి వివరాన్ని పరిశీలించి, మిస్సైన వ్యక్తిగత సమాచారాన్ని నింపి సంబంధిత అధికారికి సమర్పించండి. ఇది న్యాయ సలహా కాదు.',
  hi: 'यह ड्राफ़्ट आपके बताए विवरणों पर आधारित है। सभी जानकारी जाँचें, छूटी हुई निजी जानकारी भरें और संबंधित प्राधिकरण को दें। यह कानूनी सलाह नहीं है।',
  en: 'This is a draft based on the details you shared. Review every detail, fill in any missing personal information, and submit it to the relevant authority. This is not legal advice.'
};

export function complaintGenerationMode() {
  return llmConfigured() ? 'llm' : 'structured-template';
}

function englishText(value, language) {
  return language === 'en' && typeof value === 'string'
    && (/^[\x20-\x7e]*$/.test(value) || /^₹[\d,]+$/.test(value))
    ? value.trim()
    : '';
}

function itemName(facts) {
  return englishText(facts.item, 'en') || ({
    'వాలెట్': 'wallet', 'పర్సు': 'purse', 'ఫోన్': 'mobile phone', 'మొబైల్': 'mobile phone',
    'బ్యాగ్': 'bag', 'బైక్': 'motorcycle', 'बटुआ': 'wallet', 'फोन': 'mobile phone',
    'मोबाइल': 'mobile phone', 'बैग': 'bag', 'पर्स': 'purse'
  }[facts.item] || 'personal property');
}

function incidentDate(facts) {
  const date = englishText(facts.date, 'en');
  const time = englishText(facts.time, 'en');
  const normalizedTime = time?.replace(/^at\s+/i, '');
  if (date && normalizedTime) return `${date} at ${normalizedTime}`;
  if (date) return date;
  return normalizedTime ? `at ${normalizedTime}` : '';
}

function location(facts) {
  return englishText(facts.location, 'en') || '';
}

function narrative(type, language, facts, transcript) {
  const date = incidentDate(facts);
  const place = location(facts);
  const when = date ? ` ${/^(?:on|at)\b/i.test(date) ? date : `on ${date}`}` : '';
  const where = place ? ` at ${place}` : '';
  const platform = englishText(facts.platform, 'en');
  const item = itemName(facts);
  const person = englishText(facts.person, 'en');

  if (type === 'other') {
    const description = englishText(facts.details, language) || englishText(transcript, language);
    if (description) return `I wish to report the following incident: ${description}`;
  }
  if (type === 'scam') {
    return `I wish to report a suspected ${platform?.toLowerCase().includes('upi') ? 'UPI payment' : 'online payment or job'} scam${platform ? ` involving ${platform}` : ''}${when}${where}. I request that the payment and recipient details be reviewed.`;
  }
  if (type === 'shopping') {
    return `I wish to complain about an online purchase${item !== 'personal property' ? ` of ${item}` : ''}${platform ? ` through ${platform}` : ''}${when}. I am seeking an appropriate resolution for the issue with this order.`;
  }
  if (type === 'harassment') {
    return `I wish to report harassment or threatening messages${platform ? ` through ${platform}` : ' through an online messaging service'}${when}. The conduct has caused me concern, and I request assistance to prevent it from continuing.`;
  }
  if (type === 'theft') {
    return `I wish to report that my ${item} was taken${person ? ` by ${person}` : ''}${when}${where}.`;
  }
  if (type === 'lost_property') {
    return `I wish to report the loss of my ${item}${when}${where}. I last recall having the item at the location and time stated in the facts below.`;
  }
  return `I wish to report the incident described in the facts below${when}${where}. I request that the matter be recorded and reviewed.`;
}

function relatedDetails(type, facts) {
  const entries = [];
  const amount = englishText(facts.amount, 'en');
  const platform = englishText(facts.platform, 'en');
  const reference = englishText(facts.reference, 'en');
  const place = location(facts);
  const date = incidentDate(facts);
  const item = englishText(facts.item, 'en');
  const person = englishText(facts.person, 'en');

  if (amount) {
    entries.push(type === 'theft' || type === 'lost_property'
      ? `Amount stated with the property: ${amount}.`
      : `Amount involved: ${amount}.`);
  }
  if (type === 'scam' || type === 'shopping') {
    if (platform) entries.push(`Platform or seller: ${platform}.`);
    if (reference) entries.push(`Transaction/order reference: ${reference}.`);
  } else if (platform) entries.push(`Communication channel: ${platform}.`);
  if (type === 'theft' || type === 'lost_property') {
    if (item) entries.push(`Property: ${item}.`);
    if (person) entries.push(`Person involved: ${person}.`);
    if (place) entries.push(`Location: ${place}.`);
    else if (facts.location) entries.push('Location: [please enter the location in English after reviewing your transcript].');
    if (date) entries.push(`Date/time: ${date}.`);
    if (reference) entries.push(`Identifying reference: ${reference}.`);
  }
  return entries;
}

export async function draftComplaint(transcript, language, type, facts = {}) {
  const safeType = TYPE_NAMES[type] ? type : 'other';
  const result = await completeJson(
    'Understand the incident and write a specific, professional complaint entirely in English for the appropriate authority. Tailor the subject, addressee, incident narrative, requested remedy/action, and follow-up to the complaint type. This is not a one-size-fits-all template. Use only facts supplied; never invent names, dates, locations, evidence, legal provisions, or claims. Translate non-English facts accurately to English. Use clear placeholders for missing personal information. Include only relevant facts, and do not call lost property a theft unless the speaker says somebody took it. Return JSON {"complaint":"..."}',
    { transcript, language, type: safeType, facts }
  );
  if (typeof result?.complaint === 'string' && result.complaint.trim()) {
    return result.complaint.trim();
  }

  const recipient = safeType === 'shopping'
    ? 'The Grievance Officer\n[Seller / Platform]'
    : safeType === 'lost_property' || safeType === 'theft' || safeType === 'other'
      ? 'The Officer-in-Charge\n[Nearest Police Station]'
      : 'The Officer-in-Charge\nCyber Crime Police Station';
  const subject = {
    scam: 'online payment / job scam',
    shopping: 'online purchase and request for resolution',
    harassment: 'online harassment or threats',
    theft: `theft of ${itemName(facts)}`,
    lost_property: `loss of ${itemName(facts)}`,
    other: 'the incident described below'
  }[safeType];
  const details = relatedDetails(safeType, facts);
  const request = {
    scam: 'I request that the payment and recipient details be examined and that appropriate action be taken. Please advise me on any additional information required.',
    shopping: 'I request that you investigate the order and provide a suitable resolution, such as a replacement or refund where appropriate. Please respond in writing.',
    harassment: 'I request that the messages and sender details be reviewed and that appropriate steps be taken to prevent further harassment or threats.',
    theft: 'I request that this incident be recorded and investigated, and that steps be taken to trace and recover my property if possible.',
    lost_property: 'I request that this loss be recorded and that I be contacted if the property is found or handed in.',
    other: 'I request that this complaint be recorded, reviewed, and referred to the appropriate authority if necessary.'
  }[safeType];
  const evidence = safeType === 'scam'
    ? 'I can provide relevant payment records and communications for review.'
    : safeType === 'shopping'
      ? 'I can provide the order confirmation, invoice, and photographs or other records available to me.'
      : safeType === 'harassment'
        ? 'I can provide copies or screenshots of the messages and the sender details available to me.'
        : 'I will provide any identifying information and supporting records available to me.';
  return [
    'To',
    recipient,
    '',
    `Subject: Complaint regarding ${subject}`,
    '',
    'Respected Sir/Madam,',
    '',
    narrative(safeType, language, facts, transcript),
    ...details,
    '',
    request,
    evidence,
    '',
    'Yours faithfully,',
    'Name: ____________________',
    'Address / contact details: ____________________',
    'Date: ____________________'
  ].join('\n');
}

export async function explainComplaint(transcript, language, complaint, type, facts) {
  const result = await completeJson(
    'Explain this English complaint in the user language specified. Use simple, clear language. Do not add facts or legal advice. Return JSON {"explanation":"..."}',
    { transcript, language, complaint }
  );
  return typeof result?.explanation === 'string' && result.explanation.trim()
    ? result.explanation.trim()
    : fallbackExplanation(language, type, facts);
}

function fallbackExplanation(language, type, facts) {
  const subject = TYPE_NAMES[type] || TYPE_NAMES.other;
  const amount = facts.amount || '';
  const reference = facts.reference || '';
  if (language === 'te') {
    return `ఈ ఇంగ్లీష్ ఫిర్యాదు ${subject} గురించి. ${facts.location ? `సంఘటన స్థలం: ${facts.location}. ` : ''}${facts.item ? `వస్తువు: ${facts.item}. ` : ''}${amount ? `మొత్తం: ${amount}. ` : ''}${reference ? `రిఫరెన్స్: ${reference}. ` : ''}మీ పేరు, సంప్రదింపు వివరాలు నింపి సమర్పించే ముందు అన్ని వివరాలు పరిశీలించండి. ఇది న్యాయ సలహా కాదు.`;
  }
  if (language === 'hi') {
    return `यह अंग्रेज़ी शिकायत ${subject} के बारे में है। ${facts.location ? `घटना का स्थान: ${facts.location}। ` : ''}${facts.item ? `वस्तु: ${facts.item}। ` : ''}${amount ? `राशि: ${amount}। ` : ''}${reference ? `संदर्भ: ${reference}। ` : ''}अपना नाम और संपर्क जानकारी भरें और जमा करने से पहले सभी विवरण जाँचें। यह कानूनी सलाह नहीं है।`;
  }
  return `${EXPLANATIONS.en}${amount ? ` Amount noted: ${amount}.` : ''}${reference ? ` Reference noted: ${reference}.` : ''}`;
}
