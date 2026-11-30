import { completeJson } from './llm.js';

const TYPES = ['scam', 'shopping', 'harassment', 'theft', 'lost_property', 'other'];
const TYPE_TERMS = {
  scam: /\b(?:upi|scam|fraud|cheat(?:ed)?|job offer|employment|registration fee|verification fee|sent money|transferred money)\b|మోసం|ఉద్యోగ|నకిలీ ఉద్యోగ|पैसे भेज|धोखा|नौकरी|फीस|ठगी/giu,
  shopping: /\b(?:online order|ordered|purchase|bought|shopping|seller|delivered|refund|replacement|wrong item|damaged item|empty parcel)\b|ఆర్డర్|కొన్న|వస్తువు|రిఫండ్|ऑर्डर|खरीदा|विक्रेता|रिफंड/giu,
  harassment: /\b(?:whatsapp|threat|threatening|harass(?:ment|ed)?|blackmail|abusive messages|private photos)\b|బెదిరి|వేధి|బ్లాక్‌మెయిల్|धमकी|परेशान|ब्लैकमेल/giu,
  theft: /\b(?:stole|stolen|snatched|robbed|theft|someone took|was taken|pickpocket(?:ed)?)\b|దొంగతనం|దొంగిలించ|లాక్కొ|దోచు|donga(?:tanam)?|చోరీ|चोरी|छीन|लूट/giu,
  lost_property: /\b(?:lost(?:ed)?|misplaced|went missing|missing|cannot find|can't find|could not find|couldn't find)\b|పోగొట్ట|కనిపించటం లేదు|దొరకటం లేదు|వెతికి\s*పెట్ట|వెతికిపెట్ట|ढूंढ|तलाश|खो गया|खो गई|गुम हो|नहीं मिल रहा|नहीं मिल रही/giu
};

function guessType(transcript) {
  if (/\b(?:job|employment)\b|\bpaid\s+\d+\b/i.test(transcript)) return 'scam';
  if (/\bthreats?\b/i.test(transcript)) return 'harassment';
  const scored = Object.entries(TYPE_TERMS).map(([type, pattern]) => [
    type,
    [...transcript.matchAll(pattern)].length
  ]);
  scored.sort((a, b) => b[1] - a[1]);
  return scored[0][1] ? scored[0][0] : 'other';
}

function extractFallback(transcript) {
  const amount = transcript.match(/(?:₹|rs\.?\s*|INR\s*)([\d,]+)|([\d,]+)\s*(?:rupees|rupee|రూపాయలు|रुपये)|\b(?:amount|paid|paying|worth|రూ(?:పాయలు)?|राशि|कीमत|మొత్తం)\s*(?:of|ఇది|था|थी|है|:)?\s*(?:₹|rs\.?\s*)?([\d,]{3,})\b/i);
  const reference = transcript.match(/\b(?:transaction|txn|reference|ref(?:erence)?|order|tracking|ticket|complaint|case|ట్రాన్సాక్షన్|లావాదేవీ|ఆర్డర్|लेनदेन|आदेश)\s*(?:id|no\.?|number|నంబరు|సంఖ్య|आईडी|नंबर)?\s*[:#-]?\s*([A-Z0-9][A-Z0-9/-]{5,})\b/i);
  const platform = transcript.match(/WhatsApp|Telegram|Instagram|Facebook|Amazon|Flipkart|QuickBuy|ShopKart|DealBasket|Paytm|PhonePe|Google Pay|UPI/iu);
  const date = transcript.match(/\b(?:today|yesterday|last\s+(?:week|month|night)|this\s+morning|last\s+night|\d{1,2}[/-]\d{1,2}(?:[/-]\d{2,4})?)\b|నిన్న|ఈ రోజు|గత వారం|आज|कल|पिछले सप्ताह/iu);
  const time = transcript.match(/\b(?:at\s+\d{1,2}(?::\d{2})?(?:\s*(?:am|pm|o['’]?clock|clock)\b)?(?:\s+(?:in the\s+)?(?:morning|afternoon|evening|night)\b)?|\d{1,2}(?::\d{2})?\s*(?:am|pm|o['’]?clock|clock)\b(?:\s+(?:in the\s+)?(?:morning|afternoon|evening|night)\b)?)|సాయంత్రం|ఉదయం|రాత్రి|शाम|सुबह|रात/iu);
  const place = transcript.match(/\b(?:at|near|outside|inside)\s+(?:the\s+)?([a-z][\w'-]*(?:\s+(?!which\b|that\b|with\b|amount\b|has\b|at\b|on\b|in\b|and\b|can\b)[a-z][\w'-]*){0,3})/i);
  const nativePlace = transcript.match(/([\u0C00-\u0C7F]+(?:\s+[\u0C00-\u0C7F]+){0,2}?)\s*(?:రైల్వే\s*స్టేషన్|రైల్వేస్టేషన్|స్టేషన్|బస్\s*స్టాండ్|మార్కెట్|రోడ్)(?:లో|వద్ద)?|([\u0900-\u097F]+(?:\s+[\u0900-\u097F]+){0,2}?)\s*(?:रेलवे\s*स्टेशन|स्टेशन|बस\s*स्टैंड|बाज़ार|बाजार)(?:में|पर)?/u);
  const item = transcript.match(/\b(?:wallet|purse|mobile(?:\s+phone)?|phone|laptop|bag|jewellery|jewelry|vehicle|bike|car|chain|headphones|headphone|parcel|package)\b|వాలెట్|ఫోన్|మొబైల్|బ్యాగ్|బైక్|పర్సు|बटुआ|फोन|मोबाइल|बैग|पर्स/iu);
  const actor = transcript.match(/\b(?:a person|someone|an unknown person|my neighbour|my neighbor|a caller|the seller|the delivery person|former colleague)\b|ఒక వ్యక్తి|ఎవరో|ఒకరు|कोई व्यक्ति|एक व्यक्ति|पड़ोसी/iu);
  const location = place?.[1] || nativePlace?.[1] || nativePlace?.[2];
  const wordAmount = /(?:ఇరవై\s*వేలు|ఇరవై\s*వేల|बीस\s*हज़ार|बीस\s*हजार)/iu.test(transcript) ? '20,000'
    : /(?:పది\s*వేలు|పది\s*వేల|दस\s*हज़ार|दस\s*हजार)/iu.test(transcript) ? '10,000'
      : /(?:ఐదు\s*వేలు|ఐదు\s*వేల|पाँच\s*हज़ार|पांच\s*हजार|पाँच\s*हजार)/iu.test(transcript) ? '5,000'
        : null;
  const rawAmount = amount?.[1] || amount?.[2] || amount?.[3] || wordAmount;
  const amountValue = rawAmount
    ? new Intl.NumberFormat('en-IN').format(Number(rawAmount.replaceAll(',', '')))
    : null;

  return {
    type: guessType(transcript),
    facts: {
      ...(amountValue ? { amount: `₹${amountValue}` } : {}),
      ...(platform ? { platform: platform[0] } : {}),
      ...(reference ? { reference: reference[1] } : {}),
      ...(date ? { date: date[0] } : {}),
      ...(time ? { time: time[0] } : {}),
      ...(location ? { location } : {}),
      ...(item ? { item: item[0] } : {}),
      ...(actor ? { person: actor[0] } : {}),
      details: transcript
    }
  };
}

export async function extractFacts(transcript, language) {
  const fallback = extractFallback(transcript);
  const result = await completeJson(
    `Classify this real-world complaint as exactly one of: scam, shopping, harassment, theft, lost_property, other. Use theft only when the speaker says somebody took the property; use lost_property when it was misplaced or cannot be found without claiming a theft. Extract only facts explicitly stated. Do not invent or infer missing details. Keep fact values in the user's language. Return JSON with keys type and facts (optional strings: amount, date, time, platform, reference, location, item, person, details).`,
    { transcript, language }
  );
  if (!result) return fallback;
  const type = TYPES.includes(result.type) ? result.type : fallback.type;
  const sourceFacts = result.facts && typeof result.facts === 'object' ? result.facts : {};
  const facts = {};
  for (const key of ['amount', 'date', 'time', 'platform', 'reference', 'location', 'item', 'person', 'details']) {
    if (typeof sourceFacts[key] === 'string' && sourceFacts[key].trim()) facts[key] = sourceFacts[key].trim();
    else if (fallback.facts[key]) facts[key] = fallback.facts[key];
  }
  return { type, facts };
}
