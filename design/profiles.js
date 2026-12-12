// Crew review only. These drafts have no approved dose or duration data.
const festivalGuide = ['NSW Health · Stay OK at Music Festivals', 'https://yourroom.health.nsw.gov.au/stayok'];
const peerSupport = ['Alcohol and Drug Foundation · Trip sitting', 'https://adf.org.au/insights/trip-sitting/'];
const emergencyGuide = ['Alcohol and Drug Foundation · Drug emergencies', 'https://adf.org.au/reducing-risk/overdose-drug-emergencies/'];

globalThis.substanceDrafts = {
  Alcohol: {
    category: 'Depressant',
    effects: 'You may feel more relaxed. Your reactions slow down and it can be harder to keep your balance.',
    risk: 'Alcohol poisoning can slow breathing and make someone hard to wake.',
    tips: [
      'Eat before drinking and make time for food during the event.',
      'Alternate alcoholic drinks with water or another alcohol-free drink.',
      'If someone is hard to wake or breathing abnormally, call 000 and stay with them.'
    ],
    factSheet: 'alcohol',
    sources: [
      ['Healthdirect · Drinking tips', 'https://www.healthdirect.gov.au/healthy-living/alcohol-and-drugs/tips-for-safe-drinking'],
      emergencyGuide
    ]
  },
  Cannabis: {
    category: 'Cannabinoid',
    effects: 'THC can make you feel relaxed or sleepy. It can also slow your reactions and make you feel anxious.',
    risk: 'Edibles can take a while to take effect. Taking more while waiting can lead to intense anxiety or confusion.',
    tips: [
      'Avoid taking more while waiting for an edible to take effect.',
      'If you feel anxious, move somewhere quiet with a trusted friend.',
      'Avoid driving or swimming while affected.'
    ],
    factSheet: 'cannabis',
    sources: [peerSupport, festivalGuide]
  },
  Cocaine: {
    category: 'Stimulant',
    effects: 'You may feel more alert or restless. Your heart can beat faster and sleep may be difficult.',
    risk: 'Strain on the heart can lead to a heart attack.',
    tips: [
      'Avoid mixing with alcohol or other stimulants.',
      'Take breaks from dancing and find a cool place to rest.',
      'Call 000 for chest pain or trouble breathing. Ask someone to bring the Medics.'
    ],
    factSheet: 'cocaine',
    sources: [festivalGuide, emergencyGuide]
  },
  Dexamphetamine: {
    category: 'Prescription stimulant',
    effects: 'Also called dexamfetamine, it can help with focus. It can also cause dizziness and make sleep harder.',
    risk: 'A fast or irregular heartbeat can be serious, especially with an existing heart condition.',
    tips: [
      'Follow your prescription and keep your medicine for your own use.',
      'Avoid alcohol and check other medicines with a pharmacist.',
      'Contact the Medics straight away if your heartbeat feels irregular.'
    ],
    factSheet: 'amphetamines',
    sources: [['Australian Commission on Safety and Quality in Health Care · Dexamfetamine', 'https://www.safetyandquality.gov.au/medicine-finder/aspen-dexamfetamine']]
  },
  'Diazepam (Valium)': {
    category: 'Benzodiazepine · Depressant',
    effects: 'Diazepam can ease anxiety and relax muscles. It can also make you sleepy and slow your reactions.',
    risk: 'Breathing can slow dangerously, especially with alcohol or opioids.',
    tips: [
      'Take only as prescribed for you.',
      'Avoid alcohol. Check with a pharmacist before combining with other sedating medicines.',
      'Arrange a lift instead of driving.'
    ],
    factSheet: 'benzodiazepines',
    sources: [['Healthdirect · Diazepam', 'https://www.healthdirect.gov.au/medicines/diazepam']]
  },
  DMT: {
    category: 'Psychedelic',
    effects: 'You may see vivid images and lose track of your surroundings. The changes can feel sudden and intense.',
    risk: 'Disorientation can lead to panic or accidental injury.',
    tips: [
      'Stay away from traffic, open flames and water.',
      'Have a trusted, sober friend stay with you.',
      'If you feel overwhelmed, ask for less noise and softer light.'
    ],
    factSheet: 'dmt',
    sources: [peerSupport, emergencyGuide]
  },
  GHB: {
    category: 'Depressant',
    effects: 'You may feel relaxed, drowsy or unsteady. Speech can become slurred.',
    risk: 'Someone can lose consciousness and stop breathing. Alcohol and other depressants increase this risk.',
    tips: [
      'Avoid mixing with alcohol, opioids or sedatives.',
      'Stay with someone who knows what you’ve taken.',
      'If someone is hard to wake or breathing abnormally, call 000 immediately and stay with them.'
    ],
    factSheet: 'ghb',
    sources: [['NSW Health · GHB', 'https://yourroom.health.nsw.gov.au/a-z-of-drugs/Pages/GHB.aspx'], emergencyGuide]
  },
  Ketamine: {
    category: 'Dissociative',
    effects: 'You may feel disconnected from your body or surroundings. Movement and balance can become difficult.',
    risk: 'Falls and injuries are more likely. Mixing with depressants can cause unconsciousness or breathing problems.',
    tips: [
      'Move away from water, heights and moving vehicles.',
      'Stay with a sober friend who can get help.',
      'Avoid alcohol, opioids and other sedatives.'
    ],
    factSheet: 'ketamine',
    sources: [festivalGuide, emergencyGuide]
  },
  LSD: {
    category: 'Psychedelic',
    effects: 'Colours, sounds and time can feel different. Emotions may shift quickly.',
    risk: 'Intense changes in perception can lead to panic or disorientation.',
    tips: [
      'Ask a trusted, sober friend to stay nearby.',
      'If the crowd feels overwhelming, find a quieter place together.',
      'Avoid mixing with other substances. Ask for peer support if distress continues.'
    ],
    factSheet: 'lsd',
    sources: [peerSupport, emergencyGuide]
  },
  MDMA: {
    category: 'Empathogen',
    effects: 'You may feel closer to others. Sounds and touch can feel more intense, and you may sweat more.',
    risk: 'Overheating can become life-threatening. Drinking too much water can also be dangerous.',
    tips: [
      'Take regular breaks from dancing somewhere cool.',
      'Sip water and avoid drinking large amounts at once.',
      'If someone is very hot or confused, call 000 and get the Medics immediately.'
    ],
    factSheet: 'mdma',
    sources: [festivalGuide, emergencyGuide]
  },
  'Mushrooms (psilocybin)': {
    category: 'Psychedelic',
    effects: 'You may notice changes in what you see or hear, how time passes and how you feel.',
    risk: 'Poisonous mushrooms can look similar. A mistake can cause serious illness or death.',
    tips: [
      'Avoid eating wild mushrooms.',
      'If you may have eaten a poisonous mushroom, call Poisons Information on 13 11 26 immediately, even if you feel well.',
      'If you feel frightened, ask a sober friend to sit with you somewhere calm.'
    ],
    factSheet: 'psilocybin',
    sources: [['HealthyWA · Poisonous mushrooms', 'https://www.healthywa.health.wa.gov.au/Articles/J_M/Marbled-Death-Cap-mushrooms'], peerSupport]
  },
  Oxycodone: {
    category: 'Opioid',
    effects: 'Oxycodone relieves pain. It can also make you sleepy, dizzy or nauseous.',
    risk: 'Breathing can slow or stop, especially with alcohol or sedating medicines.',
    tips: [
      'Follow your prescription and avoid alcohol.',
      'Ask a pharmacist about carrying take-home naloxone for opioid overdose.',
      'If you suspect an overdose, call 000 immediately and ask for an ambulance.'
    ],
    factSheet: 'oxycodone',
    sources: [
      ['Healthdirect · Oxycodone', 'https://www.healthdirect.gov.au/medicines/oxycodone'],
      ['Australian Government · Take Home Naloxone', 'https://www.health.gov.au/our-work/take-home-naloxone-program/where-to-access-naloxone?language=en']
    ]
  }
};
