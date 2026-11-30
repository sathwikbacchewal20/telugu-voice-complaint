const DEMO_CASES = [
  {
    language: 'te', type: 'scam', shortTitle: 'UPI ఉద్యోగ మోసం',
    transcript: 'నాకు ఇంటి నుంచే పని అని వాట్సాప్‌లో మెసేజ్ వచ్చింది. రిజిస్ట్రేషన్ ఫీజు ₹2,500 UPI ద్వారా పంపమన్నారు. డబ్బు పంపిన తర్వాత నన్ను బ్లాక్ చేశారు. ట్రాన్సాక్షన్ ఐడి TXN458721.',
    facts: { amount: '₹2,500', platform: 'WhatsApp; UPI', reference: 'TXN458721', details: 'ఇంటి నుంచే ఉద్యోగం ఇస్తామని చెప్పి రిజిస్ట్రేషన్ ఫీజు తీసుకుని, తర్వాత బ్లాక్ చేశారు.' },
    complaint: 'To\\nThe Officer-in-Charge\\nCyber Crime Police Station\\n\\nSubject: Complaint regarding an online job scam and UPI payment\\n\\nRespected Sir/Madam,\\n\\nI wish to report that I was contacted on WhatsApp with an offer of work-from-home employment. I was asked to pay a registration fee of ₹2,500 through UPI. After I made the payment, the contact blocked me. The transaction reference provided to me is TXN458721.\\n\\nI request that this complaint be recorded, the transaction and recipient account be examined, and appropriate action be taken. I can provide the available messages and payment records.\\n\\nYours faithfully,\\nName: ____________________\\nContact details: ____________________\\nDate: ____________________',
    explanation: 'ఈ ఫిర్యాదులో వాట్సాప్ ఉద్యోగ ఆఫర్, మీరు చెల్లించిన ₹2,500, ట్రాన్సాక్షన్ ఐడి, తర్వాత జరిగిన విషయం ఉన్నాయి. పేరు, సంప్రదింపు వివరాలు, తేదీ నింపి, చెల్లింపు ఆధారాలు జతచేసి సైబర్ క్రైమ్ పోలీసులకు ఇవ్వండి.'
  },
  {
    language: 'te', type: 'shopping', shortTitle: 'ఆన్‌లైన్ షాపింగ్',
    transcript: 'ShopKart యాప్‌లో ₹3,499కి ఫోన్ ఆర్డర్ చేశాను. ఆర్డర్ నంబర్ SK882104. బాక్స్‌లో ఫోన్ బదులు పాడైన పాత వస్తువు వచ్చింది. కస్టమర్ కేర్ రీఫండ్ ఇవ్వడం లేదు.',
    facts: { amount: '₹3,499', platform: 'ShopKart యాప్', reference: 'SK882104', details: 'కొత్త ఫోన్ బదులు పార్శిల్‌లో పాడైన పాత వస్తువు వచ్చింది; రీఫండ్ ఇవ్వడం లేదు.' },
    complaint: 'To\\nThe Grievance Officer\\nShopKart\\n\\nSubject: Complaint regarding an incorrect and damaged online order\\n\\nRespected Sir/Madam,\\n\\nI placed an order for a phone through the ShopKart app for ₹3,499. The order number is SK882104. The parcel contained a damaged, used item instead of the phone ordered. I contacted customer care, but my refund request has not been resolved.\\n\\nPlease investigate this order, arrange a full refund of ₹3,499, and provide a written response. I can submit the order details and parcel photographs for verification.\\n\\nYours faithfully,\\nName: ____________________\\nContact details: ____________________\\nDate: ____________________',
    explanation: 'మీరు ShopKartలో ₹3,499కి ఫోన్ ఆర్డర్ చేసి, బదులుగా పాడైన పాత వస్తువు అందుకున్నారని ఈ ఉత్తరం చెబుతుంది. ఆర్డర్ నంబర్, పార్శిల్ ఫోటోలు జతచేసి విక్రేతకు లేదా వినియోగదారుల ఫిర్యాదు కేంద్రానికి పంపండి.'
  },
  {
    language: 'te', type: 'harassment', shortTitle: 'వాట్సాప్ బెదిరింపులు',
    transcript: 'గత వారం నుంచి ఒక నంబర్ వాట్సాప్‌లో నాకు పదేపదే బెదిరింపు మెసేజ్‌లు పంపుతోంది. నా ఫోటోలు కుటుంబానికి పంపుతానని అంటున్నారు. నంబర్ +91 98765 43210. నేను భయపడుతున్నాను.',
    facts: { platform: 'WhatsApp', reference: '+91 98765 43210', details: 'గత వారం నుంచి పదేపదే బెదిరింపులు; ఫోటోలను కుటుంబానికి పంపుతానని చెబుతున్నారు.' },
    complaint: 'To\\nThe Officer-in-Charge\\nCyber Crime Police Station\\n\\nSubject: Complaint regarding repeated threats and harassment on WhatsApp\\n\\nRespected Sir/Madam,\\n\\nSince last week, I have been receiving repeated threatening messages on WhatsApp from the number +91 98765 43210. The sender has threatened to share my photographs with my family. This conduct has caused me fear and distress.\\n\\nI request that the messages and sender details be examined and that appropriate steps be taken to prevent further harassment. I can provide screenshots and the relevant chat records.\\n\\nYours faithfully,\\nName: ____________________\\nContact details: ____________________\\nDate: ____________________',
    explanation: 'గత వారం నుంచి వాట్సాప్‌లో వస్తున్న బెదిరింపులు, அனுப்பிய நம்பரைப் பற்றி இந்தப் புகார் கூறுகிறது. மெசேஜ்களின் ஸ்கிரீன்ஷாட்களை பாதுகாத்து, உங்கள் பெயர் மற்றும் தொடர்பு விவரங்களை நிரப்பி சைபர் கிரைம் போலீசில் அளிக்கலாம்.'
  },
  {
    language: 'hi', type: 'scam', shortTitle: 'UPI नौकरी धोखाधड़ी',
    transcript: 'मुझे टेलीग्राम पर घर से काम की नौकरी का ऑफर मिला। उन्होंने रजिस्ट्रेशन के लिए ₹4,000 UPI से भेजने को कहा। पैसे भेजने के बाद उन्होंने जवाब देना बंद कर दिया। UPI संदर्भ 630194827501।',
    facts: { amount: '₹4,000', platform: 'Telegram; UPI', reference: '630194827501', details: 'घर से काम की नौकरी का झूठा प्रस्ताव देकर रजिस्ट्रेशन शुल्क लिया और फिर जवाब देना बंद कर दिया।' },
    complaint: 'To\\nThe Officer-in-Charge\\nCyber Crime Police Station\\n\\nSubject: Complaint regarding an online job scam and UPI payment\\n\\nRespected Sir/Madam,\\n\\nI received an offer of work-from-home employment through Telegram. The sender asked me to pay a registration fee of ₹4,000 through UPI. After I made the payment, the sender stopped responding. The UPI reference available to me is 630194827501.\\n\\nI request that this complaint be recorded, the transaction and recipient account be examined, and appropriate action be taken. I can provide the available messages and payment records.\\n\\nYours faithfully,\\nName: ____________________\\nContact details: ____________________\\nDate: ____________________',
    explanation: 'इस शिकायत में टेलीग्राम पर मिले नौकरी के प्रस्ताव, ₹4,000 के UPI भुगतान और संदर्भ नंबर का विवरण है। अपना नाम और संपर्क जानकारी भरें, भुगतान का प्रमाण लगाएँ और साइबर अपराध पुलिस को दें।'
  },
  {
    language: 'hi', type: 'shopping', shortTitle: 'ऑनलाइन खरीदारी धोखाधड़ी',
    transcript: 'मैंने QuickBuy वेबसाइट से ₹1,899 का हेडफोन खरीदा, ऑर्डर नंबर QB771209। पैकेट खाली था। मैंने उसी दिन शिकायत की लेकिन कंपनी ने पैसे वापस नहीं किए।',
    facts: { amount: '₹1,899', platform: 'QuickBuy वेबसाइट', reference: 'QB771209', details: 'हेडफोन के ऑर्डर का पैकेट खाली मिला; शिकायत के बाद भी पैसे वापस नहीं किए गए।' },
    complaint: 'To\\nThe Grievance Officer\\nQuickBuy\\n\\nSubject: Complaint regarding a missing item in an online order\\n\\nRespected Sir/Madam,\\n\\nI purchased headphones from the QuickBuy website for ₹1,899. The order number is QB771209. The parcel I received was empty. I reported the issue to the company on the same day, but I have not received a refund.\\n\\nPlease investigate this order, arrange a full refund of ₹1,899, and provide a written response. I can submit the order details and parcel photographs for verification.\\n\\nYours faithfully,\\nName: ____________________\\nContact details: ____________________\\nDate: ____________________',
    explanation: 'इस पत्र में बताया गया है कि QuickBuy का ₹1,899 वाला हेडफोन पैकेट खाली था और शिकायत के बाद भी रिफंड नहीं मिला। ऑर्डर नंबर और पैकेट की तस्वीरें जोड़कर कंपनी के शिकायत अधिकारी को भेजें।'
  },
  {
    language: 'hi', type: 'harassment', shortTitle: 'WhatsApp पर धमकी',
    transcript: 'पड़ोस का एक व्यक्ति WhatsApp पर लगातार अपशब्द और धमकी भरे संदेश भेज रहा है। उसने लिखा कि वह मुझे और मेरे परिवार को नुकसान पहुँचाएगा। यह पिछले तीन दिनों से हो रहा है।',
    facts: { platform: 'WhatsApp', date: 'पिछले तीन दिनों से', details: 'एक परिचित व्यक्ति लगातार अपशब्द और मुझे तथा परिवार को नुकसान पहुँचाने की धमकी भेज रहा है।' },
    complaint: 'To\\nThe Officer-in-Charge\\nPolice Station\\n\\nSubject: Complaint regarding repeated threats and harassment on WhatsApp\\n\\nRespected Sir/Madam,\\n\\nFor the past three days, a person known to me has been sending abusive and threatening messages through WhatsApp. The sender has threatened to harm me and my family.\\n\\nI request that the messages and sender details be examined and that appropriate steps be taken to prevent further harassment. I can provide screenshots and the relevant chat records.\\n\\nYours faithfully,\\nName: ____________________\\nContact details: ____________________\\nDate: ____________________',
    explanation: 'इस शिकायत में पिछले तीन दिनों से WhatsApp पर मिल रही धमकियों और आपके परिवार को नुकसान पहुँचाने की बात का उल्लेख है। संदेशों के स्क्रीनशॉट सुरक्षित रखें, अपना विवरण भरें और पुलिस को दें।'
  },
  {
    language: 'en', type: 'scam', shortTitle: 'UPI payment scam',
    transcript: 'A caller offered me a data-entry job and asked me to pay a refundable verification fee of 1800 rupees by UPI. I paid it yesterday, but they now demand another fee and have not shared any job details. The UPI transaction ID is 519204863177.',
    facts: { amount: '₹1,800', platform: 'Phone call; UPI', date: 'Yesterday', reference: '519204863177', details: 'A caller collected a verification fee for a data-entry job and is now demanding more money without providing job details.' },
    complaint: 'To\\nThe Officer-in-Charge\\nCyber Crime Police Station\\n\\nSubject: Complaint regarding an online job scam and UPI payment\\n\\nRespected Sir/Madam,\\n\\nA caller offered me a data-entry job and asked me to pay a refundable verification fee of ₹1,800 through UPI. I made the payment yesterday. The caller is now demanding another fee and has not provided any job details. The UPI transaction ID is 519204863177.\\n\\nI request that this complaint be recorded, the transaction and recipient account be examined, and appropriate action be taken. I can provide the available messages and payment records.\\n\\nYours faithfully,\\nName: ____________________\\nContact details: ____________________\\nDate: ____________________',
    explanation: 'This draft records the caller’s job offer, the ₹1,800 UPI payment, the transaction ID, and the request for more money. Fill in your identity and contact details, attach payment evidence, and submit it to the cybercrime police.'
  },
  {
    language: 'en', type: 'shopping', shortTitle: 'Online shopping fraud',
    transcript: 'I ordered a 2 TB external drive from DealBasket for 5499 rupees, order DB408612. The delivered drive has only 64 GB capacity and the seller has refused my replacement request.',
    facts: { amount: '₹5,499', platform: 'DealBasket', reference: 'DB408612', details: 'A 64 GB drive was delivered instead of the advertised 2 TB drive; the seller refused replacement.' },
    complaint: 'To\\nThe Grievance Officer\\nDealBasket\\n\\nSubject: Complaint regarding a product that does not match its online description\\n\\nRespected Sir/Madam,\\n\\nI ordered a 2 TB external drive from DealBasket for ₹5,499. The order number is DB408612. The delivered drive has only 64 GB capacity, which does not match the product description. The seller has refused my replacement request.\\n\\nPlease investigate this order, arrange a replacement with the item as advertised or a full refund of ₹5,499, and provide a written response. I can submit the order details and product photographs for verification.\\n\\nYours faithfully,\\nName: ____________________\\nContact details: ____________________\\nDate: ____________________',
    explanation: 'This letter explains that the delivered 64 GB drive does not match the advertised 2 TB product and identifies the order and amount. Attach the listing, invoice, and product photos, then send it to the seller’s grievance officer.'
  },
  {
    language: 'en', type: 'harassment', shortTitle: 'WhatsApp threats',
    transcript: 'For the last two weeks, a former colleague has sent repeated threatening WhatsApp messages saying they will publish private photographs unless I send money. I have saved screenshots and the phone number.',
    facts: { platform: 'WhatsApp', date: 'For the last two weeks', details: 'A former colleague is threatening to publish private photographs unless money is sent; screenshots and the number are saved.' },
    complaint: 'To\\nThe Officer-in-Charge\\nCyber Crime Police Station\\n\\nSubject: Complaint regarding threats and coercion through WhatsApp\\n\\nRespected Sir/Madam,\\n\\nFor the last two weeks, a former colleague has sent repeated threatening WhatsApp messages stating that private photographs will be published unless I send money. I have saved screenshots of the messages and the sender’s phone number.\\n\\nI request that the messages and sender details be examined and that appropriate steps be taken to prevent further threats and misuse of my photographs. I can provide the saved evidence for review.\\n\\nYours faithfully,\\nName: ____________________\\nContact details: ____________________\\nDate: ____________________',
    explanation: 'This draft describes the repeated WhatsApp threats and the demand for money, and notes that you have saved evidence. Do not delete the messages; fill in your details and provide the screenshots and phone number to the cybercrime police.'
  }
];

DEMO_CASES.splice(2, 1);
DEMO_CASES.splice(3, 1);
DEMO_CASES.splice(4, 1);
