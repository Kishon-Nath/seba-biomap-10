import type { StationData } from '../types/biology';

export const TRACK_1_STATIONS: StationData[] = [
  {
    id: 'st-01-brain',
    trackId: 'track-1-human',
    number: '01',
    title: 'Brain, Nerves & Reflex Arc',
    shortTitle: 'Brain & Reflex',
    chapter: 'SEBA Ch 7, Sec 7.1',
    pages: 'pp. 115–120',
    badgeText: 'Ch 7 • pp. 115–120',
    bodyRegion: 'head',
    chronologicalRole: 'Top of the body — the high-speed electrical command center.',
    bridgeToNext: {
      targetStationId: 'st-02-hormone',
      label: 'Why this leads to Station 02 → Hormones',
      teaser: 'Nerves cannot reach every cell and need reset time, so glands send chemical messengers through blood.'
    },
    labId: 'brain',
    steps: [
      {
        id: 1,
        shortTitle: 'Receptors',
        title: 'Sense Receptors Pick Up Signals',
        body: 'Special tips of nerve cells detect our surroundings: {{olfactory}} in the nose sense smell, and {{gustatory}} on the tongue sense taste. Without smell signals, food feels flat even if sugar tastes sweet.',
        realLifeLink: 'Pinch your nose and eat sugar — it tastes sweet, yet loses its flavour because smell is blocked.',
        highlightPart: 'receptors'
      },
      {
        id: 2,
        shortTitle: 'Synapse',
        title: 'Neuron Impulse & Synapse Gap',
        body: 'A {{dendrite}} picks up information and triggers a chemical reaction creating an electrical impulse. It shoots down the {{axon}} to the nerve ending, crossing the tiny {{synapse}} gap as chemicals to start the next neuron.',
        realLifeLink: 'Think of a relay race where runners pass a baton across a short gap to keep the signal moving.',
        highlightPart: 'synapse'
      },
      {
        id: 3,
        shortTitle: 'Reflex Arc',
        title: 'Spinal Cord Shortcut (Reflex Arc)',
        body: 'Touch a hot tawa and the signal races through a {{reflex arc}}: skin receptor → sensory neuron → spinal cord relay → motor neuron → arm muscle pulls back BEFORE your thinking brain even finishes processing it.',
        realLifeLink: 'Waiting for the brain to "think" about heat would burn your fingers badly.',
        highlightPart: 'reflex'
      },
      {
        id: 4,
        shortTitle: 'Brain Parts',
        title: 'Human Brain & Protection',
        body: 'Fore-brain handles thinking, memory & hunger. Hind-brain has {{cerebellum}} (posture, balance, bicycle riding) and {{medulla}} (involuntary BP, salivation, vomiting). Skull + fluid balloon + vertebral column cushion them. Muscle proteins change shape to pull bone.',
        realLifeLink: 'When you ride a bicycle in a straight line, your cerebellum is doing the balancing automatically.',
        highlightPart: 'brain'
      }
    ],
    whatIfs: [
      {
        id: 'cut_spinal',
        label: 'Cut Spinal Cord Reflex Path',
        activeLabel: 'Spinal Path CUT!',
        brokenSummary: 'The electrical signal stops dead at the damaged spinal cord. Your hand stays touching the hot tawa because neither reflex nor brain signals can cross.',
        sebaQuestion: 'SEBA Q: "Which signals will get disrupted in case of a spinal cord injury?" → Both reflex actions and nerve impulses passing between brain and body.'
      },
      {
        id: 'disable_cerebellum',
        label: 'Disable Cerebellum',
        activeLabel: 'Cerebellum OFF!',
        brokenSummary: 'The cyclist wobbles and falls off the straight line! Walking straight, picking up a pencil, and riding a bicycle need precise cerebellum balance.',
        sebaQuestion: 'SEBA Q: "What is the role of the cerebellum?" → Precision of voluntary actions and maintaining posture and balance (NOT heartbeat!).'
      },
      {
        id: 'disable_medulla',
        label: 'Disable Medulla',
        activeLabel: 'Medulla Alert!',
        brokenSummary: 'Blood pressure, salivation, and vomiting controls fail and flash red. Medulla in the hind-brain runs automatic survival actions without conscious thought.',
        sebaQuestion: 'SEBA Q: "Which part of the brain controls involuntary actions like blood pressure and salivation?" → Medulla (hind-brain).'
      }
    ],
    doodle: {
      title: 'Brain, Neuron & Reflex Arc',
      stamp: 'SEBA Ch 7 • pp. 115–120',
      subtitle: 'Fast electrical wiring + 3-part human brain map',
      table: {
        title: 'Brain Regions at a Glance',
        headers: ['Region', 'Part / Key Role', 'Everyday Example'],
        rows: [
          ['Fore-brain', 'Main thinking part; hearing, smell, sight, memory, hunger', 'Remembering answers; feeling full after lunch'],
          ['Mid-brain', 'Controls some involuntary actions', 'Quick pupil/reflex responses'],
          ['Hind-brain', 'Cerebellum: posture & balance', 'Riding a bicycle, picking up a pencil'],
          ['Hind-brain', 'Medulla: involuntary actions', 'Blood pressure, salivation, vomiting']
        ]
      },
      secondaryTable: {
        title: 'Quick Protection Checklist',
        headers: ['Structure', 'What Protects It'],
        rows: [
          ['Brain', 'Bony box (skull) + fluid-filled balloon (shock absorber)'],
          ['Spinal cord', 'Vertebral column (backbone)'],
          ['Muscle action', 'Special proteins change shape & arrangement → shorten cell']
        ]
      },
      examTraps: [
        'Reflex action (spinal cord, instant like pulling hand from hot object) ≠ Involuntary action (medulla/brain, ongoing like heartbeat or salivation).',
        'At the synapse, the electrical signal converts into a CHEMICAL signal — never write that electricity jumps straight across the gap.'
      ]
    },
    bullets: [
      'Gustatory receptors detect taste; olfactory receptors detect smell (SEBA p. 115).',
      'Signal path in neuron: Dendrite → Cell body → Axon → Nerve ending → Synapse (chemical) → Next neuron.',
      'Reflex arc order: Receptor → Sensory neuron → Spinal cord (relay) → Motor neuron → Effector muscle.',
      'Fore-brain is the main thinking region and has a separate centre associated with hunger.',
      'Cerebellum controls precision, posture & balance; Medulla controls BP, salivation & vomiting.',
      'Brain sits in a fluid-filled balloon inside a bony box; spinal cord is protected by the vertebral column.'
    ],
    flashcards: [
      {
        id: 'b-fc-1',
        question: 'What happens at the synapse between two neurons?',
        answer: 'The electrical impulse sets off the release of chemicals at the axon end. These chemicals cross the gap (synapse) and start a similar electrical impulse in the dendrite of the next neuron.',
        pageRef: 'Ch 7 • p. 115'
      },
      {
        id: 'b-fc-2',
        question: 'Write the exact path of a reflex arc when touching a hot object.',
        answer: 'Heat receptor in skin → Sensory neuron → Spinal cord (relay neuron) → Motor neuron → Effector muscle in arm pulls hand back.',
        pageRef: 'Ch 7 • p. 117'
      },
      {
        id: 'b-fc-3',
        question: 'How is the brain protected from shocks and injuries?',
        answer: 'It sits inside a bony box (skull). Inside the box, the brain is contained in a fluid-filled balloon which provides further shock absorption.',
        pageRef: 'Ch 7 • p. 118'
      },
      {
        id: 'b-fc-4',
        question: 'State the difference between Cerebellum and Medulla functions.',
        answer: 'Cerebellum controls precision of voluntary actions, posture and balance. Medulla controls involuntary actions like blood pressure, salivation and vomiting.',
        pageRef: 'Ch 7 • p. 118'
      },
      {
        id: 'b-fc-5',
        question: 'How do muscle cells move when a nerve impulse reaches them?',
        answer: 'Muscle cells have special proteins that change both their shape and arrangement in response to nervous electrical impulses, making the cells shorter.',
        pageRef: 'Ch 7 • p. 119'
      }
    ],
    mcqs: [
      {
        id: 'b-mcq-1',
        question: 'The gap between two neurons is called a:',
        options: ['Dendrite', 'Synapse', 'Axon', 'Impulse'],
        correctIndex: 1,
        explanation: 'The synapse is the gap where an electrical signal converts to a chemical message for the next neuron.'
      },
      {
        id: 'b-mcq-2',
        question: 'Which part of the brain maintains posture and balance of the body?',
        options: ['Fore-brain', 'Medulla', 'Cerebellum', 'Spinal cord'],
        correctIndex: 2,
        explanation: 'Cerebellum (part of hind-brain) handles posture, balance, and precision of voluntary actions.'
      },
      {
        id: 'b-mcq-3',
        question: 'Reflex arcs are formed primarily in the:',
        options: ['Fore-brain', 'Spinal cord', 'Skull fluid', 'Gustatory tips'],
        correctIndex: 1,
        explanation: 'Reflex arcs connect sensory and motor neurons in the spinal cord for instant responses.'
      },
      {
        id: 'b-mcq-4',
        question: 'Salivation, blood pressure and vomiting are controlled by the:',
        options: ['Medulla in hind-brain', 'Fore-brain', 'Cerebellum', 'Olfactory receptor'],
        correctIndex: 0,
        explanation: 'All three are involuntary actions controlled by the medulla in the hind-brain.'
      }
    ],
    searchKeywords: ['brain', 'nerve', 'neuron', 'synapse', 'dendrite', 'axon', 'reflex', 'arc', 'spinal cord', 'cerebellum', 'medulla', 'pons', 'fore-brain', 'hind-brain', 'olfactory', 'gustatory', 'p. 115', 'p. 116', 'p. 117', 'p. 118', 'p. 119', 'p. 120']
  },
  {
    id: 'st-02-hormone',
    trackId: 'track-1-human',
    number: '02',
    title: 'Hormones — Chemical Messengers',
    shortTitle: 'Hormones',
    chapter: 'SEBA Ch 7, Sec 7.3',
    pages: 'pp. 122–125',
    badgeText: 'Ch 7 • pp. 122–125',
    bodyRegion: 'chest',
    chronologicalRole: 'Nerves cannot reach every cell and need reset time, so glands pour chemical messengers into blood.',
    bridgeToNext: {
      targetStationId: 'st-03-digestion',
      label: 'Why this leads to Station 03 → Digestion',
      teaser: 'Commands and hormones need energy to run — time to take in food and break it down into fuel.'
    },
    labId: 'hormone',
    steps: [
      {
        id: 1,
        shortTitle: 'Why Blood?',
        title: 'Limits of Electrical Nerves',
        body: 'Electrical impulses only reach cells wired to nervous tissue, and each cell needs time to reset before firing again. So {{endocrine}} pour chemical messengers (hormones) straight into blood to reach EVERY cell steadily.',
        realLifeLink: 'Think of nerves like a landline wire (fast, limited rooms) and hormones like Wi-Fi/radio signals reaching everywhere.',
        highlightPart: 'all'
      },
      {
        id: 2,
        shortTitle: 'Adrenaline',
        title: 'Adrenaline Fight-or-Flight',
        body: 'In scary moments, adrenal glands release {{adrenaline}} into blood. Heart beats faster for more O₂, breathing speeds up, and blood is diverted away from digestive system and skin toward skeletal leg muscles.',
        realLifeLink: 'Notice your stomach feels weird and heart pounds right before running from a stray dog or entering an exam hall.',
        highlightPart: 'adrenal'
      },
      {
        id: 3,
        shortTitle: 'Growth & Sex',
        title: 'Thyroxin, Growth & Puberty',
        body: 'Pituitary releases growth hormone (dwarfism if too little). Thyroid makes {{thyroxin}} using iodine to regulate carb, protein & fat metabolism. At puberty, testes make testosterone (male) and ovaries make oestrogen (female).',
        realLifeLink: 'Use the Male/Female switch at the top to see Testes vs Ovaries light up in the torso.',
        highlightPart: 'thyroid_puberty'
      },
      {
        id: 4,
        shortTitle: 'Insulin',
        title: 'Insulin & Feedback Mechanism',
        body: 'Pancreas senses rising blood sugar and releases {{insulin}} to bring it down. The timing and exact amount of hormone release are controlled by a {{feedback mechanism}} — when sugar drops, insulin stops.',
        realLifeLink: 'Works just like a room thermostat or automatic rice cooker switching off once ready.',
        highlightPart: 'pancreas'
      }
    ],
    whatIfs: [
      {
        id: 'dog_chase',
        label: 'Trigger Emergency — Stray Dog Chase!',
        activeLabel: 'Adrenaline SURGE!',
        brokenSummary: 'Adrenal gland flashes! Heart pounds faster, ribcage expands rapidly for extra O₂, blood to the stomach/skin dims while leg skeletal muscles glow bright red for sprinting.',
        sebaQuestion: 'SEBA Q: "How does our body respond when adrenaline is secreted into blood?" → Faster heartbeat, faster breathing, blood diverted from gut/skin to skeletal muscles.'
      },
      {
        id: 'no_iodine',
        label: 'Remove Iodine From Diet',
        activeLabel: 'Goitre SWELLING!',
        brokenSummary: 'Without iodine, the thyroid gland cannot synthesize thyroxin properly — the neck visibly swells up into Goitre!',
        sebaQuestion: 'SEBA Q: "Why is the use of iodised salt advisable?" → Iodine is necessary for thyroid gland to make thyroxin; deficiency causes goitre (swollen neck).'
      },
      {
        id: 'no_insulin',
        label: 'Turn OFF Pancreas Insulin',
        activeLabel: 'Sugar FLOOD (Diabetes)!',
        brokenSummary: 'Yellow sugar cubes flood the bloodstream because insulin is missing! Patients with diabetes sometimes take insulin injections to restore control.',
        sebaQuestion: 'SEBA Q: "Why are some patients of diabetes treated by giving injections of insulin?" → Their pancreas does not produce enough insulin, so injections lower high blood sugar.'
      }
    ],
    doodle: {
      title: 'Human Endocrine Glands Map',
      stamp: 'SEBA Ch 7 • pp. 122–125',
      subtitle: 'Ductless glands pouring hormones straight into blood',
      table: {
        title: 'SEBA Hormone Summary Table',
        headers: ['Gland', 'Hormone', 'Main Function / Deficit'],
        rows: [
          ['Pituitary', 'Growth hormone', 'Regulates growth & development (low = dwarfism)'],
          ['Thyroid', 'Thyroxin (needs I₂)', 'Carb, protein, fat metabolism (low I₂ = goitre)'],
          ['Adrenal', 'Adrenaline', 'Emergency response: fast heart, breath, leg blood'],
          ['Pancreas', 'Insulin', 'Lowers blood sugar (low = diabetes)'],
          ['Testes / Ovaries', 'Testosterone / Oestrogen', 'Puberty changes in boys / girls']
        ]
      },
      examTraps: [
        'Endocrine glands have NO ducts — hormones are poured directly into the BLOOD stream.',
        'For "How are hormone levels regulated?", always write the exact term: "Feedback Mechanism" with the blood sugar & insulin example.'
      ]
    },
    bullets: [
      'Hormones overcome two nerve limits: nerves reach limited cells & need reset time between impulses.',
      'Adrenaline diverts blood AWAY from digestive system and skin TO skeletal muscles.',
      'Iodine is essential for thyroid gland to synthesize thyroxin; deficiency causes swollen neck (goitre).',
      'Pituitary gland secretes growth hormone; deficiency in childhood leads to dwarfism.',
      'Pancreas secretes insulin to regulate blood sugar levels; deficiency causes diabetes.',
      'Timing and amount of hormones released are regulated by feedback mechanisms.'
    ],
    flashcards: [
      {
        id: 'h-fc-1',
        question: 'Why is the use of iodised salt advisable?',
        answer: 'Iodine is necessary for the thyroid gland to make thyroxin hormone, which regulates carbohydrate, protein and fat metabolism. Deficiency causes goitre (swollen neck).',
        pageRef: 'Ch 7 • p. 124'
      },
      {
        id: 'h-fc-2',
        question: 'How does our body respond when adrenaline is secreted into blood?',
        answer: 'The heart beats faster (more O₂ to muscles), breathing rate increases, and blood flow to the digestive system and skin is reduced so more blood reaches skeletal muscles.',
        pageRef: 'Ch 7 • p. 123'
      },
      {
        id: 'h-fc-3',
        question: 'Why are some patients of diabetes given insulin injections?',
        answer: 'Insulin from the pancreas regulates blood sugar levels. If it is not secreted in proper amounts, blood sugar rises and causes harmful effects, so injections control it.',
        pageRef: 'Ch 7 • pp. 124–125'
      },
      {
        id: 'h-fc-4',
        question: 'What is a feedback mechanism? Give one example.',
        answer: 'A mechanism regulating the timing and amount of hormone released. E.g., when blood sugar rises, pancreas cells detect it and release more insulin; as sugar falls, insulin secretion reduces.',
        pageRef: 'Ch 7 • p. 125'
      },
      {
        id: 'h-fc-5',
        question: 'Which glands produce testosterone and oestrogen during puberty?',
        answer: 'Testes produce testosterone in males, and ovaries produce oestrogen in females.',
        pageRef: 'Ch 7 • p. 124'
      }
    ],
    mcqs: [
      {
        id: 'h-mcq-1',
        question: 'Which hormone requires iodine for its synthesis?',
        options: ['Insulin', 'Adrenaline', 'Thyroxin', 'Growth hormone'],
        correctIndex: 2,
        explanation: 'Thyroid gland needs iodine to synthesize thyroxin; lack of iodine causes goitre.'
      },
      {
        id: 'h-mcq-2',
        question: 'During an emergency, adrenaline reduces blood flow to:',
        options: ['Skeletal leg muscles', 'Lungs', 'Digestive system and skin', 'Heart muscle'],
        correctIndex: 2,
        explanation: 'Small arteries around the gut and skin contract to divert extra blood to skeletal muscles.'
      },
      {
        id: 'h-mcq-3',
        question: 'Dwarfism in childhood is caused by deficiency of:',
        options: ['Growth hormone (pituitary)', 'Insulin (pancreas)', 'Oestrogen (ovaries)', 'Thyroxin (thyroid)'],
        correctIndex: 0,
        explanation: 'Pituitary gland secretes growth hormone which regulates body growth and development.'
      },
      {
        id: 'h-mcq-4',
        question: 'The timing and amount of hormone released are controlled by:',
        options: ['Reflex arcs', 'Feedback mechanisms', 'Peristalsis', 'Diffusion'],
        correctIndex: 1,
        explanation: 'Feedback mechanisms automatically turn hormone release up or down as blood levels change.'
      }
    ],
    searchKeywords: ['hormone', 'endocrine', 'adrenaline', 'thyroxin', 'iodine', 'goitre', 'pituitary', 'growth hormone', 'dwarfism', 'insulin', 'pancreas', 'diabetes', 'testosterone', 'oestrogen', 'feedback', 'p. 122', 'p. 123', 'p. 124', 'p. 125']
  },
  {
    id: 'st-03-digestion',
    trackId: 'track-1-human',
    number: '03',
    title: 'Mouth to Anus — Digestion Line',
    shortTitle: 'Digestion',
    chapter: 'SEBA Ch 6, Sec 6.2.4',
    pages: 'pp. 98–101',
    badgeText: 'Ch 6 • pp. 98–101',
    bodyRegion: 'belly',
    chronologicalRole: 'Body needs fuel to stay alive & obey brain commands — taking in and breaking down food.',
    bridgeToNext: {
      targetStationId: 'st-04-respiration',
      label: 'Why this leads to Station 04 → Lungs & Respiration',
      teaser: 'Glucose is now absorbed into blood — next we breathe in O₂ to unlock ATP energy from it.'
    },
    labId: 'digestion',
    steps: [
      {
        id: 1,
        shortTitle: 'Mouth',
        title: 'Mouth & Oesophagus',
        body: 'Teeth crush food and saliva wets it. {{salivary amylase}} breaks complex starch into simple sugar (Activity 6.3 iodine test stays colourless with saliva!). Rhythmic {{peristalsis}} pushes food down the oesophagus.',
        realLifeLink: 'Chew plain rice slowly for 30 seconds — it starts tasting slightly sweet from starch turning into sugar.',
        highlightPart: 'mouth'
      },
      {
        id: 2,
        shortTitle: 'Stomach',
        title: 'Stomach Acid & Protein Start',
        body: 'Gastric glands release HCl (makes medium acidic + kills germs), {{pepsin}} (digests protein), and mucus (protects inner wall). A sphincter muscle releases small bits of food into the small intestine.',
        realLifeLink: 'Skipping meals while acid sits inside can cause burning acidity when mucus protection is stressed.',
        highlightPart: 'stomach'
      },
      {
        id: 3,
        shortTitle: 'Liver/Panc.',
        title: 'Small Intestine Helpers',
        body: 'Liver’s bile juice makes acidic food alkaline and does {{emulsification}} — breaking huge fat globules into tiny droplets. Pancreas sends trypsin (protein) and lipase (breaks down emulsified fat).',
        realLifeLink: 'Bile acts just like kitchen soap splitting big oily grease into tiny wash-away dots.',
        highlightPart: 'helpers'
      },
      {
        id: 4,
        shortTitle: 'Villi',
        title: 'Complete Digestion & Villi',
        body: 'Intestinal juice finishes the job: proteins → amino acids, carbs → glucose, fats → fatty acids + glycerol. Finger-like {{villi}} massively increase surface area to absorb food into blood. Herbivores have longer small intestines to digest cellulose.',
        realLifeLink: 'Cows eat grass (cellulose) so need a long intestine; tigers eat meat (easier to digest) so have a shorter one.',
        highlightPart: 'villi'
      },
      {
        id: 5,
        shortTitle: 'Large Int.',
        title: 'Large Intestine, Anus & Caries',
        body: 'Unabsorbed food enters the large intestine where more villi absorb remaining water. Waste leaves via the anus (anal sphincter). On teeth, plaque lets bacteria turn sugar into acid that softens enamel — dental caries.',
        realLifeLink: 'Brushing removes sticky bacterial plaque before acids can eat holes into tooth enamel.',
        highlightPart: 'large'
      }
    ],
    whatIfs: [
      {
        id: 'no_mucus',
        label: 'Turn OFF Stomach Mucus',
        activeLabel: 'Acid BURNING Wall!',
        brokenSummary: 'The green protective lining vanishes! HCl burns bright red patches directly on the inner stomach wall causing severe acidity and ulcers.',
        sebaQuestion: 'SEBA Q: "What is the role of mucus in the stomach?" → Protects the inner lining of the stomach from the corrosive action of hydrochloric acid under normal conditions.'
      },
      {
        id: 'no_hcl',
        label: 'Turn OFF Stomach HCl',
        activeLabel: 'Pepsin ASLEEP!',
        brokenSummary: 'Pepsin icons turn grey ("Zzz")! Without HCl creating an acidic medium, pepsin cannot digest proteins at all, so protein chunks pass untouched.',
        sebaQuestion: 'SEBA Q: "What is the role of the acid in our stomach?" → Creates an acidic medium which facilitates the action of the enzyme pepsin (and kills germs).'
      },
      {
        id: 'no_bile',
        label: 'Turn OFF Liver Bile',
        activeLabel: 'Giant Fat CLOG!',
        brokenSummary: 'Huge yellow fat blobs stay stuck together! Pancreatic lipase bounces off uselessly because fats are not emulsified and the food remains acidic.',
        sebaQuestion: 'SEBA Q: "How are fats digested in our bodies?" → Bile salts emulsify large fat globules into small ones in the small intestine; then lipase breaks them into fatty acids & glycerol.'
      }
    ],
    doodle: {
      title: 'Alimentary Canal & Enzymes',
      stamp: 'SEBA Ch 6 • pp. 98–101',
      subtitle: 'Complete assembly line from mouth to anus',
      table: {
        title: 'Must-Memorise Enzyme / Juice Table',
        headers: ['Site / Source', 'Juice / Enzyme', 'Exact Action'],
        rows: [
          ['Mouth (Salivary)', 'Salivary amylase', 'Starch → Sugar'],
          ['Stomach (Gastric)', 'HCl + Pepsin + Mucus', 'Acidic medium + Protein digestion + Wall shield'],
          ['Liver (via Gall b.)', 'Bile juice (NO enzyme!)', 'Alkaline medium + Emulsifies fats'],
          ['Pancreas', 'Trypsin & Lipase', 'Proteins & emulsified fats'],
          ['Small Intestine', 'Intestinal juice', 'Carbs→Glucose, Prot→Amino acids, Fats→FA+Glycerol']
        ]
      },
      examTraps: [
        'Bile contains NO enzymes — it ONLY makes food alkaline and emulsifies large fat globules into smaller ones.',
        'COMPLETE digestion happens in the SMALL INTESTINE, NOT in the stomach!'
      ]
    },
    bullets: [
      'Salivary amylase breaks starch into sugar in the mouth; peristalsis pushes food down.',
      'Stomach HCl creates an acidic medium for pepsin to act; mucus protects stomach lining.',
      'Small intestine receives bile (liver) and pancreatic juice (pancreas) — it is the site of COMPLETE digestion.',
      'Bile makes food alkaline and emulsifies large fat globules into smaller globules (NO enzyme).',
      'Villi inside small intestine increase surface area for absorption of digested food into blood.',
      'Herbivores have longer small intestines (for cellulose); carnivores have shorter ones (meat is easier).'
    ],
    flashcards: [
      {
        id: 'd-fc-1',
        question: 'What is the role of acid (HCl) in our stomach?',
        answer: 'HCl creates an acidic medium which facilitates the action of the protein-digesting enzyme pepsin (and also kills bacteria entering with food).',
        pageRef: 'Ch 6 • p. 99'
      },
      {
        id: 'd-fc-2',
        question: 'What is the function of digestive enzymes like amylase, pepsin, trypsin and lipase?',
        answer: 'They break down complex insoluble food molecules into simple, small, soluble molecules that can be absorbed into blood.',
        pageRef: 'Ch 6 • pp. 99–100'
      },
      {
        id: 'd-fc-3',
        question: 'How is the small intestine designed to absorb digested food?',
        answer: 'Its inner lining has numerous finger-like projections called villi which increase surface area for absorption and are richly supplied with blood vessels.',
        pageRef: 'Ch 6 • p. 100'
      },
      {
        id: 'd-fc-4',
        question: 'Why do herbivores have a longer small intestine than carnivores?',
        answer: 'Herbivores eat grass which contains cellulose — harder to digest, so needs a longer small intestine. Meat is easier to digest, so carnivores have shorter ones.',
        pageRef: 'Ch 6 • p. 100'
      },
      {
        id: 'd-fc-5',
        question: 'What is the role of bile juice if it contains no enzymes?',
        answer: 'Bile makes the acidic food coming from the stomach alkaline for pancreatic enzymes, and breaks large fat globules into smaller globules (emulsification).',
        pageRef: 'Ch 6 • p. 100'
      }
    ],
    mcqs: [
      {
        id: 'd-mcq-1',
        question: 'Which enzyme works in the mouth to convert starch into sugar?',
        options: ['Pepsin', 'Lipase', 'Salivary amylase', 'Trypsin'],
        correctIndex: 2,
        explanation: 'Salivary glands secrete salivary amylase which digests starch into simple sugar.'
      },
      {
        id: 'd-mcq-2',
        question: 'Where does complete digestion of carbohydrates, proteins and fats occur?',
        options: ['Stomach', 'Mouth', 'Small intestine', 'Large intestine'],
        correctIndex: 2,
        explanation: 'Small intestine receives bile, pancreatic juice, and intestinal juice to complete all digestion.'
      },
      {
        id: 'd-mcq-3',
        question: 'Which juice contains NO digestive enzymes?',
        options: ['Saliva', 'Gastric juice', 'Bile juice', 'Pancreatic juice'],
        correctIndex: 2,
        explanation: 'Bile alkalises food and emulsifies fats physically using bile salts — it has no enzymes.'
      },
      {
        id: 'd-mcq-4',
        question: 'Finger-like projections that absorb digested food in the small intestine are:',
        options: ['Alveoli', 'Villi', 'Nephrons', 'Dendrites'],
        correctIndex: 1,
        explanation: 'Villi increase surface area inside the small intestine for quick absorption into blood.'
      }
    ],
    searchKeywords: ['digestion', 'mouth', 'saliva', 'amylase', 'starch', 'iodine', 'oesophagus', 'peristalsis', 'stomach', 'hcl', 'pepsin', 'mucus', 'liver', 'bile', 'emulsification', 'pancreas', 'trypsin', 'lipase', 'small intestine', 'villi', 'herbivore', 'carnivore', 'cellulose', 'large intestine', 'anus', 'caries', 'p. 98', 'p. 99', 'p. 100', 'p. 101']
  },
  {
    id: 'st-04-respiration',
    trackId: 'track-1-human',
    number: '04',
    title: 'Lungs & Cellular Respiration',
    shortTitle: 'Respiration',
    chapter: 'SEBA Ch 6, Sec 6.3',
    pages: 'pp. 101–105',
    badgeText: 'Ch 6 • pp. 101–105',
    bodyRegion: 'chest',
    chronologicalRole: 'Food glucose is now inside cells — breathe in oxygen to unlock ATP energy from it.',
    bridgeToNext: {
      targetStationId: 'st-05-heart',
      label: 'Why this leads to Station 05 → Heart & Blood',
      teaser: 'Glucose sits at the gut and O₂ sits at the lungs — now pump both to every toe via a leak-proof highway.'
    },
    labId: 'respiration',
    steps: [
      {
        id: 1,
        shortTitle: 'Breathing',
        title: 'Airway, Cartilage & Diaphragm',
        body: 'Nostril hair & mucus filter dust. C-shaped {{cartilage rings}} keep the throat air-passage from collapsing. On inhale, ribs lift and diaphragm flattens so chest expands. A residual volume of air ALWAYS stays inside lungs.',
        realLifeLink: 'Place a hand on your chest and take a deep breath — feel ribs lift out and belly push slightly down.',
        highlightPart: 'airway'
      },
      {
        id: 2,
        shortTitle: 'Alveoli',
        title: 'Alveoli & Haemoglobin',
        body: 'Balloon-like {{alveoli}} expand exchange surface to ~80 m². {{haemoglobin}} in red blood cells carries O₂ — without it, diffusion alone would take 3 years to reach your toes! CO₂ is more soluble and travels mostly dissolved in blood.',
        realLifeLink: '80 square metres inside your chest is about the size of a badminton court folded neatly into two lungs.',
        highlightPart: 'alveoli'
      },
      {
        id: 3,
        shortTitle: 'Cytoplasm',
        title: 'Step 1: Glucose (6C) → Pyruvate (3C)',
        body: 'Inside EVERY living cell’s cytoplasm, 6-carbon glucose splits into 3-carbon {{pyruvate}}. This first step happens the same way whether oxygen is present or absent.',
        realLifeLink: 'Every cell — yeast, human muscle, or brain — begins energy release with this exact same split.',
        highlightPart: 'cytoplasm'
      },
      {
        id: 4,
        shortTitle: '3 Pathways',
        title: 'The 3 Pyruvate Pathways',
        body: '1) Yeast (no O₂): Ethanol (2C) + CO₂ + little energy. 2) Muscle (lack of O₂): {{lactic acid}} (3C) → cramps! 3) Mitochondria (with O₂): CO₂ (1C) + H₂O + high {{atp}} energy.',
        realLifeLink: 'Running a sudden 200 m sprint outpaces oxygen supply, causing lactic acid cramps in your calves.',
        highlightPart: 'pathways'
      }
    ],
    whatIfs: [
      {
        id: 'no_cartilage',
        label: 'Remove Cartilage Rings',
        activeLabel: 'Windpipe COLLAPSED!',
        brokenSummary: 'The throat air-passage collapses flat like a soft wet straw when air leaves! Rings of cartilage keep the airway open at all times.',
        sebaQuestion: 'SEBA Q: "Why are rings of cartilage present in the throat?" → To ensure that the air-passage does not collapse.'
      },
      {
        id: 'sprint_cramp',
        label: 'Sprint Fast — Muscle Lack of O₂',
        activeLabel: 'Lactic Acid CRAMP!',
        brokenSummary: 'Muscle cells switch from mitochondria (with O₂) to the anaerobic muscle pathway! 3-carbon Lactic Acid piles up causing sudden leg cramps.',
        sebaQuestion: 'SEBA Q: "What causes sudden cramps in our muscles during vigorous activity?" → Breakdown of pyruvate into 3-carbon lactic acid in lack of oxygen.'
      },
      {
        id: 'no_haemoglobin',
        label: 'Remove Haemoglobin',
        activeLabel: '3 YEARS to Toe!',
        brokenSummary: 'Oxygen dots crawl sluggishly from the lungs! A red timer shows "3 YEARS" because diffusion alone is way too slow for a large human body.',
        sebaQuestion: 'SEBA Q: "Why is diffusion insufficient to meet oxygen requirements of multicellular organisms?" → Body volume is large and not all cells touch air; diffusion would take ~3 years to reach toes.'
      }
    ],
    doodle: {
      title: 'Lungs & 3-Pathway Glucose Split',
      stamp: 'SEBA Ch 6 • pp. 101–105',
      subtitle: 'Exact carbon counts & cell sites for board exams',
      table: {
        title: 'Breakdown of Glucose (6C) → Pyruvate (3C)',
        headers: ['Pathway / Condition', 'Site', 'Products (Carbon Count)'],
        rows: [
          ['Absence of O₂ (Yeast)', 'Cytoplasm (fermentation)', 'Ethanol (2C) + CO₂ (1C) + Energy'],
          ['Lack of O₂ (Muscle)', 'Human muscle cells', 'Lactic acid (3C) + Energy → Cramps'],
          ['Presence of O₂ (Aerobic)', 'Mitochondria', 'CO₂ (1C) + H₂O + High ATP Energy']
        ]
      },
      examTraps: [
        'Always write exact CARBON counts: Glucose (6C) → Pyruvate (3C) → Ethanol (2C) / Lactic acid (3C) / CO₂ (1C).',
        'Do NOT mix up sites: Glucose→Pyruvate happens in CYTOPLASM; Aerobic Pyruvate→CO₂+H₂O happens in MITOCHONDRIA.'
      ]
    },
    bullets: [
      'Rings of cartilage in the throat ensure that the air-passage does not collapse.',
      'Lungs always keep a residual volume of air so there is sufficient time for O₂ absorption and CO₂ release.',
      'Alveoli give ~80 m² surface area for exchange of gases with blood capillaries.',
      'Haemoglobin (in RBCs) carries O₂; CO₂ is more soluble so mostly transported dissolved in blood.',
      'Glucose (6C) splits into Pyruvate (3C) in the cytoplasm; aerobic breakdown finishes in mitochondria.',
      'Anaerobic in yeast makes ethanol (2C) + CO₂; lack of O₂ in muscles makes lactic acid (3C) causing cramps.'
    ],
    flashcards: [
      {
        id: 'r-fc-1',
        question: 'Why are rings of cartilage present in the human throat?',
        answer: 'They ensure that the air-passage (trachea) does not collapse when air moves out during breathing.',
        pageRef: 'Ch 6 • p. 103'
      },
      {
        id: 'r-fc-2',
        question: 'How are the lungs designed to maximise exchange of gases?',
        answer: 'Passages divide into smaller tubes ending in balloon-like alveoli. Alveoli provide a huge surface area (~80 m²) and contain an extensive network of blood-vessels.',
        pageRef: 'Ch 6 • pp. 103–104'
      },
      {
        id: 'r-fc-3',
        question: 'What are the products when pyruvate breaks down in muscle cells with lack of O₂?',
        answer: 'Lactic acid (a 3-carbon molecule) and energy. Build-up of lactic acid during sudden activity causes muscle cramps.',
        pageRef: 'Ch 6 • p. 102'
      },
      {
        id: 'r-fc-4',
        question: 'How is oxygen and carbon dioxide transported in human beings?',
        answer: 'Haemoglobin (respiratory pigment in RBCs) takes up O₂ from lungs and carries it to tissues. CO₂ is more soluble in water so it is mostly transported in dissolved form in blood.',
        pageRef: 'Ch 6 • p. 104'
      },
      {
        id: 'r-fc-5',
        question: 'Why do lungs always contain a residual volume of air?',
        answer: 'So that there is sufficient time for oxygen to be absorbed into the blood and for carbon dioxide to be released during each breathing cycle.',
        pageRef: 'Ch 6 • p. 104'
      }
    ],
    mcqs: [
      {
        id: 'r-mcq-1',
        question: 'The breakdown of pyruvate to give CO₂, water and energy takes place in:',
        options: ['Cytoplasm', 'Mitochondria', 'Chloroplast', 'Nucleus'],
        correctIndex: 1,
        explanation: 'Aerobic breakdown of 3-carbon pyruvate finishes inside mitochondria, releasing high ATP energy.'
      },
      {
        id: 'r-mcq-2',
        question: 'During fermentation in yeast, pyruvate converts into:',
        options: ['Lactic acid (3C)', 'Ethanol (2C) + CO₂', 'Water only', 'Glucose (6C)'],
        correctIndex: 1,
        explanation: 'Yeast cells break pyruvate anaerobically into 2-carbon ethanol, CO₂ and a little energy.'
      },
      {
        id: 'r-mcq-3',
        question: 'How long would diffusion alone take for O₂ to travel from lungs to toes?',
        options: ['3 minutes', '3 hours', '3 days', 'About 3 years'],
        correctIndex: 3,
        explanation: 'SEBA p. 104 explicitly states diffusion alone would take roughly 3 years for O₂ to reach our toes!'
      },
      {
        id: 'r-mcq-4',
        question: 'Which pigment carries oxygen inside human red blood cells?',
        options: ['Chlorophyll', 'Haemoglobin', 'Pepsin', 'Insulin'],
        correctIndex: 1,
        explanation: 'Haemoglobin has a very high affinity for oxygen and carries it to oxygen-deficient tissues.'
      }
    ],
    searchKeywords: ['lungs', 'respiration', 'breathing', 'trachea', 'cartilage', 'alveoli', 'diaphragm', 'residual volume', 'haemoglobin', 'glucose', 'pyruvate', 'ethanol', 'yeast', 'lactic acid', 'cramp', 'mitochondria', 'cytoplasm', 'atp', 'p. 101', 'p. 102', 'p. 103', 'p. 104', 'p. 105']
  },
  {
    id: 'st-05-heart',
    trackId: 'track-1-human',
    number: '05',
    title: 'Heart, Blood & Double Circulation',
    shortTitle: 'Heart & Blood',
    chapter: 'SEBA Ch 6, Sec 6.4.1',
    pages: 'pp. 105–108',
    badgeText: 'Ch 6 • pp. 105–108',
    bodyRegion: 'chest',
    chronologicalRole: 'Glucose is at the gut and O₂ is at the lungs — pump them to every toe via a leak-proof highway.',
    bridgeToNext: {
      targetStationId: 'st-06-kidney',
      label: 'Why this leads to Station 06 → Kidneys & Nephron',
      teaser: 'Burning fuel dumps toxic urea into this very blood — time to filter it out without losing useful glucose.'
    },
    labId: 'heart',
    steps: [
      {
        id: 1,
        shortTitle: 'Blood/Lymph',
        title: 'Blood & Lymph Components',
        body: 'Plasma carries dissolved food, CO₂ and nitrogenous waste. RBCs carry O₂. {{platelets}} clot cuts to stop bleeding. Colourless {{lymph}} carries digested fat from intestine and drains excess fluid between cells.',
        realLifeLink: 'When a knee scrape stops bleeding and forms a brown scab, platelets just saved your blood pressure.',
        highlightPart: 'components'
      },
      {
        id: 2,
        shortTitle: 'Double Loop',
        title: 'Double Circulation Loop',
        body: 'In {{double circulation}}, blood passes through the heart TWICE per cycle: Lungs → Pulmonary Vein → Left Atrium → Left Ventricle → Aorta → Body → Vena Cava → Right Atrium → Right Ventricle → Pulmonary Artery → Lungs.',
        realLifeLink: 'One loop sends blood for oxygen refill (lungs), the second delivers fuel to the whole body.',
        highlightPart: 'loop'
      },
      {
        id: 3,
        shortTitle: '4 Chambers',
        title: 'Why 4 Chambers & Thick Ventricles?',
        body: 'A septum wall separates O₂-rich and CO₂-rich blood so warm-blooded birds and mammals get high energy to maintain body temperature. Ventricles pump farther so have thicker muscular walls than atria. Valves stop backflow.',
        realLifeLink: 'Fishes only have a 2-chambered heart because they do not need extra energy to keep their body warm.',
        highlightPart: 'chambers'
      },
      {
        id: 4,
        shortTitle: 'Vessels/BP',
        title: 'Arteries, Veins, Capillaries & BP',
        body: 'Arteries have thick elastic walls (high pressure, away from heart). Veins have thin walls + valves (toward heart). Capillaries are 1-cell thick for exchange. Normal BP is 120/80 mm Hg measured by a {{sphygmomanometer}}.',
        realLifeLink: 'Press two fingers on your wrist to feel high-pressure artery pulses rushing away from your heart.',
        highlightPart: 'vessels'
      }
    ],
    whatIfs: [
      {
        id: 'hole_septum',
        label: 'Punch Hole in Septum Wall',
        activeLabel: 'Blood MIXING (Purple)!',
        brokenSummary: 'Red O₂-rich and Blue CO₂-rich blood mix into dull purple! Body energy meter drops because cells stop receiving pure oxygen-rich blood.',
        sebaQuestion: 'SEBA Q: "Why is it necessary to separate oxygenated and deoxygenated blood in mammals and birds?" → High energy needs to constantly maintain body temperature.'
      },
      {
        id: 'no_platelets',
        label: 'Turn OFF Platelets + Cut Vessel',
        activeLabel: 'Nonstop LEAK (BP Drop)!',
        brokenSummary: 'Blood leaks continuously out of the cut capillary and the BP gauge plummets! Platelets plug injuries so the pumping system never loses pressure.',
        sebaQuestion: 'SEBA Q: "What happens if platelets are missing?" → Blood fails to clot at injury sites, causing excessive bleeding and dangerous loss of blood pressure.'
      },
      {
        id: 'break_valves',
        label: 'Break Heart Valves',
        activeLabel: 'BACKFLOW Alert!',
        brokenSummary: 'When ventricles squeeze hard, blood visibly shoots backward into the atria instead of forward into the aorta and pulmonary artery!',
        sebaQuestion: 'SEBA Q: "What is the function of valves in the heart?" → Valves ensure blood does not flow backwards when the atria or ventricles contract.'
      }
    ],
    doodle: {
      title: '4-Chamber Heart & Double Circulation',
      stamp: 'SEBA Ch 6 • pp. 105–108',
      subtitle: 'Zero-mixing Figure-8 loop + vessel comparison',
      table: {
        title: 'Arteries vs Veins vs Capillaries',
        headers: ['Vessel', 'Wall & Valves', 'Direction & Blood'],
        rows: [
          ['Arteries', 'Thick, elastic walls; NO valves', 'Away from heart (usually O₂-rich; except Pulmonary Artery!)'],
          ['Veins', 'Thin walls; HAVE valves', 'Toward heart (usually CO₂-rich; except Pulmonary Vein!)'],
          ['Capillaries', 'One-cell thick walls', 'Site of food/O₂/waste exchange with cells']
        ]
      },
      examTraps: [
        'Pulmonary ARTERY carries DEOXYGENATED blood (Heart → Lungs). Pulmonary VEIN carries OXYGENATED blood (Lungs → Heart)!',
        'Do NOT swap Ventricle and Atrium: Ventricles pump blood out to organs, so VENTRICLES have thicker muscular walls.'
      ]
    },
    bullets: [
      'Blood has plasma (fluid medium), RBCs (O₂), WBCs (defence), and platelets (clotting at leaks).',
      'Double circulation: blood goes through the heart TWICE during each complete cycle around the body.',
      'Left side of heart holds O₂-rich blood; Right side holds deoxygenated blood.',
      'Ventricles have thicker muscular walls than atria because they pump blood to various organs.',
      'Heart valves prevent backward flow of blood when atria or ventricles contract.',
      'Normal blood pressure: 120 mm Hg (systolic) / 80 mm Hg (diastolic), measured with a sphygmomanometer.'
    ],
    flashcards: [
      {
        id: 'ht-fc-1',
        question: 'Describe double circulation in human beings. Why is it necessary?',
        answer: 'Blood passes through the heart twice in one complete cycle (Heart→Lungs→Heart→Body→Heart). It keeps oxygenated and deoxygenated blood separate for high energy supply.',
        pageRef: 'Ch 6 • p. 106'
      },
      {
        id: 'ht-fc-2',
        question: 'Why do ventricles have thicker muscular walls than atria?',
        answer: 'Atria only push blood down to the ventricles beneath them, whereas ventricles have to pump blood far out into various organs and the lungs under higher pressure.',
        pageRef: 'Ch 6 • p. 106'
      },
      {
        id: 'ht-fc-3',
        question: 'What are the differences between arteries and veins?',
        answer: 'Arteries carry blood away from the heart under high pressure and have thick elastic walls without valves. Veins bring blood back to the heart and have thin walls with valves.',
        pageRef: 'Ch 6 • p. 107'
      },
      {
        id: 'ht-fc-4',
        question: 'What is lymph and what are its functions?',
        answer: 'Lymph is a colourless tissue fluid with less protein than plasma. It carries digested and absorbed fat from the intestine and drains excess fluid back into the blood.',
        pageRef: 'Ch 6 • p. 108'
      },
      {
        id: 'ht-fc-5',
        question: 'What is normal human blood pressure and which instrument measures it?',
        answer: '120 mm Hg (during ventricular contraction/systole) over 80 mm Hg (during relaxation/diastole). Measured with a sphygmomanometer.',
        pageRef: 'Ch 6 • p. 107'
      }
    ],
    mcqs: [
      {
        id: 'ht-mcq-1',
        question: 'Which blood vessel brings oxygenated blood from the lungs to the left atrium?',
        options: ['Pulmonary artery', 'Pulmonary vein', 'Vena cava', 'Aorta'],
        correctIndex: 1,
        explanation: 'Pulmonary vein is the special vein carrying oxygenated blood from lungs into the left atrium.'
      },
      {
        id: 'ht-mcq-2',
        question: 'Which blood cells help plug leaks by clotting blood at an injury?',
        options: ['RBCs', 'Platelets', 'Plasma', 'Lymph'],
        correctIndex: 1,
        explanation: 'Platelets circulate around the body and clot blood at points of injury to stop pressure loss.'
      },
      {
        id: 'ht-mcq-3',
        question: 'Normal systolic / diastolic blood pressure in a healthy adult is:',
        options: ['80 / 120 mm Hg', '120 / 80 mm Hg', '140 / 90 mm Hg', '100 / 60 mm Hg'],
        correctIndex: 1,
        explanation: 'Systolic (contraction) pressure is ~120 mm Hg and diastolic (relaxation) pressure is ~80 mm Hg.'
      },
      {
        id: 'ht-mcq-4',
        question: 'A fish has a heart with how many chambers?',
        options: ['2 chambers', '3 chambers', '4 chambers', '1 chamber'],
        correctIndex: 0,
        explanation: 'Fishes have 2-chambered hearts; blood passes through their heart only once per cycle.'
      }
    ],
    searchKeywords: ['heart', 'blood', 'double circulation', 'atrium', 'ventricle', 'septum', 'valve', 'artery', 'vein', 'capillary', 'pulmonary', 'aorta', 'vena cava', 'platelets', 'clot', 'lymph', 'plasma', 'blood pressure', '120/80', 'sphygmomanometer', 'p. 105', 'p. 106', 'p. 107', 'p. 108']
  },
  {
    id: 'st-06-kidney',
    trackId: 'track-1-human',
    number: '06',
    title: 'Kidneys & The Nephron Filter',
    shortTitle: 'Kidneys & Nephron',
    chapter: 'SEBA Ch 6, Sec 6.5.1',
    pages: 'pp. 110–111',
    badgeText: 'Ch 6 • pp. 110–111',
    bodyRegion: 'belly',
    chronologicalRole: 'Burning fuel creates toxic nitrogenous waste (urea) in blood — filter it out without losing useful glucose or water.',
    bridgeToNext: {
      targetStationId: 'st-07-repro',
      label: 'Why this leads to Station 07 → Human Reproduction',
      teaser: 'One human body can now think, eat, breathe, pump & clean — next, pass DNA to the next generation.'
    },
    labId: 'kidney',
    steps: [
      {
        id: 1,
        shortTitle: 'Organs',
        title: 'Human Excretory System',
        body: 'Two bean-shaped kidneys sit in the abdomen, one on either side of the backbone. Urine flows down two ureters into a muscular urinary bladder (under nervous control, so we can usually control urination) and leaves via the urethra.',
        realLifeLink: 'Because the bladder is muscular and wired to nerves, you can hold urination until you find a washroom.',
        highlightPart: 'organs'
      },
      {
        id: 2,
        shortTitle: 'Filtration',
        title: 'Step 1 — Glomerulus Filtration',
        body: 'Each kidney holds huge numbers of filtration units called {{nephron}}. Blood passes through thin-walled capillaries into the cup-shaped {{bowman\'s capsule}}. Nitrogenous waste (urea), glucose, amino acids, salts and water filter in together.',
        realLifeLink: 'Just like pouring tea through a fine strainer — useful liquid and tiny waste both drop in at first.',
        highlightPart: 'filtration'
      },
      {
        id: 3,
        shortTitle: 'Reabsorb',
        title: 'Step 2 — Selective Reabsorption',
        body: 'As the initial filtrate flows down the coiled tube, {{selective reabsorption}} pulls useful glucose, amino acids, salts and the required amount of water BACK into blood capillaries. Water reabsorbed depends on excess water & waste.',
        realLifeLink: 'On a hot dry day with little water drunk, kidneys pull back more water so urine looks dark and small.',
        highlightPart: 'reabsorb'
      },
      {
        id: 4,
        shortTitle: 'Dialysis',
        title: 'Artificial Kidney (Haemodialysis)',
        body: 'When both kidneys fail due to infection or injury, {{haemodialysis}} cleans blood through semi-permeable tubes bathed in dialysing fluid (same osmotic pressure as blood, NO nitrogenous waste). NOTE: NO reabsorption occurs in dialysis.',
        realLifeLink: 'Urea diffuses out from dirty blood into the clean fluid bath, and purified blood returns to the patient.',
        highlightPart: 'dialysis'
      }
    ],
    whatIfs: [
      {
        id: 'no_reabsorption',
        label: 'Turn OFF Selective Reabsorption',
        activeLabel: 'Glucose & Water LOST!',
        brokenSummary: 'Useful green glucose and massive blue water pour straight into the collecting duct as urine! Dehydration and energy crash alert!',
        sebaQuestion: 'SEBA Q: "Why is selective reabsorption important?" → It recovers useful glucose, amino acids, salts and required water back into blood instead of wasting them.'
      },
      {
        id: 'dehydrated',
        label: 'Dehydrated Day — Low Water Intake',
        activeLabel: 'Saving WATER!',
        brokenSummary: 'The tubule pulls MORE blue water dots back into the blood! Only a small volume of concentrated dark-yellow urine reaches the bladder.',
        sebaQuestion: 'SEBA Q: "How is the amount of urine produced regulated?" → Depends on how much excess water is in the body and how much dissolved waste needs to be excreted.'
      },
      {
        id: 'dialysis_mode',
        label: 'Kidney Failure → Switch ON Dialysis',
        activeLabel: 'Artificial Kidney ON!',
        brokenSummary: 'View switches to semi-permeable dialysis tubes bathed in fresh fluid. Red urea waste diffuses out into the tank while clean blood returns — with NO reabsorption.',
        sebaQuestion: 'SEBA Q: "How is an artificial kidney different from a normal kidney?" → An artificial kidney performs filtration/diffusion only; there is NO reabsorption.'
      }
    ],
    doodle: {
      title: 'Excretory System & Nephron Unit',
      stamp: 'SEBA Ch 6 • pp. 110–111',
      subtitle: 'Both steps of urine formation clearly mapped',
      table: {
        title: '2 Steps of Urine Formation in Nephron',
        headers: ['Step', 'Where It Happens', 'What Moves'],
        rows: [
          ['1. Filtration', 'Glomerulus + Bowman’s capsule', 'Urea, glucose, amino acids, salts, water → tube'],
          ['2. Selective reabsorption', 'Coiled tubular part', 'Glucose, amino acids, salts, needed water → BACK to blood'],
          ['3. Collection', 'Collecting duct → Ureter', 'Remaining water + urea → urinary bladder']
        ]
      },
      examTraps: [
        'Always write BOTH steps of urine formation: (1) Filtration in Bowman’s capsule AND (2) Selective reabsorption in tubular part.',
        'In Artificial Kidney (haemodialysis), explicitly state: "No reabsorption is involved."'
      ]
    },
    bullets: [
      'Excretory path: Kidneys → Ureters → Urinary bladder (muscular, nerve-controlled) → Urethra.',
      'Nephron is the basic filtration unit in each kidney.',
      'Initial filtrate contains glucose, amino acids, salts, a major amount of water, and nitrogenous waste (urea).',
      'Selective reabsorption returns useful glucose, amino acids, salts and needed water back into blood.',
      'Amount of urine depends on excess water in body and amount of dissolved waste to be excreted.',
      'Dialysing fluid has the same osmotic pressure as blood but NO nitrogenous waste; NO reabsorption happens.'
    ],
    flashcards: [
      {
        id: 'k-fc-1',
        question: 'Name the basic filtration unit present inside the human kidney.',
        answer: 'Nephron — a cluster of very thin-walled blood capillaries associated with the cup-shaped end of a coiled tube (Bowman’s capsule).',
        pageRef: 'Ch 6 • p. 111'
      },
      {
        id: 'k-fc-2',
        question: 'What are the methods/steps involved in urine formation?',
        answer: '(1) Filtration of blood in the glomerulus/Bowman’s capsule, and (2) Selective reabsorption of glucose, amino acids, salts and required water along the tubular part.',
        pageRef: 'Ch 6 • p. 111'
      },
      {
        id: 'k-fc-3',
        question: 'How is the amount of urine produced regulated?',
        answer: 'It depends on how much excess water is present in the body and on how much dissolved waste (like urea) needs to be excreted.',
        pageRef: 'Ch 6 • p. 111'
      },
      {
        id: 'k-fc-4',
        question: 'What is the key difference between a natural kidney and haemodialysis?',
        answer: 'In haemodialysis (artificial kidney), nitrogenous wastes diffuse into dialysing fluid, and there is NO reabsorption involved.',
        pageRef: 'Ch 6 • p. 111'
      },
      {
        id: 'k-fc-5',
        question: 'What is the role of the urinary bladder?',
        answer: 'It stores urine temporarily until the pressure of the expanded bladder leads to the urge to pass it out through the urethra; it is under nervous control.',
        pageRef: 'Ch 6 • p. 110'
      }
    ],
    mcqs: [
      {
        id: 'k-mcq-1',
        question: 'The kidneys in human beings are a part of the system for:',
        options: ['Nutrition', 'Respiration', 'Excretion', 'Transportation'],
        correctIndex: 2,
        explanation: 'Kidneys remove nitrogenous wastes such as urea and uric acid from blood — excretion.'
      },
      {
        id: 'k-mcq-2',
        question: 'Which substances are selectively reabsorbed along the tubular part of a nephron?',
        options: ['Only urea', 'Glucose, amino acids, salts & required water', 'Red blood cells', 'Only CO₂'],
        correctIndex: 1,
        explanation: 'Useful substances filtered initially are pulled back into blood as urine flows down the tube.'
      },
      {
        id: 'k-mcq-3',
        question: 'Dialysing fluid used in an artificial kidney has NO:',
        options: ['Water', 'Glucose', 'Nitrogenous wastes (like urea)', 'Osmotic pressure'],
        correctIndex: 2,
        explanation: 'Having no nitrogenous waste lets urea diffuse out of the patient’s blood into the fluid.'
      },
      {
        id: 'k-mcq-4',
        question: 'The correct order of urine pathway is:',
        options: ['Kidney → Urethra → Bladder → Ureter', 'Kidney → Ureter → Urinary bladder → Urethra', 'Bladder → Kidney → Ureter → Urethra', 'Ureter → Kidney → Bladder → Urethra'],
        correctIndex: 1,
        explanation: 'Urine formed in kidneys travels down ureters, collects in urinary bladder, and exits via urethra.'
      }
    ],
    searchKeywords: ['kidney', 'nephron', 'excretion', 'urea', 'uric acid', 'bowman', 'glomerulus', 'filtration', 'selective reabsorption', 'ureter', 'urinary bladder', 'urethra', 'dialysis', 'haemodialysis', 'artificial kidney', 'p. 110', 'p. 111']
  },
  {
    id: 'st-07-repro',
    trackId: 'track-1-human',
    number: '07',
    title: 'Human Reproduction & Health',
    shortTitle: 'Reproduction',
    chapter: 'SEBA Ch 8, Sec 8.3.3',
    pages: 'pp. 136–140',
    badgeText: 'Ch 8 • pp. 136–140',
    bodyRegion: 'lower',
    chronologicalRole: 'Individual survival is not forever — mature at puberty and pass DNA to the next generation.',
    bridgeToNext: {
      targetStationId: 'st-08-sexdet',
      label: 'Why this leads to Station 08 → XX vs XY Sex Determination',
      teaser: 'The zygote just formed inside the Fallopian tube — now watch the exact 50/50 genetic coin-flip.'
    },
    labId: 'repro',
    steps: [
      {
        id: 1,
        shortTitle: 'Puberty',
        title: 'Puberty & Chromosome Halving',
        body: 'During puberty, bodies mature to make germ cells (sperm/egg). Each germ cell carries HALF the chromosomes/DNA (23) so when they fuse, the baby gets the normal full set (46). Boys grow facial hair & deeper voice; girls develop breasts & begin {{menstruation}}.',
        realLifeLink: 'Common puberty changes in BOTH boys and girls include thick hair in armpits/genital area, oily skin & pimples.',
        highlightPart: 'puberty'
      },
      {
        id: 2,
        shortTitle: 'Male Sys.',
        title: 'Male Reproductive System',
        body: 'Testes sit in the scrotum outside the abdomen (needs LOWER temperature than body temp to make sperms!). Testes also make testosterone. Sperms travel up the {{vas deferens}}; seminal vesicles & prostate add fluid & nutrition. Urethra carries both urine and sperms.',
        realLifeLink: 'Toggle Male / Female in the sticky bar above to inspect both textbook diagrams.',
        highlightPart: 'male'
      },
      {
        id: 3,
        shortTitle: 'Female Sys.',
        title: 'Female System & Fertilisation',
        body: 'Ovaries release 1 egg every month. Sperms enter via the vagina and meet the egg inside the {{fallopian tube}} (oviduct) — the exact site of fertilisation! The fertilised egg ({{zygote}}) divides into an embryo and implants in the thick uterus lining.',
        realLifeLink: 'Never write that fertilisation happens in the uterus — it happens inside the Fallopian tube (oviduct)!',
        highlightPart: 'female'
      },
      {
        id: 4,
        shortTitle: 'Placenta/Period',
        title: 'Placenta vs Menstruation',
        body: 'If fertilised: disc-shaped {{placenta}} with villi passes glucose & O₂ from mother to embryo, and removes waste substances back to mother (~9 months pregnancy; rhythmic uterine contractions deliver baby). If NOT fertilised: egg lives ~1 day, thick lining breaks down and exits as blood & mucus for 2–8 days ({{menstruation}}).',
        realLifeLink: 'Menstruation is simply the uterus clearing out the unused soft cushion lining each month.',
        highlightPart: 'placenta'
      },
      {
        id: 5,
        shortTitle: 'Health/STDs',
        title: 'STDs & 4 Contraceptive Methods',
        body: 'Bacterial STDs: Gonorrhoea & Syphilis. Viral STDs: Warts & HIV-AIDS. 4 Methods: (1) Condom barrier [ONLY method blocking STDs too!], (2) Oral pills [change hormone balance, side effects], (3) {{copper-t}} in uterus [NO STD protection, may irritate], (4) Surgery [vasectomy/tubectomy]. Illegal female foeticide harms child sex ratio.',
        realLifeLink: 'Flip the Contraceptive Comparison switch below to compare pregnancy vs STD protection live!',
        highlightPart: 'health'
      }
    ],
    whatIfs: [
      {
        id: 'unfertilised',
        label: 'Egg NOT Fertilised (Menstruation)',
        activeLabel: 'Lining Shedding (2–8d)!',
        brokenSummary: 'The unfertilised egg lives only about 1 day! The thick spongy red uterine lining slowly breaks down and sheds out as blood and mucus for 2 to 8 days.',
        sebaQuestion: 'SEBA Q: "Why does menstruation occur?" → Every month the uterus prepares a thick spongy lining for a fertilised egg; if the egg is not fertilised, this lining breaks down and exits via the vagina.'
      },
      {
        id: 'warm_testes',
        label: 'Move Testes Inside Warm Abdomen',
        activeLabel: 'Too Hot (37°C) — STALLED!',
        brokenSummary: 'Temperature gauge jumps to 37°C! The sperm factory stalls because sperm formation requires a LOWER temperature than normal body temperature.',
        sebaQuestion: 'SEBA Q: "Why are testes located outside the abdominal cavity in the scrotum?" → Sperm formation requires a lower temperature than normal body temperature.'
      },
      {
        id: 'contraceptive_test',
        label: 'Compare Contraceptive Method',
        activeLabel: 'Comparing Method',
        brokenSummary: 'Select Condom, Oral Pills, Copper-T, or Surgery below to test whether it blocks pregnancy AND sexually transmitted diseases (STDs).',
        sebaQuestion: 'SEBA Q: "If a woman is using a Copper-T, will it help in protecting her from sexually transmitted diseases?" → NO! Only barrier methods like condoms prevent both pregnancy and STDs.',
        kind: 'cycle',
        options: [
          {
            value: 'condom',
            label: 'Condom',
            summary: 'Blocks Pregnancy: YES • Blocks STDs: YES (Physical barrier prevents fluid contact.)',
            question: 'Only barrier method (condom) protects against BOTH unwanted pregnancy and STDs.'
          },
          {
            value: 'pills',
            label: 'Oral Pills',
            summary: 'Blocks Pregnancy: YES • Blocks STDs: NO (Changes hormonal balance; eggs not released; can cause side effects.)',
            question: 'Oral pills change hormone balance so eggs are not released, with zero STD protection.'
          },
          {
            value: 'copper_t',
            label: 'Copper-T',
            summary: 'Blocks Pregnancy: YES • Blocks STDs: NO (Placed in UTERUS; may cause side effects due to irritation.)',
            question: 'Copper-T (IUCD) sits inside the uterus to prevent pregnancy — it does NOT block STDs!'
          },
          {
            value: 'surgery',
            label: 'Surgery',
            summary: 'Blocks Pregnancy: YES • Blocks STDs: NO (Blocks vas deferens or fallopian tube permanently; infection risk if poorly done.)',
            question: 'Surgical block prevents sperm/egg meeting permanently, safe long-term if properly done, but NO STD protection.'
          }
        ]
      }
    ],
    doodle: {
      title: 'Human Reproduction & Contraception',
      stamp: 'SEBA Ch 8 • pp. 136–140',
      subtitle: 'Male/Female parts + Placenta + 4 Methods Table',
      table: {
        title: '4 Contraceptive Methods (SEBA Exact)',
        headers: ['Method', 'Blocks Pregnancy?', 'Blocks STDs?', 'Key Note'],
        rows: [
          ['Condom (Barrier)', 'YES', 'YES ✓', 'Prevents sperm + fluid contact'],
          ['Oral Pills', 'YES', 'NO ✗', 'Changes hormone balance; side effects'],
          ['Copper-T (IUCD)', 'YES', 'NO ✗', 'Placed in uterus; irritation risk'],
          ['Surgery', 'YES', 'NO ✗', 'Vas deferens / fallopian tube blocked']
        ]
      },
      secondaryTable: {
        title: 'Sexually Transmitted Diseases (STDs)',
        headers: ['Type', 'SEBA Examples'],
        rows: [
          ['Bacterial', 'Gonorrhoea, Syphilis'],
          ['Viral', 'Warts, HIV-AIDS']
        ]
      },
      examTraps: [
        'Fertilisation takes place in the FALLOPIAN TUBE (oviduct), NOT in the uterus.',
        'Placenta passes glucose & O₂ to embryo and removes WASTE substances (do NOT write "water"!) back to mother.',
        'Menstruation lasts about 2 to 8 days (NOT 2–6 days!).',
        'Copper-T sits in the uterus and does NOT protect against STDs.'
      ]
    },
    bullets: [
      'Testes sit in the scrotum outside the abdomen because sperm formation needs a lower temperature.',
      'Seminal vesicles & prostate gland add secretions for easier transport and nutrition of sperms.',
      'Fertilisation happens in the Fallopian tube (oviduct); embryo implants in the thick uterus lining.',
      'Placenta (disc with villi) supplies glucose & O₂ to embryo and carries waste substances back to mother.',
      'If egg is not fertilised (lives ~1 day), lining breaks down as menstruation lasting about 2–8 days.',
      'Bacterial STDs: Gonorrhoea, Syphilis. Viral STDs: Warts, HIV-AIDS. Only condoms block STDs too.'
    ],
    flashcards: [
      {
        id: 'rp-fc-1',
        question: 'What is the role of the seminal vesicles and prostate gland?',
        answer: 'They add secretions to the vas deferens so that sperms are in a fluid making transport easier, and this fluid also provides nutrition to the sperms.',
        pageRef: 'Ch 8 • p. 137'
      },
      {
        id: 'rp-fc-2',
        question: 'How does the embryo get nourishment inside the mother’s body?',
        answer: 'Through a special disc-shaped tissue called the placenta embedded in the uterine wall. Its villi provide large surface area for glucose & O₂ to pass to the embryo and waste substances back to the mother.',
        pageRef: 'Ch 8 • p. 138'
      },
      {
        id: 'rp-fc-3',
        question: 'Why does menstruation occur and how long does it last?',
        answer: 'Every month the uterus builds a thick spongy lining for a fertilised egg. If the egg (lives ~1 day) is not fertilised, the lining breaks down and comes out as blood and mucus for about 2 to 8 days.',
        pageRef: 'Ch 8 • p. 138'
      },
      {
        id: 'rp-fc-4',
        question: 'If a woman uses Copper-T, will it protect her from STDs?',
        answer: 'NO. Copper-T (placed in the uterus) only prevents pregnancy. It does not act as a barrier against infected fluids, so it gives zero STD protection.',
        pageRef: 'Ch 8 • p. 139'
      },
      {
        id: 'rp-fc-5',
        question: 'Name two bacterial and two viral STDs from the SEBA textbook.',
        answer: 'Bacterial: Gonorrhoea and Syphilis. Viral: Warts and HIV-AIDS.',
        pageRef: 'Ch 8 • p. 139'
      }
    ],
    mcqs: [
      {
        id: 'rp-mcq-1',
        question: 'In human females, fertilisation takes place inside the:',
        options: ['Uterus', 'Vagina', 'Fallopian tube (Oviduct)', 'Cervix'],
        correctIndex: 2,
        explanation: 'The egg released from the ovary meets sperms in the Fallopian tube (oviduct).'
      },
      {
        id: 'rp-mcq-2',
        question: 'Which contraceptive method protects against BOTH pregnancy AND STDs?',
        options: ['Oral pills', 'Copper-T', 'Condom (barrier)', 'Surgical blocking'],
        correctIndex: 2,
        explanation: 'Condoms act as a physical barrier preventing contact of body fluids carrying STDs.'
      },
      {
        id: 'rp-mcq-3',
        question: 'How long does menstruation usually last?',
        options: ['1 day', '2 to 8 days', '14 days', '28 days'],
        correctIndex: 1,
        explanation: 'SEBA p. 138 states the lining breaks down as blood and mucus lasting roughly 2 to 8 days.'
      },
      {
        id: 'rp-mcq-4',
        question: 'Which of the following is NOT part of the female reproductive system?',
        options: ['Ovary', 'Uterus', 'Vas deferens', 'Fallopian tube'],
        correctIndex: 2,
        explanation: 'Vas deferens is a tube inside the male reproductive system.'
      }
    ],
    searchKeywords: ['reproduction', 'puberty', 'male', 'female', 'testes', 'scrotum', 'vas deferens', 'prostate', 'seminal vesicle', 'urethra', 'sperm', 'ovary', 'egg', 'fallopian tube', 'oviduct', 'uterus', 'cervix', 'vagina', 'placenta', 'menstruation', '2-8 days', 'std', 'gonorrhoea', 'syphilis', 'warts', 'hiv', 'aids', 'condom', 'copper-t', 'iucd', 'oral pills', 'surgery', 'foeticide', 'p. 136', 'p. 137', 'p. 138', 'p. 139', 'p. 140']
  },
  {
    id: 'st-08-sexdet',
    trackId: 'track-1-human',
    number: '08',
    title: 'Sex Determination — XX vs XY',
    shortTitle: 'XX vs XY',
    chapter: 'SEBA Ch 9, Sec 9.2.4',
    pages: 'pp. 146–147',
    badgeText: 'Ch 9 • pp. 146–147',
    bodyRegion: 'lower',
    chronologicalRole: 'The zygote just formed in the Fallopian tube — now watch the exact 50/50 genetic coin-flip.',
    labId: 'sexdet',
    steps: [
      {
        id: 1,
        shortTitle: '23 Pairs',
        title: '23 Pairs of Human Chromosomes',
        body: 'Humans have 23 pairs of chromosomes (46 total). Most (22 pairs) match in both men and women. The 23rd pair — {{sex chromosomes}} — is a perfect matched pair (XX) in women, and a mismatched pair (XY, where Y is shorter) in men.',
        realLifeLink: 'Every single cell in your body (except sperm & egg) carries this complete set of 23 pairs.',
        highlightPart: 'pairs'
      },
      {
        id: 2,
        shortTitle: 'Mother = X',
        title: 'Mother ALWAYS Gives an X',
        body: 'Because women carry XX, every single egg cell produced by the mother carries one X chromosome — zero exceptions.',
        realLifeLink: 'So a mother cannot possibly decide whether the baby is a boy or a girl.',
        highlightPart: 'mother'
      },
      {
        id: 3,
        shortTitle: 'Father X/Y',
        title: 'Father’s Sperm Decides (50/50)',
        body: 'Men carry XY, so 50% of sperms carry X and 50% carry Y. If an X-sperm fuses with Mother’s X-egg → {{zygote}} XX (Girl). If a Y-sperm fuses with X-egg → XY (Boy). Blaming the mother is scientifically WRONG!',
        realLifeLink: 'Every single pregnancy is an independent 50/50 coin flip — even after 3 daughters, the next chance is still 50/50!',
        highlightPart: 'cross'
      }
    ],
    whatIfs: [
      {
        id: 'flip_coin',
        label: 'Flip Father’s 50/50 Sperm (X vs Y)',
        activeLabel: 'Sperm Selected: Live Cross!',
        brokenSummary: 'Tap the X-sperm or Y-sperm buttons inside the lab to physically fertilise Mother’s X-egg and watch XX (Girl) or XY (Boy) assemble live!',
        sebaQuestion: 'SEBA Q: "How is the sex of the child determined in human beings?" → Mother always gives X; Father gives either X (XX Girl, 50%) or Y (XY Boy, 50%).'
      },
      {
        id: 'reptile_mode',
        label: 'Switch Species → Reptile Temperature Egg',
        activeLabel: 'Reptile Nest Temp ON!',
        brokenSummary: 'Some reptiles (like turtles/crocodiles) do NOT use genetics — the temperature at which fertilised eggs are kept decides sex! Snails can even change sex during their lifetime.',
        sebaQuestion: 'SEBA Q: "Give examples where sex is NOT genetically determined." → Some reptiles (temperature decides sex) and snails (can change sex — not genetically determined).'
      }
    ],
    doodle: {
      title: 'Human Sex Determination Cross',
      stamp: 'SEBA Ch 9 • pp. 146–147',
      subtitle: 'Exact textbook Punnett / flow cross for 2–3 marks',
      table: {
        title: 'Parent → Gametes → Offspring Cross',
        headers: ['Mother (XX)', 'Father (XY)', 'Resulting Zygote & Sex'],
        rows: [
          ['X (egg)', 'X (50% sperm)', 'XX → Girl (50%)'],
          ['X (egg)', 'Y (50% sperm)', 'XY → Boy (50%)']
        ]
      },
      secondaryTable: {
        title: 'Non-Genetic Contrast Box (SEBA p. 146)',
        headers: ['Animal', 'How Sex Is Decided'],
        rows: [
          ['Some reptiles (e.g. turtle)', 'Temperature at which fertilised eggs are kept'],
          ['Snails', 'Can change sex during lifetime (not genetic)']
        ]
      },
      examTraps: [
        'NEVER blame or write that the mother determines the sex of the child. Mother ALWAYS contributes X.',
        'Always draw the exact textbook cross: Mother XX (X, X) × Father XY (X, Y) → 50% XX (Girl), 50% XY (Boy).'
      ]
    },
    bullets: [
      'Humans have 23 pairs of chromosomes: 22 pairs identical + 1 pair of sex chromosomes.',
      'Women have a perfect pair of sex chromosomes: XX. Men have a mismatched pair: XY (Y is shorter).',
      'Every egg from the mother carries ONE X chromosome.',
      '50% of sperms carry X and 50% carry Y — the father’s sperm determines the sex of the child.',
      'X + X = XX (Girl, 50% chance); X + Y = XY (Boy, 50% chance).',
      'In some reptiles temperature decides sex; snails can change sex (not genetically determined).'
    ],
    flashcards: [
      {
        id: 'sd-fc-1',
        question: 'How is the sex of a child determined in human beings?',
        answer: 'All children inherit an X chromosome from their mother. If they inherit X from their father they become a girl (XX); if they inherit Y from their father they become a boy (XY).',
        pageRef: 'Ch 9 • p. 146'
      },
      {
        id: 'sd-fc-2',
        question: 'Why is the male sex chromosome pair called "mismatched"?',
        answer: 'Males have one normal-sized X chromosome and one shorter chromosome called Y (XY). Females have a perfect matched pair (XX).',
        pageRef: 'Ch 9 • p. 146'
      },
      {
        id: 'sd-fc-3',
        question: 'Give an example of animals where sex is NOT determined genetically.',
        answer: 'In some reptiles, the temperature at which fertilised eggs are kept determines sex. Snails can change sex during their lifetime.',
        pageRef: 'Ch 9 • p. 146'
      },
      {
        id: 'sd-fc-4',
        question: 'Is blaming the mother for not having a boy scientifically correct?',
        answer: 'NO. The mother always gives an X chromosome. Only the father’s sperm (50% X, 50% Y) decides whether the zygote is XX (girl) or XY (boy).',
        pageRef: 'Ch 9 • p. 146'
      },
      {
        id: 'sd-fc-5',
        question: 'How many pairs of chromosomes do human beings have in total?',
        answer: '23 pairs (46 chromosomes total): 22 pairs of non-sex chromosomes + 1 pair of sex chromosomes.',
        pageRef: 'Ch 9 • p. 146'
      }
    ],
    mcqs: [
      {
        id: 'sd-mcq-1',
        question: 'A zygote which has an X-chromosome inherited from the father will develop into a:',
        options: ['Boy', 'Girl', 'Either boy or girl', 'Twin'],
        correctIndex: 1,
        explanation: 'Mother always gives X; X from father makes XX → Girl.'
      },
      {
        id: 'sd-mcq-2',
        question: 'The sex chromosome pair in a human male is:',
        options: ['XX', 'YY', 'XY', 'XO'],
        correctIndex: 2,
        explanation: 'Human males have a mismatched XY pair where the Y chromosome is shorter.'
      },
      {
        id: 'sd-mcq-3',
        question: 'In which organism does egg temperature decide the sex of offspring?',
        options: ['Humans', 'Some reptiles', 'Mango plants', 'Cats'],
        correctIndex: 1,
        explanation: 'SEBA p. 146 notes that in a few reptiles, the temperature of fertilised eggs decides sex.'
      },
      {
        id: 'sd-mcq-4',
        question: 'What is the probability of a couple having a girl in their 4th pregnancy (after 3 girls)?',
        options: ['100%', '75%', '50%', '25%'],
        correctIndex: 2,
        explanation: 'Every pregnancy is an independent 50/50 genetic cross (X-sperm vs Y-sperm).'
      }
    ],
    searchKeywords: ['sex determination', 'xx', 'xy', 'chromosome', '23 pairs', '46', 'mother', 'father', 'sperm', 'egg', 'zygote', 'reptile', 'temperature', 'snail', '50%', 'p. 146', 'p. 147']
  }
];
