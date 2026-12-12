// Profile summaries and harm reduction tips. Tips follow the linked Alcohol and Drug Foundation
// fact sheets and NSW Health festival guidance. Timings match the PsychonautWiki figures.
const festivalGuide = ['NSW Health · Stay OK at Music Festivals', 'https://yourroom.health.nsw.gov.au/stayok'];
const peerSupport = ['Alcohol and Drug Foundation · Trip sitting', 'https://adf.org.au/insights/trip-sitting/'];
const emergencyGuide = ['Alcohol and Drug Foundation · Drug emergencies', 'https://adf.org.au/reducing-risk/overdose-drug-emergencies/'];
const naloxone = ['Australian Government · Take Home Naloxone', 'https://www.health.gov.au/our-work/take-home-naloxone-program/where-to-access-naloxone?language=en'];

globalThis.substanceDrafts = {
  Alcohol: {
    category: 'Depressant',
    effects: 'You may feel more relaxed. Your reactions slow down and it can be harder to keep your balance.',
    risk: 'Alcohol poisoning can slow breathing and make someone hard to wake.',
    tips: [
      'Keep to 4 standard drinks or fewer in a day, the Australian guideline limit. Every can and bottle lists its standard drinks on the label.',
      'Count your drinks and avoid rounds or top-ups, which make it easy to lose track.',
      'Eat before and while drinking, and alternate each drink with water.',
      'Cocaine, speed and MDMA hide how drunk you are, so it’s easy to drink far more than you realise.',
      'If someone is hard to wake, put them in the recovery position, get emergency help and stay with them. Never leave them to sleep it off.'
    ],
    factSheet: 'alcohol',
    sources: [
      ['Australian Government · Alcohol guidelines', 'https://www.health.gov.au/topics/alcohol/about-alcohol/how-much-alcohol-is-safe-to-drink'],
      ['Healthdirect · Drinking tips', 'https://www.healthdirect.gov.au/healthy-living/alcohol-and-drugs/tips-for-safe-drinking'],
      emergencyGuide
    ]
  },
  Cannabis: {
    category: 'Cannabinoid',
    effects: 'THC can make you feel relaxed or sleepy. It can also slow your reactions and make you feel anxious.',
    risk: 'Edibles can take a while to take effect. Taking more while waiting can lead to intense anxiety or confusion.',
    tips: [
      'After eating cannabis, wait at least 4 hours before deciding to have more.',
      'After smoking or vaping, wait at least 30 minutes before the next hit.',
      'Choose balanced THC and CBD products over high-THC dabs, oils or tinctures.',
      'Avoid synthetic cannabinoids. They often come in brightly coloured packets of pre-chopped or powdered plant material, and their effects are unpredictable.',
      'If you feel anxious or dizzy, sit somewhere quiet with a friend and sip water. Don’t drive or swim while affected.'
    ],
    factSheet: 'cannabis',
    sources: [peerSupport, festivalGuide]
  },
  Cocaine: {
    category: 'Stimulant',
    effects: 'You may feel more alert or restless. Your heart can beat faster and sleep may be difficult.',
    risk: 'Strain on the heart can lead to a heart attack.',
    tips: [
      'Use your own straw, not a banknote, to avoid passing on hepatitis C or HIV. Crush to a fine powder, switch nostrils and rinse your nose with water before and after.',
      'The effects of a line fade quickly, which makes it easy to keep going. Start small, leave time between lines and decide your limit before you start.',
      'Avoid alcohol and MDMA. Cocaine makes you feel less drunk so you drink more, and MDMA adds to the strain on your heart.',
      'Opioids have been found in drugs sold as cocaine. Carry naloxone, free from pharmacies without a prescription, and get emergency help if someone is very drowsy or has tiny pupils.',
      'Get emergency help straight away for chest pain or trouble breathing.'
    ],
    factSheet: 'cocaine',
    sources: [festivalGuide, naloxone, emergencyGuide]
  },
  Dexamphetamine: {
    category: 'Prescription stimulant',
    effects: 'Also called dexamfetamine, it can help with focus. It can also cause dizziness and make sleep harder.',
    risk: 'A fast or irregular heartbeat can be serious, especially with an existing heart condition.',
    tips: [
      'If it isn’t prescribed for you, start with a small amount. Effects last 6–8 hours, so a dose late in the day can keep you awake all night.',
      'Eat about 30 minutes before, then every 2–3 hours. Sports drinks or smoothies help replace electrolytes.',
      'Sip about 500 mL of water an hour when dancing and 250 mL an hour when resting.',
      'Avoid mixing with MDMA, cocaine or alcohol. Stimulants add to heart strain and hide how drunk you are.',
      'Get emergency help straight away if your heartbeat feels irregular or you have chest pain.'
    ],
    factSheet: 'amphetamines',
    sources: [['Australian Commission on Safety and Quality in Health Care · Dexamfetamine', 'https://www.safetyandquality.gov.au/medicine-finder/aspen-dexamfetamine']]
  },
  'Diazepam (Valium)': {
    category: 'Benzodiazepine · Depressant',
    effects: 'Diazepam can ease anxiety and relax muscles. It can also make you sleepy and slow your reactions.',
    risk: 'Breathing can slow dangerously, especially with alcohol or opioids.',
    tips: [
      'Benzos that don’t come from a pharmacy may be counterfeit. They can contain stronger novel benzos even when they look identical to the real thing.',
      'Never mix with alcohol, GHB or opioids. Together they can stop your breathing.',
      'Diazepam can take 20–40 minutes to work. Leave plenty of time before taking more.',
      'It stays in your system for many hours after you stop feeling it, so drinking later that night or the next day is still risky.',
      'Arrange a lift instead of driving, including the next morning.'
    ],
    factSheet: 'benzodiazepines',
    sources: [['Healthdirect · Diazepam', 'https://www.healthdirect.gov.au/medicines/diazepam']]
  },
  DMT: {
    category: 'Psychedelic',
    effects: 'You may see vivid images and lose track of your surroundings. The changes can feel sudden and intense.',
    risk: 'Disorientation can lead to panic or accidental injury.',
    tips: [
      'Sit or lie down somewhere safe before you inhale. Effects start within 20–40 seconds and can be overwhelming.',
      'Have a sober sitter take the pipe or vape from you, and keep away from flames and hot surfaces.',
      'A smoked trip usually lasts 5–20 minutes. If someone is frightened, keep the space calm and quiet and remind them it will pass soon.',
      'Avoid tramadol, which can cause seizures. Cannabis and stimulants can bring on anxiety or panic.',
      'Ayahuasca contains an MAOI. Never combine it with antidepressants, MDMA or stimulants.'
    ],
    factSheet: 'dmt',
    sources: [peerSupport, emergencyGuide]
  },
  GHB: {
    category: 'Depressant',
    effects: 'You may feel relaxed, drowsy or unsteady. Speech can become slurred.',
    risk: 'Someone can lose consciousness and stop breathing. Alcohol and other depressants increase this risk.',
    tips: [
      'Measure every dose with an oral syringe (no needle) to the nearest 0.1 mL. A small difference can mean an overdose.',
      'Wait at least 2 hours before taking more, even if it feels like it’s wearing off. Set a timer on your phone.',
      'Never mix with alcohol, benzos, ketamine or opioids.',
      'GBL is stronger than GHB, so it needs a smaller dose. Wait at least 2 hours after eating before taking either.',
      'If someone can’t be woken, put them in the recovery position, get emergency help immediately and stay with them.'
    ],
    factSheet: 'ghb',
    sources: [['NSW Health · GHB', 'https://yourroom.health.nsw.gov.au/a-z-of-drugs/Pages/GHB.aspx'], emergencyGuide]
  },
  Ketamine: {
    category: 'Dissociative',
    effects: 'You may feel disconnected from your body or surroundings. Movement and balance can become difficult.',
    risk: 'Falls and injuries are more likely. Mixing with depressants can cause unconsciousness or breathing problems.',
    tips: [
      'Sit down before you take it, away from water, stairs, heights and traffic.',
      'Start with a small bump and wait. Snorted ketamine peaks 15–45 minutes after you take it.',
      'Never mix with alcohol, GHB, benzos or opioids. You could pass out and choke on vomit.',
      'Crush to a fine powder, use your own straw and snort water before and after.',
      'Pain or urgency when you pee can be a sign of bladder damage. Take breaks and see a doctor if it happens.'
    ],
    factSheet: 'ketamine',
    sources: [festivalGuide, emergencyGuide]
  },
  LSD: {
    category: 'Psychedelic',
    effects: 'Colours, sounds and time can feel different. Emotions may shift quickly.',
    risk: 'Intense changes in perception can lead to panic or disorientation.',
    tips: [
      'LSD has no taste. If a tab tastes bitter, spit it out. It may be an NBOMe, which can be dangerous.',
      'Effects can take 45–90 minutes to build. Wait at least 5 hours before deciding whether to take more.',
      'Plan for 8–12 hours, with snacks, water and a calm, sober friend nearby.',
      'Never combine with lithium or tramadol. Both have been linked to seizures.',
      'Avoid LSD if you or close family have had psychosis, schizophrenia or bipolar disorder.'
    ],
    factSheet: 'lsd',
    sources: [peerSupport, ['Nayak et al. 2021 · Psychedelics with lithium and seizures', 'https://doi.org/10.1055/a-1524-2794'], emergencyGuide]
  },
  MDMA: {
    category: 'Empathogen',
    effects: 'You may feel closer to others. Sounds and touch can feel more intense, and you may sweat more.',
    risk: 'Overheating can become life-threatening. Drinking too much water can also be dangerous.',
    tips: [
      'Pills and powders vary a lot in strength. Start with a small amount and wait at least 2 hours before deciding whether to take more.',
      'Sip about 500 mL of water an hour when dancing and 250 mL an hour when resting. Don’t gulp.',
      'Take regular breaks somewhere cool. The risk of overheating rises above 25°C.',
      'Don’t combine with antidepressants, tramadol or DXM cough syrup. They raise the risk of serotonin syndrome or seizures.',
      'If someone is very hot, confused or has rigid muscles, get emergency help immediately.'
    ],
    factSheet: 'mdma',
    sources: [festivalGuide, emergencyGuide]
  },
  'Mushrooms (psilocybin)': {
    category: 'Psychedelic',
    effects: 'You may notice changes in what you see or hear, how time passes and how you feel.',
    risk: 'Poisonous mushrooms can look similar. A mistake can cause serious illness or death.',
    tips: [
      'Only take mushrooms you’ve seen whole. Avoid capsules, powders or teas when you can’t identify the mushroom.',
      'Strength varies between mushrooms. Start small and wait at least 2 hours before deciding whether to take more.',
      'Fresh mushrooms weigh about ten times more than dried ones, so the same weight is a much smaller dose.',
      'Have a calm, sober friend with you, especially the first time.',
      'If you may have eaten a poisonous mushroom, call Poisons Information on 13 11 26 immediately, even if you feel well.'
    ],
    factSheet: 'psilocybin',
    sources: [['HealthyWA · Poisonous mushrooms', 'https://www.healthywa.health.wa.gov.au/Articles/J_M/Marbled-Death-Cap-mushrooms'], peerSupport]
  },
  Oxycodone: {
    category: 'Opioid',
    effects: 'Oxycodone relieves pain. It can also make you sleepy, dizzy or nauseous.',
    risk: 'Breathing can slow or stop, especially with alcohol or sedating medicines.',
    tips: [
      'Carry naloxone. The nasal spray is free from pharmacies without a prescription.',
      'Never crush, break or chew slow-release tablets. This releases the whole dose at once.',
      'Don’t mix with alcohol, benzos such as diazepam, or GHB. Together they can stop your breathing.',
      'Wait at least 5 hours before deciding whether to take more.',
      'Unexpected drowsiness, tiny pupils or slow breathing can mean an overdose. Get emergency help and give naloxone if you have it.'
    ],
    factSheet: 'oxycodone',
    sources: [
      ['Healthdirect · Oxycodone', 'https://www.healthdirect.gov.au/medicines/oxycodone'],
      naloxone
    ]
  }
};
