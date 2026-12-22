import type { LabId, StationDiagramAtlas } from '../types/biology';

export const DIAGRAM_ATLAS: Record<LabId, StationDiagramAtlas> = {
  /* ==================== 01. BRAIN, NERVES & REFLEX ARC ==================== */
  brain: {
    labId: 'brain',
    primaryView: {
      id: 'brain-overview',
      label: 'Human Brain',
      src3d: '/diagrams/st01-brain-3d.webp',
      srcBook: '/diagrams/st01-brain-book.webp',
      sourceCredit3d: 'Blausen Medical Gallery (CC BY 3.0)',
      sourceCreditBook: 'NCERT/SEBA Class 10 Science, Fig 6.3',
      width: 1000,
      height: 894
    },
    bookRecallLabels: [
      'Fore-brain (Cerebrum)',
      'Mid-brain',
      'Cranium (skull)',
      'Pituitary gland',
      'Pons',
      'Medulla',
      'Cerebellum',
      'Spinal cord'
    ],
    parts: [
      {
        id: 'forebrain',
        label: 'Fore-brain (Cerebrum)',
        shortLabel: 'Fore-brain',
        pinX: 49,
        pinY: 28,
        zoomX: 49,
        zoomY: 28,
        scale: 1.55,
        badgeNum: 1,
        accentColor: '#38BDF8',
        summary: 'Main thinking headquarters of the body — interprets senses, memory, and hunger.',
        subComponents: [
          {
            id: 'thinking-areas',
            label: 'Thinking & Association Areas',
            definition: 'The main folded upper part of the brain that stores memories and solves problems.',
            howItWorks: 'Combines incoming sensory clues with stored experience to decide how your body should act.',
            realLifeExample: 'Recalling an answer during the SEBA board exam or deciding whether to cross a busy road.',
            whatIfFails: 'You could see or hear something without understanding what it means or deciding a response.',
            pageRef: 'SEBA Ch 7 • p. 118'
          },
          {
            id: 'sensory-areas',
            label: 'Sensory Areas (Sight, Hearing, Smell)',
            definition: 'Special zones of the fore-brain wired to eyes, ears, nose, and tongue receptors.',
            howItWorks: 'Gustatory receptors (taste) and olfactory receptors (smell) send electrical impulses here so you recognise flavours and sounds.',
            realLifeExample: 'With a blocked nose, sugar still tastes sweet yet food feels flat because smell signals stop reaching the fore-brain.',
            whatIfFails: 'SEBA Q: What happens if receptors do not work? → Environmental changes cannot be detected properly.',
            pageRef: 'SEBA Ch 7 • pp. 115, 118'
          },
          {
            id: 'hunger-centre',
            label: 'Hunger Centre',
            definition: 'A separate part inside the fore-brain that creates the sensation of being full.',
            howItWorks: 'After eating, signals reach this centre so you stop feeling hungry and put down your plate.',
            realLifeExample: 'Knowing you have eaten enough rice even when more is served.',
            whatIfFails: 'You would not accurately sense when your stomach is full.',
            pageRef: 'SEBA Ch 7 • p. 118'
          },
          {
            id: 'skull-protection',
            label: 'Skull & Fluid-Filled Balloon',
            definition: 'The brain sits inside a bony box (cranium/skull) lined with a fluid-filled cushion.',
            howItWorks: 'The hard skull blocks outer hits while the shock-absorbing fluid softens sudden jolts.',
            realLifeExample: 'Just like packing a glass phone screen inside bubble wrap inside a sturdy box.',
            whatIfFails: 'Direct bumps would easily crush delicate nerve tissue.',
            pageRef: 'SEBA Ch 7 • p. 119'
          }
        ]
      },
      {
        id: 'midbrain',
        label: 'Mid-brain',
        shortLabel: 'Mid-brain',
        pinX: 46,
        pinY: 57,
        zoomX: 46,
        zoomY: 55,
        scale: 1.85,
        badgeNum: 2,
        accentColor: '#A855F7',
        summary: 'Short central bridge relaying signals and controlling selected involuntary actions.',
        subComponents: [
          {
            id: 'midbrain-involuntary',
            label: 'Involuntary Relay Actions',
            definition: 'Automatic actions that happen without your conscious thinking or permission.',
            howItWorks: 'Mid-brain links fore-brain to hind-brain and helps coordinate quick automatic changes like pupil size in bright light.',
            realLifeExample: 'Your eye pupils shrinking instantly when you step out into bright Assam sunlight.',
            whatIfFails: 'Signal relay between thinking brain and body becomes slow or disrupted.',
            pageRef: 'SEBA Ch 7 • p. 118'
          }
        ]
      },
      {
        id: 'cerebellum',
        label: 'Cerebellum (Hind-brain)',
        shortLabel: 'Cerebellum',
        pinX: 78,
        pinY: 75,
        zoomX: 70,
        zoomY: 74,
        scale: 1.85,
        badgeNum: 3,
        accentColor: '#22C55E',
        summary: 'Precision & balance controller tucked at the back of the hind-brain.',
        subComponents: [
          {
            id: 'posture-balance',
            label: 'Posture & Balance',
            definition: 'Keeps your body upright, steady, and coordinated during movement.',
            howItWorks: 'Fine-tunes muscle commands sent for voluntary actions so motion stays smooth instead of shaky.',
            realLifeExample: 'Riding a bicycle in a straight line, walking on a narrow beam, or picking up a pencil smoothly.',
            whatIfFails: 'SEBA Q: What fails without cerebellum? → You wobble, lose balance, and cannot do precise voluntary actions (heartbeat is NOT controlled here!).',
            pageRef: 'SEBA Ch 7 • p. 118'
          }
        ]
      },
      {
        id: 'medulla',
        label: 'Medulla & Pons (Hind-brain)',
        shortLabel: 'Medulla',
        pinX: 57,
        pinY: 82,
        zoomX: 55,
        zoomY: 78,
        scale: 1.9,
        badgeNum: 4,
        accentColor: '#F59E0B',
        summary: 'Auto-pilot core running vital involuntary body functions 24/7.',
        subComponents: [
          {
            id: 'medulla-controls',
            label: 'BP, Salivation & Vomiting',
            definition: 'The lower hind-brain stem controlling life-saving automatic actions.',
            howItWorks: 'Fires steady nerve signals without needing your thinking brain to stay awake.',
            realLifeExample: 'Your mouth watering when you smell tasty food, or your blood pressure staying steady during sleep.',
            whatIfFails: 'SEBA Trap: Medulla failure stops BP/salivation/vomiting control. Do NOT confuse involuntary actions with fast spinal reflex actions!',
            pageRef: 'SEBA Ch 7 • p. 118'
          }
        ]
      },
      {
        id: 'neuron-closeup',
        label: 'Neuron & Synapse (Close-Up)',
        shortLabel: 'Neuron ⚡',
        pinX: 43,
        pinY: 44,
        zoomX: 50,
        zoomY: 50,
        scale: 1,
        badgeNum: 5,
        accentColor: '#06B6D4',
        summary: 'Swaps to real multipolar neuron close-up showing Dendrite → Cell Body → Axon → Synapse.',
        swapToView: {
          id: 'neuron-detail',
          label: 'Neuron & Synapse',
          src3d: '/diagrams/st01-neuron-3d.webp',
          srcBook: '/diagrams/st01-neuron-book.webp',
          sourceCredit3d: 'Blausen Medical — Multipolar Neuron (CC BY 3.0)',
          sourceCreditBook: 'NCERT/SEBA Class 10 Science, Fig 6.1',
          width: 1000,
          height: 648
        },
        subComponents: [
          {
            id: 'dendrite',
            label: 'Dendrite (Input Antenna)',
            definition: 'Short branched tip of a nerve cell that acquires information from the environment or previous neuron.',
            howItWorks: 'A stimulus triggers a chemical reaction at the dendritic tip, creating an electrical impulse.',
            realLifeExample: 'Skin nerve tips detecting heat from a cup of tea.',
            whatIfFails: 'The signal cannot even start inside the nerve cell.',
            pageRef: 'SEBA Ch 7 • p. 115'
          },
          {
            id: 'cell-body-axon',
            label: 'Cell Body & Axon',
            definition: 'Cell body holds the nucleus; Axon is the long fibre carrying the electrical impulse.',
            howItWorks: 'Impulse travels strictly one way: Dendrite → Cell Body → Axon → Nerve Ending.',
            realLifeExample: 'Like an insulated copper wire rushing electricity down a long hallway.',
            whatIfFails: 'Signal fails to travel from your finger up to your spine.',
            pageRef: 'SEBA Ch 7 • p. 115'
          },
          {
            id: 'synapse',
            label: 'Synapse (Chemical Gap)',
            definition: 'The tiny gap between the axon end of one neuron and dendrite of the next neuron.',
            howItWorks: 'At the axon end, the electrical impulse releases CHEMICALS that cross the gap and start a fresh electrical impulse in the next neuron (or muscle!).',
            realLifeExample: 'Like a relay runner passing a baton across a tiny gap so the next runner can sprint.',
            whatIfFails: 'SEBA Trap: Electricity does NOT jump straight across the gap — it MUST convert into chemicals at the synapse.',
            pageRef: 'SEBA Ch 7 • p. 115'
          }
        ]
      },
      {
        id: 'reflex-closeup',
        label: 'Spinal Cord & Reflex Arc',
        shortLabel: 'Reflex Arc',
        pinX: 62,
        pinY: 90,
        zoomX: 50,
        zoomY: 50,
        scale: 1,
        badgeNum: 6,
        accentColor: '#EF4444',
        summary: 'Swaps to real Reflex Arc diagram — the instant spinal shortcut that saves your hand.',
        swapToView: {
          id: 'reflex-detail',
          label: 'Reflex Arc',
          src3d: '/diagrams/st01-reflex-3d.webp',
          srcBook: '/diagrams/st01-reflex-book.webp',
          sourceCredit3d: 'Wikimedia Commons — Reflex Arc (CC BY-SA)',
          sourceCreditBook: 'NCERT/SEBA Class 10 Science, Fig 6.2',
          width: 700,
          height: 460
        },
        subComponents: [
          {
            id: 'reflex-path',
            label: '5-Step Reflex Arc Route',
            definition: 'The fastest shortcut nerve loop bypassing the thinking brain for urgent danger.',
            howItWorks: 'Heat Receptor (skin) → Sensory Neuron → Spinal Cord (relay neuron) → Motor Neuron → Effector Muscle pulls hand back.',
            realLifeExample: 'Snatching your fingers off a hot tawa before you even realise you felt pain.',
            whatIfFails: 'SEBA Q: What breaks in spinal cord injury? → Both reflex actions and messages between brain and body are disrupted.',
            pageRef: 'SEBA Ch 7 • pp. 117–118'
          },
          {
            id: 'muscle-action',
            label: 'Effector Muscle Movement',
            definition: 'Muscles move body parts only after receiving a nerve impulse.',
            howItWorks: 'Muscle cells hold special proteins that change BOTH their shape and arrangement in response to electrical impulses, making the cell shorter.',
            realLifeExample: 'Your arm biceps shortening to yank your hand back from flame.',
            whatIfFails: 'Vertebral column (backbone) protects the spinal cord; damage leaves muscles un-commanded.',
            pageRef: 'SEBA Ch 7 • p. 119'
          }
        ]
      }
    ]
  },

  /* ==================== 02. ENDOCRINE HORMONES (FEMALE & MALE) ==================== */
  hormone: {
    labId: 'hormone',
    primaryView: {
      id: 'endocrine-female',
      label: 'Endocrine System (Female)',
      src3d: '/diagrams/st02-endocrine-female-3d.webp',
      srcBook: '/diagrams/st02-endocrine-female-book.webp',
      sourceCredit3d: 'Blausen Medical — Female Endocrine (CC BY 3.0)',
      sourceCreditBook: 'NCERT/SEBA Class 10 Science, Fig 6.7(b)',
      width: 414,
      height: 736
    },
    malePrimaryView: {
      id: 'endocrine-male',
      label: 'Endocrine System (Male)',
      src3d: '/diagrams/st02-endocrine-male-3d.webp',
      srcBook: '/diagrams/st02-endocrine-male-book.webp',
      sourceCredit3d: 'Blausen Medical — Male Endocrine (CC BY 3.0)',
      sourceCreditBook: 'NCERT/SEBA Class 10 Science, Fig 6.7(a)',
      width: 608,
      height: 1146
    },
    bookRecallLabels: [
      'Pituitary gland',
      'Thyroid gland',
      'Adrenal gland',
      'Pancreas',
      'Ovary (female) / Testis (male)',
      'Growth hormone',
      'Thyroxin (needs iodine)',
      'Insulin'
    ],
    parts: [
      {
        id: 'pituitary-f',
        label: 'Pituitary Gland',
        shortLabel: 'Pituitary',
        pinX: 49,
        pinY: 12,
        zoomX: 49,
        zoomY: 14,
        scale: 1.9,
        badgeNum: 1,
        accentColor: '#A855F7',
        summary: 'Tiny gland below the brain releasing Growth Hormone straight into blood.',
        subComponents: [
          {
            id: 'gh-f',
            label: 'Growth Hormone',
            definition: 'Chemical messenger controlling overall growth and development of the body.',
            howItWorks: 'Because electrical nerves cannot reach every cell and need reset time, ductless endocrine glands pour hormones into blood to act everywhere.',
            realLifeExample: 'Steady height increase from primary school through teenage years.',
            whatIfFails: 'Deficiency in childhood leads to dwarfism (very short stature).',
            pageRef: 'SEBA Ch 7 • pp. 122–124'
          }
        ]
      },
      {
        id: 'thyroid-f',
        label: 'Thyroid Gland',
        shortLabel: 'Thyroid',
        pinX: 49,
        pinY: 30,
        zoomX: 49,
        zoomY: 30,
        scale: 1.9,
        badgeNum: 2,
        accentColor: '#38BDF8',
        summary: 'Neck gland that makes Thyroxin using iodine from salt.',
        subComponents: [
          {
            id: 'thyroxin-f',
            label: 'Thyroxin & Iodine',
            definition: 'Hormone balancing carbohydrate, protein, and fat metabolism for proper growth.',
            howItWorks: 'Thyroid gland needs dietary iodine to manufacture thyroxin accurately.',
            realLifeExample: 'That is why Assam households are advised to cook with iodised salt.',
            whatIfFails: 'SEBA Q: What happens without iodine? → Goitre (a visibly swollen neck).',
            pageRef: 'SEBA Ch 7 • p. 124'
          }
        ]
      },
      {
        id: 'adrenal-f',
        label: 'Adrenal Glands',
        shortLabel: 'Adrenal',
        pinX: 49,
        pinY: 57,
        zoomX: 49,
        zoomY: 56,
        scale: 1.9,
        badgeNum: 3,
        accentColor: '#EF4444',
        summary: 'Emergency fight-or-flight glands sitting on top of the kidneys.',
        subComponents: [
          {
            id: 'adrenaline-f',
            label: 'Adrenaline Surge',
            definition: 'Stress/emergency hormone preparing the body to run or fight fast.',
            howItWorks: 'Heart beats faster (more O₂ to muscles), breathing speeds up, and small arteries divert blood AWAY from digestive system and skin TO skeletal muscles.',
            realLifeExample: 'Pounding heart and dry stomach right when a stray dog chases you.',
            whatIfFails: 'Without adrenaline, muscles would lack rapid extra oxygen in urgent danger.',
            pageRef: 'SEBA Ch 7 • p. 123'
          }
        ]
      },
      {
        id: 'pancreas-f',
        label: 'Pancreas',
        shortLabel: 'Pancreas',
        pinX: 46,
        pinY: 64,
        zoomX: 46,
        zoomY: 64,
        scale: 1.9,
        badgeNum: 4,
        accentColor: '#F59E0B',
        summary: 'Produces Insulin and uses a Feedback Mechanism to steady blood sugar.',
        subComponents: [
          {
            id: 'insulin-f',
            label: 'Insulin',
            definition: 'Hormone that lowers high blood sugar levels to keep them safe.',
            howItWorks: 'Released into blood whenever pancreas cells detect rising sugar after eating.',
            realLifeExample: 'Diabetes patients whose pancreas makes too little insulin may take insulin injections.',
            whatIfFails: 'High blood sugar rises dangerously — causing diabetes.',
            pageRef: 'SEBA Ch 7 • pp. 124–125'
          },
          {
            id: 'feedback-f',
            label: 'Feedback Mechanism',
            definition: 'Built-in switch regulating the exact timing and amount of hormone released.',
            howItWorks: 'Sugar rises → pancreas releases more insulin. Once sugar drops back to normal → insulin secretion reduces automatically.',
            realLifeExample: 'Just like an electric rice cooker turning off automatically once rice is cooked.',
            whatIfFails: 'SEBA Exam Key: Always name "feedback mechanism" for hormone regulation!',
            pageRef: 'SEBA Ch 7 • p. 125'
          }
        ]
      },
      {
        id: 'ovaries-f',
        label: 'Ovaries (Female)',
        shortLabel: 'Ovaries',
        pinX: 48,
        pinY: 82,
        zoomX: 48,
        zoomY: 80,
        scale: 1.9,
        badgeNum: 5,
        accentColor: '#EC4899',
        summary: 'Female puberty glands releasing Oestrogen hormone.',
        subComponents: [
          {
            id: 'oestrogen',
            label: 'Oestrogen',
            definition: 'Female sex hormone produced by ovaries starting around puberty.',
            howItWorks: 'Drives dramatic body changes at puberty such as breast development and starting monthly egg maturation.',
            realLifeExample: 'Marks the transition from childhood into adulthood in girls (ages ~10–12).',
            whatIfFails: 'Reproductive organs and female secondary changes fail to mature normally.',
            pageRef: 'SEBA Ch 7 • p. 124'
          }
        ]
      }
    ],
    maleParts: [
      {
        id: 'pituitary-m',
        label: 'Pituitary Gland',
        shortLabel: 'Pituitary',
        pinX: 50,
        pinY: 12,
        zoomX: 50,
        zoomY: 14,
        scale: 1.9,
        badgeNum: 1,
        accentColor: '#A855F7',
        summary: 'Tiny gland below the brain releasing Growth Hormone straight into blood.',
        subComponents: [
          {
            id: 'gh-m',
            label: 'Growth Hormone',
            definition: 'Chemical messenger controlling overall growth and development of the body.',
            howItWorks: 'Endocrine glands lack ducts — they release hormones directly into blood to reach all body cells.',
            realLifeExample: 'Gradual height gain through adolescence.',
            whatIfFails: 'Deficiency in childhood causes dwarfism.',
            pageRef: 'SEBA Ch 7 • pp. 122–124'
          }
        ]
      },
      {
        id: 'thyroid-m',
        label: 'Thyroid Gland',
        shortLabel: 'Thyroid',
        pinX: 50,
        pinY: 29,
        zoomX: 50,
        zoomY: 29,
        scale: 1.9,
        badgeNum: 2,
        accentColor: '#38BDF8',
        summary: 'Neck gland making Thyroxin with dietary iodine.',
        subComponents: [
          {
            id: 'thyroxin-m',
            label: 'Thyroxin & Iodine',
            definition: 'Regulates carbohydrate, protein, and fat metabolism for balanced growth.',
            howItWorks: 'Uses iodine from food to synthesize thyroxin.',
            realLifeExample: 'Using iodised salt prevents iodine deficiency.',
            whatIfFails: 'Lack of iodine causes goitre (swollen neck).',
            pageRef: 'SEBA Ch 7 • p. 124'
          }
        ]
      },
      {
        id: 'adrenal-m',
        label: 'Adrenal Glands',
        shortLabel: 'Adrenal',
        pinX: 47,
        pinY: 50,
        zoomX: 48,
        zoomY: 50,
        scale: 1.9,
        badgeNum: 3,
        accentColor: '#EF4444',
        summary: 'Emergency fight-or-flight glands sitting above the kidneys.',
        subComponents: [
          {
            id: 'adrenaline-m',
            label: 'Adrenaline Surge',
            definition: 'Emergency hormone raising heartbeat & breathing while diverting blood to skeletal muscles.',
            howItWorks: 'Contracts small arteries around the digestive system & skin so leg muscles get extra oxygen.',
            realLifeExample: 'Instant rush when sprinting away from danger.',
            whatIfFails: 'Body reacts slowly under sudden physical stress.',
            pageRef: 'SEBA Ch 7 • p. 123'
          }
        ]
      },
      {
        id: 'pancreas-m',
        label: 'Pancreas',
        shortLabel: 'Pancreas',
        pinX: 50,
        pinY: 59,
        zoomX: 50,
        zoomY: 59,
        scale: 1.9,
        badgeNum: 4,
        accentColor: '#F59E0B',
        summary: 'Releases Insulin controlled by a Feedback Mechanism.',
        subComponents: [
          {
            id: 'insulin-m',
            label: 'Insulin & Feedback Mechanism',
            definition: 'Lowers high blood sugar; feedback switches release up or down automatically.',
            howItWorks: 'High blood sugar turns insulin ON; once sugar falls, pancreas lowers insulin output.',
            realLifeExample: 'Diabetes treatment sometimes uses insulin injections.',
            whatIfFails: 'Deficiency causes harmful high blood sugar (diabetes).',
            pageRef: 'SEBA Ch 7 • pp. 124–125'
          }
        ]
      },
      {
        id: 'testes-m',
        label: 'Testes (Male)',
        shortLabel: 'Testes',
        pinX: 51,
        pinY: 84,
        zoomX: 51,
        zoomY: 82,
        scale: 1.9,
        badgeNum: 5,
        accentColor: '#06B6D4',
        summary: 'Male puberty glands producing Testosterone.',
        subComponents: [
          {
            id: 'testosterone',
            label: 'Testosterone',
            definition: 'Male sex hormone secreted by the testes starting at puberty.',
            howItWorks: 'Regulates sperm formation and triggers male puberty changes (deeper voice, facial hair).',
            realLifeExample: 'Changes appearing in teenage boys around ages 10–12.',
            whatIfFails: 'Male reproductive maturity and sperm formation fail to progress normally.',
            pageRef: 'SEBA Ch 7 • p. 124 & Ch 8 • p. 137'
          }
        ]
      }
    ]
  },

  /* ==================== 03. DIGESTION ASSEMBLY LINE ==================== */
  digestion: {
    labId: 'digestion',
    primaryView: {
      id: 'digestion-overview',
      label: 'Alimentary Canal',
      src3d: '/diagrams/st03-digestion-3d.webp',
      srcBook: '/diagrams/st03-digestion-book.webp',
      sourceCredit3d: 'Blausen Medical — Digestive System (CC BY 3.0)',
      sourceCreditBook: 'NCERT/SEBA Class 10 Science, Fig 5.6',
      width: 1100,
      height: 1073
    },
    bookRecallLabels: [
      'Mouth (Buccal cavity)',
      'Oesophagus',
      'Stomach',
      'Liver & Gall bladder',
      'Pancreas',
      'Small intestine',
      'Large intestine',
      'Anus'
    ],
    parts: [
      {
        id: 'mouth',
        label: 'Mouth & Salivary Glands',
        shortLabel: 'Mouth',
        pinX: 54,
        pinY: 16,
        zoomX: 53,
        zoomY: 17,
        scale: 2.0,
        badgeNum: 1,
        accentColor: '#38BDF8',
        summary: 'Entry point where teeth crush food and saliva starts breaking down starch.',
        subComponents: [
          {
            id: 'salivary-amylase',
            label: 'Salivary Amylase',
            definition: 'An enzyme in saliva that breaks complex starch into simple sugar.',
            howItWorks: 'Teeth crush food into tiny bits while the tongue mixes saliva evenly across it.',
            realLifeExample: 'Chewing plain rice for 30 seconds turns it mildly sweet (SEBA Activity 6.3 iodine test!).',
            whatIfFails: 'Starch digestion would not begin until food reaches the small intestine.',
            pageRef: 'SEBA Ch 6 • p. 99'
          },
          {
            id: 'dental-caries',
            label: 'Dental Caries (Tooth Decay)',
            definition: 'Gradual softening of hard enamel & dentine caused by bacterial acids.',
            howItWorks: 'Plaque traps bacteria on teeth; bacteria break sugar into acids that eat away enamel.',
            realLifeExample: 'Brushing removes sticky plaque before cavities form.',
            whatIfFails: 'Deep decay reaches tooth pulp nerves causing severe pain and infection.',
            pageRef: 'SEBA Ch 6 • p. 101'
          }
        ]
      },
      {
        id: 'oesophagus',
        label: 'Oesophagus (Food Pipe)',
        shortLabel: 'Food Pipe',
        pinX: 50,
        pinY: 30,
        zoomX: 50,
        zoomY: 29,
        scale: 1.9,
        badgeNum: 2,
        accentColor: '#A855F7',
        summary: 'Muscular highway pushing chewed food smoothly downward to the stomach.',
        subComponents: [
          {
            id: 'peristalsis',
            label: 'Peristaltic Movement',
            definition: 'Rhythmic wave-like contraction and relaxation of food-pipe muscles.',
            howItWorks: 'Happens along the entire digestive tract so food is pushed forward in a regulated way.',
            realLifeExample: 'Like squeezing toothpaste gently down a tube — works even lying flat!',
            whatIfFails: 'Food would stall and fail to reach the stomach cleanly.',
            pageRef: 'SEBA Ch 6 • p. 99'
          }
        ]
      },
      {
        id: 'stomach',
        label: 'Stomach',
        shortLabel: 'Stomach',
        pinX: 53,
        pinY: 43,
        zoomX: 52,
        zoomY: 43,
        scale: 2.0,
        badgeNum: 3,
        accentColor: '#F59E0B',
        summary: 'J-shaped muscular bag releasing HCl, Pepsin, and protective Mucus.',
        subComponents: [
          {
            id: 'hcl',
            label: 'Hydrochloric Acid (HCl)',
            definition: 'Strong acid released by gastric glands inside the stomach wall.',
            howItWorks: 'Creates an acidic medium that activates the enzyme pepsin (and kills germs entered with food).',
            realLifeExample: 'Like unlocking a tool — pepsin only works inside an acid bath.',
            whatIfFails: 'Without HCl, pepsin stays inactive and proteins cannot start digesting.',
            pageRef: 'SEBA Ch 6 • p. 99'
          },
          {
            id: 'pepsin',
            label: 'Pepsin',
            definition: 'Protein-digesting enzyme secreted by stomach gastric glands.',
            howItWorks: 'Breaks large proteins (from dal, fish, eggs) into smaller pieces in acidic medium.',
            realLifeExample: 'Starts digesting your boiled egg or dal at lunch.',
            whatIfFails: 'Protein breakdown slows sharply until pancreatic trypsin acts later.',
            pageRef: 'SEBA Ch 6 • p. 99'
          },
          {
            id: 'mucus',
            label: 'Protective Mucus Lining',
            definition: 'Slippery shield coating the inner surface of the stomach.',
            howItWorks: 'Blocks corrosive HCl from touching living stomach wall cells under normal conditions.',
            realLifeExample: 'Like wearing rubber gloves while cleaning with acid.',
            whatIfFails: 'SEBA Q: Without mucus, stomach acid burns the inner wall causing acidity and ulcers!',
            pageRef: 'SEBA Ch 6 • p. 99'
          }
        ]
      },
      {
        id: 'liver-pancreas',
        label: 'Liver & Pancreas',
        shortLabel: 'Liver/Panc.',
        pinX: 44,
        pinY: 40,
        zoomX: 48,
        zoomY: 44,
        scale: 2.0,
        badgeNum: 4,
        accentColor: '#10B981',
        summary: 'Two helper glands pouring Bile, Trypsin & Lipase into the small intestine.',
        subComponents: [
          {
            id: 'bile-juice',
            label: 'Bile Juice (NO Enzymes!)',
            definition: 'Greenish-yellow fluid made by the liver (stored in gall bladder).',
            howItWorks: '1) Makes acidic stomach food alkaline for pancreatic enzymes. 2) Emulsifies big fat globules into tiny droplets.',
            realLifeExample: 'Acts just like kitchen dish soap splitting big oily grease into tiny droplets.',
            whatIfFails: 'SEBA Trap: Bile has NO enzymes! Without it, large fat blobs resist lipase digestion.',
            pageRef: 'SEBA Ch 6 • p. 100'
          },
          {
            id: 'pancreatic-enzymes',
            label: 'Trypsin & Lipase (Pancreas)',
            definition: 'Pancreatic juice enzymes acting inside the small intestine.',
            howItWorks: 'Trypsin digests proteins; Lipase breaks down emulsified fats into smaller molecules.',
            realLifeExample: 'Works alongside liver bile right after food exits the stomach sphincter.',
            whatIfFails: 'Proteins and fats pass unabsorbed into waste.',
            pageRef: 'SEBA Ch 6 • p. 100'
          }
        ]
      },
      {
        id: 'small-intestine',
        label: 'Small Intestine & Villi',
        shortLabel: 'Small Int.',
        pinX: 49,
        pinY: 56,
        zoomX: 50,
        zoomY: 55,
        scale: 1.9,
        badgeNum: 5,
        accentColor: '#EC4899',
        summary: 'The true site of COMPLETE digestion AND absorption into blood.',
        subComponents: [
          {
            id: 'complete-digestion',
            label: 'Final Digestion Products',
            definition: 'Intestinal juice finishes converting all three nutrient types into absorbable units.',
            howItWorks: 'Carbohydrates → Glucose, Proteins → Amino acids, Fats → Fatty acids + Glycerol.',
            realLifeExample: 'Herbivores (cows) have a LONGER small intestine to digest grass cellulose; carnivores (tigers) have a shorter one.',
            whatIfFails: 'SEBA Trap: Complete digestion happens in SMALL intestine, NOT in the stomach!',
            pageRef: 'SEBA Ch 6 • p. 100'
          },
          {
            id: 'villi',
            label: 'Villi (Absorption Fingers)',
            definition: 'Millions of tiny finger-like projections lining the inside of the small intestine.',
            howItWorks: 'Massively increase surface area and contain rich blood vessels to soak digested food into the bloodstream.',
            realLifeExample: 'Like the soft loops on a towel soaking up water far faster than a flat sheet.',
            whatIfFails: 'Digested food would exit the body instead of fueling cells.',
            pageRef: 'SEBA Ch 6 • p. 100'
          }
        ]
      },
      {
        id: 'large-intestine',
        label: 'Large Intestine & Anus',
        shortLabel: 'Large Int.',
        pinX: 57,
        pinY: 58,
        zoomX: 52,
        zoomY: 63,
        scale: 1.85,
        badgeNum: 6,
        accentColor: '#F97316',
        summary: 'Recovers extra water from waste before exit via the anal sphincter.',
        subComponents: [
          {
            id: 'water-removal',
            label: 'Water Absorption & Exit',
            definition: 'Unabsorbed food passes into the large intestine where its walls soak up remaining water.',
            howItWorks: 'Remaining solid waste leaves the body through the anus, regulated by the anal sphincter muscle.',
            realLifeExample: 'Prevents dangerous water loss during everyday digestion.',
            whatIfFails: 'If water is not absorbed properly, stool becomes watery (dehydration).',
            pageRef: 'SEBA Ch 6 • p. 101'
          }
        ]
      }
    ]
  },

  /* ==================== 04. LUNGS & CELLULAR RESPIRATION ==================== */
  respiration: {
    labId: 'respiration',
    primaryView: {
      id: 'lungs-overview',
      label: 'Respiratory System',
      src3d: '/diagrams/st04-lungs-3d.webp',
      srcBook: '/diagrams/st04-lungs-book.webp',
      sourceCredit3d: 'Blausen Medical — Respiratory System (CC BY 3.0)',
      sourceCreditBook: 'NCERT/SEBA Class 10 Science, Fig 5.9',
      width: 1100,
      height: 938
    },
    bookRecallLabels: [
      'Nasal passage',
      'Pharynx & Larynx',
      'Trachea (with cartilage rings)',
      'Bronchi & Bronchioles',
      'Alveolar sac (Alveoli)',
      'Lung',
      'Ribs',
      'Diaphragm'
    ],
    parts: [
      {
        id: 'nose-larynx',
        label: 'Nasal Passage & Throat',
        shortLabel: 'Nose/Throat',
        pinX: 61,
        pinY: 23,
        zoomX: 58,
        zoomY: 25,
        scale: 1.9,
        badgeNum: 1,
        accentColor: '#38BDF8',
        summary: 'Air enters through nostrils lined with dust-filtering hairs and mucus.',
        subComponents: [
          {
            id: 'nostril-filter',
            label: 'Fine Hair & Mucus Filter',
            definition: 'Natural dust traps inside the nasal passage.',
            howItWorks: 'Air passing in gets filtered, warmed, and moistened before moving down to the throat.',
            realLifeExample: 'Breathing through your nose on a dusty road keeps grit out of your lungs.',
            whatIfFails: 'Dust and germs reach delicate lung sacs directly.',
            pageRef: 'SEBA Ch 6 • p. 103'
          }
        ]
      },
      {
        id: 'trachea',
        label: 'Trachea & Cartilage Rings',
        shortLabel: 'Windpipe',
        pinX: 51,
        pinY: 41,
        zoomX: 52,
        zoomY: 40,
        scale: 1.9,
        badgeNum: 2,
        accentColor: '#06B6D4',
        summary: 'Windpipe reinforced with rings of cartilage so it never collapses.',
        subComponents: [
          {
            id: 'cartilage-rings',
            label: 'Rings of Cartilage',
            definition: 'Firm C-shaped rings wrapped around the throat air-passage.',
            howItWorks: 'Keep the windpipe propped open even when air pressure drops during breathing out.',
            realLifeExample: 'Like the ribbed coils inside a vacuum hose preventing it from pinching flat.',
            whatIfFails: 'SEBA Q: Without cartilage rings, the air-passage would collapse!',
            pageRef: 'SEBA Ch 6 • p. 103'
          }
        ]
      },
      {
        id: 'bronchi-lungs',
        label: 'Bronchi & Residual Volume',
        shortLabel: 'Lungs',
        pinX: 47,
        pinY: 50,
        zoomX: 50,
        zoomY: 54,
        scale: 1.75,
        badgeNum: 3,
        accentColor: '#EC4899',
        summary: 'Branching air tubes inside both lungs always keeping a residual air cushion.',
        subComponents: [
          {
            id: 'residual-volume',
            label: 'Residual Volume of Air',
            definition: 'Air that ALWAYS stays inside the lungs even after exhaling hard.',
            howItWorks: 'Guarantees enough time for oxygen to keep entering blood and CO₂ to exit smoothly.',
            realLifeExample: 'Like never draining a water tank completely dry while pipes are still pulling water.',
            whatIfFails: 'Gas exchange would pause abruptly between breaths.',
            pageRef: 'SEBA Ch 6 • p. 104'
          }
        ]
      },
      {
        id: 'alveoli-closeup',
        label: 'Alveoli & Gas Exchange (Close-Up)',
        shortLabel: 'Alveoli 🔬',
        pinX: 60,
        pinY: 56,
        zoomX: 50,
        zoomY: 50,
        scale: 1,
        badgeNum: 4,
        accentColor: '#EF4444',
        summary: 'Swaps to OpenStax Alveoli close-up showing balloon air sacs & capillary bed.',
        swapToView: {
          id: 'alveoli-detail',
          label: 'Alveoli & Capillaries',
          src3d: '/diagrams/st04-alveoli-3d.webp',
          srcBook: '/diagrams/st04-alveoli-book.webp',
          sourceCredit3d: 'OpenStax Anatomy & Physiology (CC BY 3.0)',
          sourceCreditBook: 'Wikimedia Commons — Alveolus Diagram (PD)',
          width: 881,
          height: 1131
        },
        subComponents: [
          {
            id: 'alveoli-surface',
            label: 'Alveoli (~80 m² Exchange Surface)',
            definition: 'Tiny balloon-like air sacs wrapped in dense blood capillaries.',
            howItWorks: 'Oxygen diffuses into blood capillaries while CO₂ leaves blood into alveolar air.',
            realLifeExample: 'Spread flat, your alveoli cover ~80 m² — almost the size of a badminton court!',
            whatIfFails: 'Smoking damages delicate cilia/sacs, cutting oxygen supply and trapping dirt.',
            pageRef: 'SEBA Ch 6 • pp. 103–104'
          },
          {
            id: 'haemoglobin',
            label: 'Haemoglobin & CO₂ Transport',
            definition: 'Oxygen-carrying pigment inside red blood cells (RBCs).',
            howItWorks: 'Grabs O₂ in lungs and drops it at hungry body tissues. CO₂ is more soluble, so travels mostly dissolved in blood.',
            realLifeExample: 'Without haemoglobin, diffusion alone would take ~3 YEARS for O₂ to reach your toes!',
            whatIfFails: 'SEBA Q: Why is diffusion insufficient in humans? → Body volume is large and diffusion is far too slow.',
            pageRef: 'SEBA Ch 6 • p. 104'
          },
          {
            id: 'glucose-pathways',
            label: '3 Pyruvate Pathways (Cell Respiration)',
            definition: 'How cells unlock ATP energy from Glucose (6C) → Pyruvate (3C) in cytoplasm.',
            howItWorks: '1) Yeast (no O₂): Ethanol (2C) + CO₂ + little energy. 2) Muscle (lack of O₂): Lactic acid (3C) → cramps! 3) Mitochondria (with O₂): CO₂ (1C) + H₂O + high ATP energy.',
            realLifeExample: 'Running a sudden sprint causes calf cramps from lactic acid pile-up.',
            whatIfFails: 'SEBA Trap: First split (Glucose→Pyruvate) is in CYTOPLASM; aerobic finish is in MITOCHONDRIA.',
            pageRef: 'SEBA Ch 6 • p. 102'
          }
        ]
      },
      {
        id: 'diaphragm',
        label: 'Diaphragm & Ribcage',
        shortLabel: 'Diaphragm',
        pinX: 51,
        pinY: 74,
        zoomX: 51,
        zoomY: 72,
        scale: 1.75,
        badgeNum: 5,
        accentColor: '#F59E0B',
        summary: 'Dome-shaped breathing muscle below the lungs.',
        subComponents: [
          {
            id: 'inhale-mechanics',
            label: 'Inhale vs Exhale Mechanics',
            definition: 'Moving the diaphragm and ribs changes chest cavity volume to pull or push air.',
            howItWorks: 'Inhale: ribs lift UP and diaphragm flattens DOWN → chest cavity expands → air rushes in.',
            realLifeExample: 'Feel your chest widen and belly push gently outward on a deep breath.',
            whatIfFails: 'Air cannot be pulled down into the alveoli efficiently.',
            pageRef: 'SEBA Ch 6 • p. 104'
          }
        ]
      }
    ]
  },

  /* ==================== 05. HEART, BLOOD & DOUBLE CIRCULATION ==================== */
  heart: {
    labId: 'heart',
    primaryView: {
      id: 'heart-overview',
      label: 'Human Heart',
      src3d: '/diagrams/st05-heart-3d.webp',
      srcBook: '/diagrams/st05-heart-book.webp',
      sourceCredit3d: 'Blausen Medical — Heart Sectional Anatomy (CC BY 3.0)',
      sourceCreditBook: 'NCERT/SEBA Class 10 Science, Fig 5.10',
      width: 1100,
      height: 1100
    },
    bookRecallLabels: [
      'Aorta',
      'Vena cava (upper & lower)',
      'Pulmonary arteries',
      'Pulmonary veins',
      'Right atrium & Right ventricle',
      'Left atrium & Left ventricle',
      'Septum (dividing wall)',
      'Valves'
    ],
    parts: [
      {
        id: 'aorta-vessels',
        label: 'Aorta & Vena Cava',
        shortLabel: 'Aorta/Vena',
        pinX: 51,
        pinY: 19,
        zoomX: 48,
        zoomY: 22,
        scale: 1.75,
        badgeNum: 1,
        accentColor: '#EF4444',
        summary: 'Main highway leaving left ventricle (Aorta) and returning to right atrium (Vena cava).',
        subComponents: [
          {
            id: 'artery-vein-cap',
            label: 'Arteries vs Veins vs Capillaries',
            definition: 'Three blood-vessel types carrying blood throughout the body.',
            howItWorks: 'Arteries: thick elastic walls, high pressure, NO valves (away from heart). Veins: thin walls, HAVE valves (toward heart). Capillaries: 1-cell thick for exchange.',
            realLifeExample: 'Feel your wrist pulse — that is high-pressure blood rushing through an artery.',
            whatIfFails: 'Blood pressure (normal: 120/80 mm Hg, measured by sphygmomanometer) surges in hypertension.',
            pageRef: 'SEBA Ch 6 • p. 107'
          },
          {
            id: 'platelets-lymph',
            label: 'Platelets & Lymph',
            definition: 'Platelets seal leaks; Lymph is colourless fluid draining spaces between cells.',
            howItWorks: 'Platelets clot blood at cuts so pressure stays high. Lymph carries digested fat from the intestine and returns excess fluid to blood.',
            realLifeExample: 'A brown scab on a scraped knee is platelets protecting your blood pressure.',
            whatIfFails: 'SEBA Q: Without platelets, bleeding never stops and pumping pressure collapses!',
            pageRef: 'SEBA Ch 6 • pp. 107–108'
          }
        ]
      },
      {
        id: 'pulmonary-vessels',
        label: 'Pulmonary Artery & Veins',
        shortLabel: 'Pulmonary',
        pinX: 62,
        pinY: 25,
        zoomX: 64,
        zoomY: 32,
        scale: 1.75,
        badgeNum: 2,
        accentColor: '#38BDF8',
        summary: 'Special vessels connecting heart directly to lungs — the #1 SEBA exam trap!',
        subComponents: [
          {
            id: 'pulm-trap',
            label: 'Pulmonary Artery vs Vein (TRAP!)',
            definition: 'The ONLY artery carrying CO₂-rich blood, and the ONLY vein carrying O₂-rich blood.',
            howItWorks: 'Pulmonary ARTERY carries deoxygenated blood from Right Ventricle → Lungs. Pulmonary VEIN brings oxygenated blood from Lungs → Left Atrium.',
            realLifeExample: 'Always remember: "Artery = Away from heart", NOT "always oxygen-rich"!',
            whatIfFails: 'Writing pulmonary artery carries O₂-rich blood costs easy board marks.',
            pageRef: 'SEBA Ch 6 • p. 106'
          }
        ]
      },
      {
        id: 'right-chambers',
        label: 'Right Atrium & Right Ventricle',
        shortLabel: 'Right Side',
        pinX: 34,
        pinY: 41,
        zoomX: 38,
        zoomY: 50,
        scale: 1.65,
        badgeNum: 3,
        accentColor: '#3B82F6',
        summary: 'Handles CO₂-rich (deoxygenated) blood arriving from the body.',
        subComponents: [
          {
            id: 'right-path',
            label: 'CO₂-Rich Side & Valves',
            definition: 'Right atrium collects used blood from body and passes it down to right ventricle.',
            howItWorks: 'Right ventricle contracts to push blood to the lungs for oxygen refill. Heart valves shut behind blood so it cannot flow backward.',
            realLifeExample: 'One-way flaps work just like a bicycle tyre valve letting air go forward only.',
            whatIfFails: 'Broken valves allow backward leakage every heartbeat, cutting oxygen efficiency.',
            pageRef: 'SEBA Ch 6 • p. 106'
          }
        ]
      },
      {
        id: 'left-chambers',
        label: 'Left Atrium & Thick Left Ventricle',
        shortLabel: 'Left Side',
        pinX: 62,
        pinY: 63,
        zoomX: 60,
        zoomY: 52,
        scale: 1.65,
        badgeNum: 4,
        accentColor: '#DC2626',
        summary: 'Receives fresh O₂-rich blood and pumps it out to the ENTIRE body.',
        subComponents: [
          {
            id: 'thick-ventricle',
            label: 'Why Ventricles Are Thicker',
            definition: 'Ventricles have much thicker muscular walls than atria.',
            howItWorks: 'Atria only drop blood into the room right below; ventricles must pump blood under high pressure all the way to organs and lungs.',
            realLifeExample: 'Left ventricle is the strongest pump in the body — sending blood down to your toes.',
            whatIfFails: 'Weak pumping fails to push oxygen-rich blood to distant body cells.',
            pageRef: 'SEBA Ch 6 • p. 106'
          }
        ]
      },
      {
        id: 'septum-double',
        label: 'Septum & Double Circulation',
        shortLabel: 'Double Loop 🔄',
        pinX: 53,
        pinY: 69,
        zoomX: 50,
        zoomY: 50,
        scale: 1,
        badgeNum: 5,
        accentColor: '#A855F7',
        summary: 'Swaps to NCERT Fig 5.11 showing the complete zero-mixing Figure-8 Double Circulation!',
        swapToView: {
          id: 'double-circ',
          label: 'Double Circulation (Fig 5.11)',
          src3d: '/diagrams/st05-double-book.webp',
          srcBook: '/diagrams/st05-double-book.webp',
          sourceCredit3d: 'NCERT/SEBA Class 10 Science, Fig 5.11',
          sourceCreditBook: 'NCERT/SEBA Class 10 Science, Fig 5.11',
          width: 652,
          height: 826
        },
        subComponents: [
          {
            id: 'septum-wall',
            label: 'Dividing Septum Wall',
            definition: 'Solid muscular wall separating left (O₂-rich) and right (CO₂-rich) sides.',
            howItWorks: 'Prevents oxygen-rich and oxygen-poor blood from mixing so warm-blooded birds and mammals get maximum energy to keep body temperature constant.',
            realLifeExample: 'Contrast: Fishes have a 2-chambered heart (single loop) because they do not maintain warm body heat.',
            whatIfFails: 'A hole in the septum mixes red & blue blood, dropping energy supply sharply.',
            pageRef: 'SEBA Ch 6 • p. 106'
          },
          {
            id: 'double-circ-def',
            label: 'Double Circulation Loop',
            definition: 'Blood passes through the heart TWICE during each complete cycle around the body.',
            howItWorks: 'Loop 1: Heart → Lungs → Heart (oxygen refill). Loop 2: Heart → Body organs → Heart (delivery).',
            realLifeExample: 'Like a delivery scooter returning to the depot between pickup and drop-off.',
            whatIfFails: 'SEBA 3-mark favourite: Draw or trace both loops in exact arrow order!',
            pageRef: 'SEBA Ch 6 • p. 106'
          }
        ]
      }
    ]
  },

  /* ==================== 06. KIDNEYS & NEPHRON FILTER ==================== */
  kidney: {
    labId: 'kidney',
    primaryView: {
      id: 'kidney-overview',
      label: 'Human Kidney Anatomy',
      src3d: '/diagrams/st06-kidney-3d.webp',
      srcBook: '/diagrams/st06-kidney-book.webp',
      sourceCredit3d: 'Blausen Medical — Kidney Anatomy (CC BY 3.0)',
      sourceCreditBook: 'NCERT/SEBA Class 10 Science, Fig 5.13',
      width: 1100,
      height: 806
    },
    bookRecallLabels: [
      'Left & Right Kidney',
      'Renal artery',
      'Renal vein',
      'Aorta & Vena cava',
      'Ureter',
      'Urinary bladder',
      'Urethra',
      'Nephron (Bowman’s capsule & tubule)'
    ],
    parts: [
      {
        id: 'renal-vessels',
        label: 'Renal Artery & Renal Vein',
        shortLabel: 'Renal Vessels',
        pinX: 56,
        pinY: 36,
        zoomX: 56,
        zoomY: 37,
        scale: 1.8,
        badgeNum: 1,
        accentColor: '#EF4444',
        summary: 'Brings waste-loaded blood INTO the kidney and returns cleaned blood OUT.',
        subComponents: [
          {
            id: 'kidney-location',
            label: 'Pair of Bean-Shaped Kidneys',
            definition: 'Main excretory organs located in the abdomen, one on either side of the backbone.',
            howItWorks: 'Renal artery delivers blood carrying nitrogenous waste (urea, uric acid) to be filtered.',
            realLifeExample: 'Works quietly non-stop like a water purifier inside your lower back.',
            whatIfFails: 'Toxic nitrogenous waste builds up in blood, endangering life.',
            pageRef: 'SEBA Ch 6 • p. 110'
          }
        ]
      },
      {
        id: 'kidney-cortex',
        label: 'Cortex & Filtration Region',
        shortLabel: 'Cortex',
        pinX: 67,
        pinY: 16,
        zoomX: 67,
        zoomY: 22,
        scale: 1.75,
        badgeNum: 2,
        accentColor: '#F59E0B',
        summary: 'Outer kidney zone packed with millions of tiny nephron filtration units.',
        subComponents: [
          {
            id: 'dialysis-compare',
            label: 'Artificial Kidney (Haemodialysis)',
            definition: 'Medical device cleaning blood when BOTH natural kidneys fail from injury or infection.',
            howItWorks: 'Blood flows through semi-permeable tubes bathed in dialysing fluid (same osmotic pressure as blood, NO nitrogenous waste). Urea diffuses out into the bath!',
            realLifeExample: 'Clean blood returns to the patient after urea is washed away.',
            whatIfFails: 'SEBA Trap: Unlike a real kidney, haemodialysis involves NO reabsorption!',
            pageRef: 'SEBA Ch 6 • p. 111'
          }
        ]
      },
      {
        id: 'nephron-closeup',
        label: 'Nephron Unit (Close-Up)',
        shortLabel: 'Nephron 🔬',
        pinX: 74,
        pinY: 44,
        zoomX: 50,
        zoomY: 50,
        scale: 1,
        badgeNum: 3,
        accentColor: '#38BDF8',
        summary: 'Swaps to real OpenStax Nephron close-up — Filtration & Selective Reabsorption!',
        swapToView: {
          id: 'nephron-detail',
          label: 'Nephron Filtration Unit',
          src3d: '/diagrams/st06-nephron-3d.webp',
          srcBook: '/diagrams/st06-nephron-book.webp',
          sourceCredit3d: 'OpenStax Anatomy & Physiology (CC BY 3.0)',
          sourceCreditBook: 'NCERT/SEBA Class 10 Science, Fig 5.14',
          width: 950,
          height: 1333
        },
        subComponents: [
          {
            id: 'bowman-filtration',
            label: 'Step 1: Glomerulus & Bowman’s Capsule',
            definition: 'Cluster of thin-walled blood capillaries inside a cup-shaped hollow tube.',
            howItWorks: 'Filters urea, glucose, amino acids, salts, and major water out of blood into the coiled tube.',
            realLifeExample: 'Just like pouring tea through a strainer — good liquid and waste drop through at first.',
            whatIfFails: 'Blood waste stays un-filtered inside the circulation.',
            pageRef: 'SEBA Ch 6 • p. 111'
          },
          {
            id: 'selective-reabsorption',
            label: 'Step 2: Selective Reabsorption',
            definition: 'Recovering useful molecules along the coiled tubular part of the nephron.',
            howItWorks: 'Pulls useful glucose, amino acids, salts, and the needed amount of water BACK into surrounding blood capillaries.',
            realLifeExample: 'On a hot dry day when you drink less water, kidneys pull more water back → dark concentrated urine.',
            whatIfFails: 'SEBA Q: Without reabsorption, vital glucose & water would be lost in urine!',
            pageRef: 'SEBA Ch 6 • p. 111'
          },
          {
            id: 'collecting-duct',
            label: 'Collecting Duct → Urine Volume',
            definition: 'Final tube carrying leftover water + urea out toward the ureter.',
            howItWorks: 'Urine volume depends strictly on TWO factors: excess water in body + amount of dissolved waste to remove.',
            realLifeExample: 'Drinking lots of water produces pale, larger-volume urine.',
            whatIfFails: 'Always state BOTH factors when asked how urine volume is regulated.',
            pageRef: 'SEBA Ch 6 • p. 111'
          }
        ]
      },
      {
        id: 'ureter-bladder',
        label: 'Renal Pelvis, Ureter & Bladder',
        shortLabel: 'Ureter/Exit',
        pinX: 51,
        pinY: 63,
        zoomX: 53,
        zoomY: 58,
        scale: 1.8,
        badgeNum: 4,
        accentColor: '#22C55E',
        summary: 'Carries finished urine down to the muscular, nerve-controlled urinary bladder.',
        subComponents: [
          {
            id: 'urine-pathway',
            label: 'Exact Exit Order',
            definition: 'Kidneys → Ureters → Urinary Bladder → Urethra.',
            howItWorks: 'The urinary bladder is muscular and under nervous control, so we can usually control the urge to urinate until finding a washroom.',
            realLifeExample: 'Pressure of an expanding bladder signals nerves that it is time to release urine.',
            whatIfFails: 'Do NOT mix up Ureter (kidney→bladder) with Urethra (bladder→outside)!',
            pageRef: 'SEBA Ch 6 • p. 110'
          }
        ]
      }
    ]
  },

  /* ==================== 07. HUMAN REPRODUCTION & HEALTH ==================== */
  repro: {
    labId: 'repro',
    primaryView: {
      id: 'repro-female',
      label: 'Female Reproductive System',
      src3d: '/diagrams/st07-repro-female-3d.webp',
      srcBook: '/diagrams/st07-repro-female-book.webp',
      sourceCredit3d: 'Blausen Medical — Female Repro System (CC BY 3.0)',
      sourceCreditBook: 'NCERT/SEBA Class 10 Science, Fig 7.11',
      width: 1000,
      height: 820
    },
    malePrimaryView: {
      id: 'repro-male',
      label: 'Male Reproductive System',
      src3d: '/diagrams/st07-repro-male-3d.webp',
      srcBook: '/diagrams/st07-repro-male-book.webp',
      sourceCredit3d: 'Wikimedia Commons — Male Repro System (CC BY-SA)',
      sourceCreditBook: 'NCERT/SEBA Class 10 Science, Fig 7.10',
      width: 1042,
      height: 566
    },
    bookRecallLabels: [
      'Ovary / Testis (in scrotum)',
      'Fallopian tube (Oviduct) / Vas deferens',
      'Uterus / Seminal vesicle',
      'Cervix / Prostate gland',
      'Vagina / Urethra',
      'Placenta (glucose, O₂, waste)',
      'Menstruation (2–8 days)',
      'Condom (only STD barrier!)'
    ],
    parts: [
      {
        id: 'ovary',
        label: 'Ovary',
        shortLabel: 'Ovary',
        pinX: 43,
        pinY: 17,
        zoomX: 45,
        zoomY: 20,
        scale: 1.9,
        badgeNum: 1,
        accentColor: '#EC4899',
        summary: 'Holds thousands of immature eggs from birth; releases 1 egg each month at puberty.',
        subComponents: [
          {
            id: 'egg-halving',
            label: 'Egg Production & DNA Halving',
            definition: 'Makes female germ cells (eggs) carrying HALF the chromosomes (23) and oestrogen hormone.',
            howItWorks: 'At puberty, one ovary matures and releases one egg per month. Fusing with a 23-chromosome sperm restores the normal 46 chromosomes.',
            realLifeExample: 'Unfertilised eggs live for about ONE day only.',
            whatIfFails: 'Without chromosome halving, DNA would double every generation.',
            pageRef: 'SEBA Ch 8 • pp. 136–138'
          }
        ]
      },
      {
        id: 'oviduct',
        label: 'Fallopian Tube (Oviduct)',
        shortLabel: 'Oviduct',
        pinX: 55,
        pinY: 14,
        zoomX: 50,
        zoomY: 20,
        scale: 1.85,
        badgeNum: 2,
        accentColor: '#A855F7',
        summary: 'THE exact site where sperm meets egg (fertilisation) — NOT the uterus!',
        subComponents: [
          {
            id: 'fertilisation-site',
            label: 'Site of Fertilisation & Zygote',
            definition: 'Thin tube carrying the released egg from the ovary toward the uterus.',
            howItWorks: 'Sperms swim upward from the vagina through the uterus into the oviduct, fusing with the egg to form a single-celled zygote.',
            realLifeExample: 'Surgical blocking (tubectomy) stops eggs passing through this tube.',
            whatIfFails: 'SEBA Trap: Never write fertilisation happens in the uterus — it happens in the FALLOPIAN TUBE!',
            pageRef: 'SEBA Ch 8 • p. 138'
          }
        ]
      },
      {
        id: 'uterus',
        label: 'Uterus & Menstruation',
        shortLabel: 'Uterus',
        pinX: 49,
        pinY: 28,
        zoomX: 49,
        zoomY: 30,
        scale: 1.85,
        badgeNum: 3,
        accentColor: '#EF4444',
        summary: 'Elastic bag-like organ that cushions the growing embryo — or sheds monthly.',
        subComponents: [
          {
            id: 'menstruation',
            label: 'Menstruation (2–8 Days)',
            definition: 'Monthly breakdown and exit of the thick spongy uterine lining as blood and mucus.',
            howItWorks: 'Uterus builds a rich blood-supplied cushion every month. If the egg is NOT fertilised, that lining is unneeded and sheds for about 2 to 8 days.',
            realLifeExample: 'A normal monthly reset cycle lasting roughly one week.',
            whatIfFails: 'SEBA Trap: Remember 2 to 8 days (NOT 2–6 days!).',
            pageRef: 'SEBA Ch 8 • p. 138'
          },
          {
            id: 'contraception-f',
            label: '4 Contraceptives & STDs',
            definition: 'Methods to avoid unwanted pregnancy and know which blocks diseases.',
            howItWorks: '1) Condom (physical barrier — ONLY method blocking STDs too!). 2) Oral pills (change hormone balance; side effects). 3) Copper-T inside uterus (NO STD protection; irritation). 4) Surgery (blocks oviduct/vas deferens).',
            realLifeExample: 'Bacterial STDs: Gonorrhoea & Syphilis. Viral STDs: Warts & HIV-AIDS.',
            whatIfFails: 'SEBA Q: Does Copper-T block STDs? → NO! Female foeticide is illegal and skews child sex ratio.',
            pageRef: 'SEBA Ch 8 • pp. 139–140'
          }
        ]
      },
      {
        id: 'placenta-closeup',
        label: 'Placenta & Fetus (Close-Up)',
        shortLabel: 'Placenta 👶',
        pinX: 58,
        pinY: 39,
        zoomX: 50,
        zoomY: 50,
        scale: 1,
        badgeNum: 4,
        accentColor: '#F59E0B',
        summary: 'Swaps to Blausen Pregnancy close-up showing baby, umbilical cord & Placenta!',
        swapToView: {
          id: 'placenta-detail',
          label: 'Embryo & Placenta',
          src3d: '/diagrams/st07-placenta-3d.webp',
          srcBook: '/diagrams/st07-repro-female-book.webp',
          sourceCredit3d: 'Blausen Medical — Pregnancy & Placenta (CC BY 3.0)',
          sourceCreditBook: 'NCERT/SEBA Class 10 Science, Fig 7.11',
          width: 950,
          height: 950
        },
        subComponents: [
          {
            id: 'placenta-function',
            label: 'Placenta (Lifeline Disc)',
            definition: 'Special disc-shaped tissue embedded in the uterine wall connecting embryo to mother.',
            howItWorks: 'Contains villi on the embryo side surrounded by mother’s blood spaces. Passes GLUCOSE & O₂ to the embryo and carries WASTE substances back to the mother.',
            realLifeExample: 'Nourishes the growing baby for roughly 9 months until rhythmic uterine contractions deliver the child.',
            whatIfFails: 'SEBA Trap: Write "glucose, oxygen, and WASTE substances" — do NOT write "water"!',
            pageRef: 'SEBA Ch 8 • p. 138'
          }
        ]
      },
      {
        id: 'vagina',
        label: 'Cervix & Vagina',
        shortLabel: 'Cervix/Vag.',
        pinX: 54,
        pinY: 52,
        zoomX: 54,
        zoomY: 48,
        scale: 1.85,
        badgeNum: 5,
        accentColor: '#38BDF8',
        summary: 'Lower passage where sperms enter and menstrual flow exits.',
        subComponents: [
          {
            id: 'vaginal-role',
            label: 'Entry & Birth Canal',
            definition: 'Uterus opens into the vagina through the narrow neck called the cervix.',
            howItWorks: 'Sperms enter via the vaginal passage during intercourse and swim up toward the oviduct; also serves as the birth canal.',
            realLifeExample: 'Condoms act as a barrier here preventing sperm AND infected STD fluids from mixing.',
            whatIfFails: 'Bacterial (Gonorrhoea, Syphilis) & Viral (Warts, HIV-AIDS) STDs transmit without barrier protection.',
            pageRef: 'SEBA Ch 8 • pp. 138–139'
          }
        ]
      }
    ],
    maleParts: [
      {
        id: 'testes',
        label: 'Testis & Scrotum',
        shortLabel: 'Testes',
        pinX: 42,
        pinY: 71,
        zoomX: 42,
        zoomY: 70,
        scale: 1.9,
        badgeNum: 1,
        accentColor: '#38BDF8',
        summary: 'Located OUTSIDE the abdomen in the scrotum — cooler temperature for sperm!',
        subComponents: [
          {
            id: 'scrotum-temp',
            label: 'Why Outside the Abdomen?',
            definition: 'Testes make male germ cells (sperms) and testosterone hormone.',
            howItWorks: 'Sperm formation requires a LOWER temperature than normal body temperature (37°C), so testes sit outside in the scrotum pouch.',
            realLifeExample: 'Frequently asked 2-mark SEBA board question!',
            whatIfFails: 'High body heat stalls sperm formation completely.',
            pageRef: 'SEBA Ch 8 • p. 137'
          }
        ]
      },
      {
        id: 'vas-deferens',
        label: 'Vas Deferens',
        shortLabel: 'Vas Def.',
        pinX: 42,
        pinY: 20,
        zoomX: 44,
        zoomY: 24,
        scale: 1.9,
        badgeNum: 2,
        accentColor: '#06B6D4',
        summary: 'Delivery tube transporting sperms from testes up to unite with the urethra.',
        subComponents: [
          {
            id: 'sperm-transport',
            label: 'Transport & Vasectomy',
            definition: 'Muscular duct carrying sperms upward to meet a tube from the urinary bladder.',
            howItWorks: 'If surgically blocked (vasectomy), sperm transfer stops permanently without removing testes.',
            realLifeExample: 'Safe long-term surgical contraception when performed hygienically.',
            whatIfFails: 'Remember: Surgical blocking does NOT protect against STDs!',
            pageRef: 'SEBA Ch 8 • pp. 137, 139'
          }
        ]
      },
      {
        id: 'seminal-prostate',
        label: 'Seminal Vesicle & Prostate Gland',
        shortLabel: 'Glands',
        pinX: 58,
        pinY: 33,
        zoomX: 55,
        zoomY: 38,
        scale: 1.95,
        badgeNum: 3,
        accentColor: '#22C55E',
        summary: 'Add fluid secretions for smooth sperm transport and nutrition.',
        subComponents: [
          {
            id: 'accessory-glands',
            label: 'Role of Seminal Vesicle & Prostate',
            definition: 'Two glands pouring fluid into the vas deferens along the sperm route.',
            howItWorks: '1) Makes transport easier inside a liquid medium. 2) Provides direct nutrition so sperms stay active with their long swimming tail.',
            realLifeExample: 'Sperms are tiny cells made mainly of genetic material + a tail to swim toward the egg.',
            whatIfFails: 'Sperms would dry out, lose energy, and fail to swim to the Fallopian tube.',
            pageRef: 'SEBA Ch 8 • p. 137'
          }
        ]
      },
      {
        id: 'urethra-male',
        label: 'Urethra (Common Passage)',
        shortLabel: 'Urethra',
        pinX: 36,
        pinY: 55,
        zoomX: 38,
        zoomY: 55,
        scale: 1.9,
        badgeNum: 4,
        accentColor: '#F59E0B',
        summary: 'Single shared tube carrying BOTH urine and sperms.',
        subComponents: [
          {
            id: 'common-passage',
            label: 'Urine & Sperm Passage + Health',
            definition: 'Formed when vas deferens unites with the tube coming from the urinary bladder.',
            howItWorks: 'Condoms act as a physical barrier over the penis preventing sperm and infected STD fluids from entering.',
            realLifeExample: 'STDs include Bacterial (Gonorrhoea, Syphilis) & Viral (Warts, HIV-AIDS).',
            whatIfFails: 'Without barrier methods, STDs spread easily during unprotected intercourse.',
            pageRef: 'SEBA Ch 8 • pp. 137, 139'
          }
        ]
      }
    ]
  },

  /* ==================== 08. SEX DETERMINATION (XX vs XY) ==================== */
  sexdet: {
    labId: 'sexdet',
    primaryView: {
      id: 'sexdet-ncert',
      label: 'Sex Determination Cross (Fig 8.6)',
      src3d: '/diagrams/st08-sexdet-book.webp',
      srcBook: '/diagrams/st08-sexdet-book.webp',
      sourceCredit3d: 'NCERT/SEBA Class 10 Science, Fig 8.6',
      sourceCreditBook: 'NCERT/SEBA Class 10 Science, Fig 8.6',
      width: 556,
      height: 1054,
      pinOnBook: true
    },
    bookRecallLabels: [
      '23 pairs (46 chromosomes total)',
      'Mother: XX (matched pair)',
      'Father: XY (mismatched, Y shorter)',
      'Mother’s egg: always X',
      'Father’s sperm: 50% X, 50% Y',
      'XX = Girl (50%)',
      'XY = Boy (50%)',
      'Reptiles (temp) & Snails (change sex)'
    ],
    parts: [
      {
        id: 'father-xy',
        label: 'Father (XY — Mismatched Pair)',
        shortLabel: 'Father XY',
        pinX: 28,
        pinY: 18,
        zoomX: 30,
        zoomY: 20,
        scale: 1.75,
        badgeNum: 1,
        accentColor: '#38BDF8',
        summary: '22 matching pairs + 1 mismatched sex pair: one normal X and one shorter Y.',
        subComponents: [
          {
            id: 'male-chrom',
            label: 'Why XY Is Called Mismatched',
            definition: 'Out of 23 pairs (46 total), men have one normal-sized X and one shorter Y chromosome.',
            howItWorks: 'Because the pair differs, half of a father’s sperms inherit X and half inherit Y.',
            realLifeExample: 'The father’s sperm ALONE determines whether a child becomes a girl or a boy!',
            whatIfFails: 'Blaming the mother for having daughters is completely WRONG scientifically.',
            pageRef: 'SEBA Ch 9 • p. 146'
          }
        ]
      },
      {
        id: 'mother-xx',
        label: 'Mother (XX — Matched Pair)',
        shortLabel: 'Mother XX',
        pinX: 81,
        pinY: 18,
        zoomX: 78,
        zoomY: 20,
        scale: 1.75,
        badgeNum: 2,
        accentColor: '#EC4899',
        summary: 'Women carry a perfect matched XX pair of sex chromosomes.',
        subComponents: [
          {
            id: 'female-chrom',
            label: 'Mother ALWAYS Contributes X',
            definition: 'Every single human egg cell receives one X chromosome — zero exceptions.',
            howItWorks: '22 pairs match across both sexes; the 23rd pair in females is XX.',
            realLifeExample: 'Whether the baby is a boy or girl, both inherit one X straight from their mother.',
            whatIfFails: 'Female foeticide harms society and child sex ratios (strictly illegal!).',
            pageRef: 'SEBA Ch 9 • pp. 146–147'
          }
        ]
      },
      {
        id: 'sperm-gametes',
        label: 'Father’s Gametes (50% X / 50% Y)',
        shortLabel: 'Sperm X/Y',
        pinX: 30,
        pinY: 48,
        zoomX: 32,
        zoomY: 49,
        scale: 1.85,
        badgeNum: 3,
        accentColor: '#06B6D4',
        summary: 'Each pregnancy is an independent 50/50 coin flip!',
        subComponents: [
          {
            id: 'fifty-fifty',
            label: 'Independent 50/50 Probability',
            definition: 'Even after 3 daughters in a row, the 4th pregnancy still has an exact 50% chance of a boy or girl.',
            howItWorks: 'Half the sperms carry X, half carry Y; whichever reaches the egg first sets the sex.',
            realLifeExample: 'Just like flipping a fair coin — previous heads never change the next toss.',
            whatIfFails: 'SEBA MCQ trap: Do NOT write 25% or 75% after previous births — always 50%!',
            pageRef: 'SEBA Ch 9 • p. 146'
          }
        ]
      },
      {
        id: 'egg-gamete',
        label: 'Mother’s Gamete (100% X)',
        shortLabel: 'Egg (X)',
        pinX: 82,
        pinY: 48,
        zoomX: 78,
        zoomY: 49,
        scale: 1.85,
        badgeNum: 4,
        accentColor: '#F472B6',
        summary: 'Every egg holds one X chromosome waiting to fuse with sperm.',
        subComponents: [
          {
            id: 'non-genetic-exceptions',
            label: 'Reptiles & Snails Exceptions (NOT Genetic!)',
            definition: 'Not every species uses XX/XY chromosomes to decide sex.',
            howItWorks: 'In some reptiles (like turtles/crocodiles), the TEMPERATURE at which fertilised eggs are kept decides sex. In snails, individuals can even CHANGE sex during their lifetime!',
            realLifeExample: 'Environmental cues override genes completely in these organisms.',
            whatIfFails: 'SEBA 2-mark favourite: Quote both Reptile (temperature) and Snail (changes sex)!',
            pageRef: 'SEBA Ch 9 • p. 146'
          }
        ]
      },
      {
        id: 'zygote-xx',
        label: 'XX Zygote → Girl (50%)',
        shortLabel: 'XX Girl',
        pinX: 29,
        pinY: 74,
        zoomX: 30,
        zoomY: 78,
        scale: 1.75,
        badgeNum: 5,
        accentColor: '#22C55E',
        summary: 'X-sperm (father) + X-egg (mother) → XX Girl (50%).',
        subComponents: [
          {
            id: 'xx-result',
            label: 'XX Offspring (Female)',
            definition: 'Restores 46 chromosomes (23 pairs) with matched XX sex chromosomes.',
            howItWorks: 'Develops into a female child with equal genetic contribution from both parents.',
            realLifeExample: '50% of all human births statistically.',
            whatIfFails: 'Remember: Write the full textbook cross arrows in 3-mark board answers.',
            pageRef: 'SEBA Ch 9 • p. 146'
          }
        ]
      },
      {
        id: 'zygote-xy',
        label: 'XY Zygote → Boy (50%)',
        shortLabel: 'XY Boy',
        pinX: 83,
        pinY: 74,
        zoomX: 80,
        zoomY: 78,
        scale: 1.75,
        badgeNum: 6,
        accentColor: '#F59E0B',
        summary: 'Y-sperm (father) + X-egg (mother) → XY Boy (50%).',
        subComponents: [
          {
            id: 'xy-result',
            label: 'XY Offspring (Male)',
            definition: 'Restores 46 chromosomes (23 pairs) with mismatched XY sex chromosomes.',
            howItWorks: 'Triggered strictly when a Y-bearing sperm from the father fertilises the mother’s X-egg.',
            realLifeExample: '50% of all human births statistically.',
            whatIfFails: 'Always underline: "Father’s sperm determines the sex of the child."',
            pageRef: 'SEBA Ch 9 • p. 146'
          }
        ]
      }
    ]
  }
};
