import type { LabId, StationDiagramAtlas } from '../types/biology';

export const DIAGRAM_ATLAS: Record<LabId, StationDiagramAtlas> = {
  /* ==================== 01. BRAIN, NERVES & REFLEX ARC ==================== */
  brain: {
    labId: 'brain',
    primaryView: {
      id: 'brain-overview',
      label: 'Human Brain (SEBA Fig 7.3)',
      src3d: '/diagrams/st01-brain-3d.webp',
      srcBook: '/diagrams/st01-brain-book.webp',
      sourceCredit3d: 'Blausen Medical Gallery (CC BY 3.0)',
      sourceCreditBook: 'SEBA Class 10 Science, Fig 7.3 (Human Brain)',
      width: 1000,
      height: 894
    },
    revisionTabs: [
      {
        id: 'brain-fig',
        label: 'Brain Fig 7.3',
        src: '/diagrams/st01-brain-book.webp',
        credit: 'SEBA Class 10 Science, Fig 7.3',
        width: 1000,
        height: 894
      },
      {
        id: 'neuron-fig',
        label: 'Neuron Fig 7.1',
        src: '/diagrams/st01-neuron-book.webp',
        credit: 'SEBA Class 10 Science, Fig 7.1',
        width: 1000,
        height: 648
      },
      {
        id: 'reflex-fig',
        label: 'Reflex Arc Fig 7.2',
        src: '/diagrams/st01-reflex-book.webp',
        credit: 'SEBA Class 10 Science, Fig 7.2',
        width: 700,
        height: 460
      }
    ],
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
    recallPrompts: [
      { prompt: 'Which hind-brain part maintains balance & bicycle posture?', answer: 'Cerebellum' },
      { prompt: 'Which part controls blood pressure, salivation & vomiting?', answer: 'Medulla (Hind-brain)' },
      { prompt: 'Where does an electrical impulse convert into chemicals?', answer: 'Synapse (tiny gap between neurons)' },
      { prompt: 'Which bony structure protects the spinal cord?', answer: 'Vertebral column (backbone)' },
      { prompt: 'Which part of the brain contains the hunger centre?', answer: 'Fore-brain' },
      { prompt: 'Name the two organs forming the Central Nervous System (CNS).', answer: 'Brain and Spinal Cord' }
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
        summary: 'Main thinking headquarters — interprets senses, memory, motor decisions, and hunger.',
        subComponents: [
          {
            id: 'thinking-areas',
            label: 'Thinking & Association Areas',
            definition: 'The main folded upper part of the brain that stores memories, solves problems, and interprets sensory clues.',
            howItWorks: 'Separate association areas combine incoming signals from eyes, ears, nose, and tongue with stored memories to decide a {{voluntary action}}.',
            realLifeExample: 'Recalling an answer during the SEBA board exam or deciding whether to cross a busy Guwahati road.',
            whatIfFails: 'You could see or hear something without understanding what it means or deciding how to respond.',
            boardQA: [
              {
                question: 'How do we detect the smell of an agarbatti (incense stick)?',
                answer: 'Smell particles enter the nose and activate olfactory receptors. These trigger an electrical impulse along sensory neurons to the olfactory/sensory area of the fore-brain, which matches it with stored memory so we recognise the agarbatti smell.'
              },
              {
                question: 'What is the difference between a reflex action and walking?',
                answer: 'A reflex action is a sudden, instant, automatic spinal response without thinking (e.g., pulling a hand off flame). Walking is a voluntary action consciously initiated by the fore-brain and fine-tuned for balance by the cerebellum.'
              }
            ],
            pageRef: 'SEBA Ch 7 • pp. 115, 118'
          },
          {
            id: 'sensory-areas',
            label: 'Sensory Areas & Activity 7.1',
            definition: 'Special zones of the fore-brain wired to {{olfactory}} (smell), {{gustatory}} (taste), sight, and hearing receptors.',
            howItWorks: 'Each sense organ carries specialised receptor tips that convert stimuli into electrical impulses sent straight to dedicated fore-brain sensory areas.',
            realLifeExample: 'When your nose is blocked with a cold, sugar still tastes sweet yet food feels flat because smell clues stop reaching the fore-brain.',
            whatIfFails: 'SEBA Q: What happens if receptors do not work? → Environmental changes cannot be detected and responses fail.',
            activityBox: {
              title: 'SEBA Activity 7.1 — Blocked Nose & Taste of Sugar',
              setup: 'Put a little sugar in your mouth (open nose) and note the taste. Now block your nose by pressing between thumb and index finger and eat sugar again — and notice the same during lunch with a cold.',
              observation: 'With a blocked nose, sugar still tastes sweet, yet the full flavour of lunch seems dull/absent.',
              conclusion: 'Taste uses gustatory receptors on the tongue while smell uses olfactory receptors in the nose. Full food flavour is judged by combining BOTH signals in the fore-brain.'
            },
            pageRef: 'SEBA Ch 7 • pp. 115, 118'
          },
          {
            id: 'motor-areas',
            label: 'Motor Areas (Voluntary Movement)',
            definition: 'Dedicated zones in the fore-brain that send decision commands out to voluntary muscles.',
            howItWorks: 'Once thinking and association areas decide a response (like kicking a football), motor areas transmit impulses down spinal nerves to arm and leg muscles.',
            realLifeExample: 'Consciously lifting your hand to answer a question or moving a chair aside.',
            whatIfFails: 'Decision-making stays intact, yet voluntary leg or arm muscles fail to receive movement commands.',
            pageRef: 'SEBA Ch 7 • p. 118'
          },
          {
            id: 'hunger-centre',
            label: 'Hunger Centre',
            definition: 'A separate centre inside the fore-brain that creates the sensation of being full.',
            howItWorks: 'After eating, signals reach this centre so you stop feeling hungry and know you have eaten enough.',
            realLifeExample: 'Knowing your stomach is full after lunch even when more rice is served.',
            whatIfFails: 'You would not accurately sense fullness after meals.',
            pageRef: 'SEBA Ch 7 • p. 118'
          },
          {
            id: 'three-responses',
            label: '3 Types of Nervous Responses',
            definition: 'Every human nervous response falls into {{voluntary action}}, {{involuntary action}}, or {{reflex action}}.',
            howItWorks: 'Knowing WHICH part of the brain or spinal cord controls each action is one of the highest-weightage SEBA board questions!',
            realLifeExample: 'Clapping (voluntary), heartbeat/BP (involuntary), pulling hand from flame (reflex).',
            whatIfFails: 'Do NOT write "medulla" for reflex actions or "cerebellum" for involuntary actions!',
            comparisonTable: {
              title: 'Voluntary vs. Involuntary vs. Reflex Actions',
              headers: ['Type', 'Control Centre', 'Examples'],
              rows: [
                ['Voluntary Action', 'Fore-brain (conscious thinking)', 'Writing, talking, walking, moving a chair, clapping'],
                ['Involuntary Action', 'Mid-brain & Hind-brain (Medulla)', 'Heartbeat, blood pressure, salivation, vomiting, digestion'],
                ['Reflex Action', 'Spinal cord (fast shortcut)', 'Pulling hand from flame, jumping from bus, pupil shrinking']
              ]
            },
            pageRef: 'SEBA Ch 7 • pp. 116–118'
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
            definition: 'Automatic {{involuntary action}} control linking the fore-brain and hind-brain.',
            howItWorks: 'Coordinates rapid automatic adjustments — especially eye/pupil reflexes when light intensity changes suddenly.',
            realLifeExample: 'Your eye pupils shrinking instantly when you step into bright midday Assam sunlight.',
            whatIfFails: 'Relay between thinking brain and hind-brain/spinal cord gets disrupted.',
            boardQA: [
              {
                question: 'Trace the sequence of events when bright light is focused on our eyes.',
                answer: 'Bright light hits light receptors in the eyes → electrical impulse travels via sensory neurons to the brain (mid-brain/relay area) → motor neurons send command back to circular iris muscles → iris contracts and pupil becomes smaller to protect the retina.'
              }
            ],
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
        summary: 'Precision, posture, and balance controller tucked at the back of the hind-brain.',
        subComponents: [
          {
            id: 'posture-balance',
            label: 'Posture & Balance',
            definition: 'The part of the hind-brain responsible for precision of {{voluntary action}}s, body posture, and balance.',
            howItWorks: 'Fine-tunes muscle commands so movement stays smooth and balanced instead of shaky.',
            realLifeExample: 'Riding a bicycle in a straight line, walking straight, or picking up a pencil smoothly.',
            whatIfFails: 'SEBA Q: What happens if cerebellum is damaged? → You wobble, lose balance, and cannot perform precise voluntary tasks (heartbeat & BP are NOT controlled here).',
            pageRef: 'SEBA Ch 7 • p. 118'
          }
        ]
      },
      {
        id: 'medulla',
        label: 'Medulla & Pons (Hind-brain)',
        shortLabel: 'Medulla/Pons',
        pinX: 57,
        pinY: 82,
        zoomX: 55,
        zoomY: 78,
        scale: 1.9,
        badgeNum: 4,
        accentColor: '#F59E0B',
        summary: 'Auto-pilot brain stem running vital involuntary body functions 24/7.',
        subComponents: [
          {
            id: 'medulla-controls',
            label: 'Medulla Controls (BP, Salivation, Vomiting)',
            definition: 'Lower hind-brain stem controlling life-saving {{involuntary action}}s without conscious thought.',
            howItWorks: 'Fires automatic nerve signals continuously so blood pressure, salivation, and vomiting stay regulated even during sleep.',
            realLifeExample: 'Mouth watering instantly at the smell of tasty food, or BP staying steady while asleep.',
            whatIfFails: 'SEBA Trap: Medulla controls BP, salivation & vomiting — do NOT confuse with fast spinal reflexes!',
            pageRef: 'SEBA Ch 7 • p. 118'
          },
          {
            id: 'pons-role',
            label: 'Pons (Hind-brain Bridge)',
            definition: 'The rounded bridge-like region of the hind-brain located just above the {{medulla}} and in front of the {{cerebellum}}.',
            howItWorks: 'Acts with medulla and cerebellum as the three parts of the hind-brain — relaying signals between higher brain areas and lower stem/spinal cord to support involuntary regulation.',
            realLifeExample: 'Appears explicitly on the SEBA Fig 7.3 Human Brain labelling diagram!',
            whatIfFails: 'Forgetting "Pons" costs a 1-mark labelling point on Fig 7.3.',
            pageRef: 'SEBA Ch 7 • p. 118 (Fig 7.3)'
          }
        ]
      },
      {
        id: 'neuron-closeup',
        label: 'Neuron & Synapse (Close-Up)',
        shortLabel: 'Neuron Fig 7.1',
        pinX: 43,
        pinY: 44,
        zoomX: 50,
        zoomY: 50,
        scale: 1,
        badgeNum: 5,
        accentColor: '#06B6D4',
        summary: 'Swaps to multipolar neuron (SEBA Fig 7.1) showing Dendrite → Cell Body → Axon → Synapse.',
        swapToView: {
          id: 'neuron-detail',
          label: 'Neuron & Neuromuscular Junction (SEBA Fig 7.1)',
          src3d: '/diagrams/st01-neuron-3d.webp',
          srcBook: '/diagrams/st01-neuron-book.webp',
          sourceCredit3d: 'Blausen Medical — Multipolar Neuron (CC BY 3.0)',
          sourceCreditBook: 'SEBA Class 10 Science, Fig 7.1 (Neuron)',
          width: 1000,
          height: 648
        },
        subComponents: [
          {
            id: 'dendrite',
            label: 'Dendrite (Input Antenna)',
            definition: 'Short branched tip of a nerve cell that acquires information from sense receptors or the previous neuron.',
            howItWorks: 'A stimulus triggers a chemical reaction at the dendritic tip, creating an electrical impulse.',
            realLifeExample: 'Skin nerve tips detecting heat from a hot cup of Assam tea.',
            whatIfFails: 'The nerve signal cannot even be initiated.',
            pageRef: 'SEBA Ch 7 • p. 115'
          },
          {
            id: 'cell-body-axon',
            label: 'Cell Body & Axon',
            definition: 'Cell body holds the nucleus; {{axon}} is the long fibre carrying the electrical impulse.',
            howItWorks: 'Impulse always travels strictly ONE way: Dendrite → Cell Body → Axon → Nerve Ending.',
            realLifeExample: 'Like an insulated copper wire carrying electricity swiftly down a corridor.',
            whatIfFails: 'Signal fails to travel from your finger up to your spine.',
            pageRef: 'SEBA Ch 7 • p. 115'
          },
          {
            id: 'synapse',
            label: 'Synapse (Chemical Gap)',
            definition: 'The tiny gap between the axon end of one neuron and the {{dendrite}} of the next neuron.',
            howItWorks: 'When the electrical impulse reaches the axon end, it releases CHEMICALS that cross the gap and trigger a fresh electrical impulse in the next neuron.',
            realLifeExample: 'Like a relay runner passing a baton across a tiny gap to start the next runner.',
            whatIfFails: 'SEBA Trap: Electricity does NOT jump across the synapse — it converts into chemicals!',
            pageRef: 'SEBA Ch 7 • p. 115'
          },
          {
            id: 'cns-pns',
            label: 'CNS vs. PNS (Nervous System Divisions)',
            definition: '{{cns}} = Brain + Spinal Cord. {{pns}} = Cranial nerves (from brain) + Spinal nerves (from spinal cord).',
            howItWorks: 'PNS acts like communication cables linking every organ, receptor, and muscle to the CNS command centre for integration and response.',
            realLifeExample: 'Cranial nerves carry eye/ear signals to the brain; spinal nerves link hands and legs to the spinal cord.',
            whatIfFails: 'Without PNS, the brain and spinal cord would be completely cut off from the rest of the body.',
            comparisonTable: {
              title: 'CNS vs. PNS Overview',
              headers: ['Division', 'Organs Included', 'Main Job'],
              rows: [
                ['CNS (Central)', 'Brain + Spinal Cord', 'Receives, integrates info & decides responses'],
                ['PNS (Peripheral)', 'Cranial nerves + Spinal nerves', 'Connects CNS to all body parts & muscles']
              ]
            },
            pageRef: 'SEBA Ch 7 • p. 118'
          }
        ]
      },
      {
        id: 'reflex-closeup',
        label: 'Spinal Cord, Reflex Arc & Protection',
        shortLabel: 'Reflex Fig 7.2',
        pinX: 62,
        pinY: 90,
        zoomX: 50,
        zoomY: 50,
        scale: 1,
        badgeNum: 6,
        accentColor: '#EF4444',
        summary: 'Swaps to SEBA Fig 7.2 Reflex Arc — instant spinal shortcut, muscle shortening & CNS protection.',
        swapToView: {
          id: 'reflex-detail',
          label: 'Reflex Arc (SEBA Fig 7.2)',
          src3d: '/diagrams/st01-reflex-3d.webp',
          srcBook: '/diagrams/st01-reflex-book.webp',
          sourceCredit3d: 'Wikimedia Commons — Reflex Arc (CC BY-SA)',
          sourceCreditBook: 'SEBA Class 10 Science, Fig 7.2 (Reflex Arc)',
          width: 700,
          height: 460
        },
        subComponents: [
          {
            id: 'reflex-path',
            label: '5-Step Reflex Arc Route',
            definition: 'The fastest shortcut wiring loop bypassing the thinking brain for urgent danger.',
            howItWorks: 'Input information is handled right in the spinal cord, while a copy STILL travels upward to the brain so you later realise what happened.',
            keySteps: [
              '1. Heat/pain receptor in skin detects stimulus.',
              '2. Sensory neuron carries electrical impulse to the spinal cord.',
              '3. Relay neuron inside spinal cord routes the signal immediately.',
              '4. Motor neuron carries command out to arm muscle.',
              '5. Effector muscle contracts & pulls hand away instantly!'
            ],
            realLifeExample: 'Snatching your fingers off a hot tawa before you even realise you felt pain.',
            whatIfFails: 'SEBA Q: What breaks in spinal cord injury? → Both reflex actions AND messages travelling between brain and body are disrupted.',
            boardQA: [
              {
                question: 'What is the role of the brain in reflex action?',
                answer: 'Reflex arcs form in the spinal cord for instant speed, so the thinking brain does NOT trigger the initial pull. However, the information input STILL continues up to the brain so you become aware of the heat/pain afterward.'
              },
              {
                question: 'Which signals get disrupted in case of a spinal cord injury?',
                answer: 'Signals coming from sense organs to the brain, commands from the brain to muscles below the injury, AND fast reflex arcs routed through the injured spinal cord segment.'
              }
            ],
            pageRef: 'SEBA Ch 7 • pp. 117–118'
          },
          {
            id: 'why-reflex-evolved',
            label: 'Why Reflex Arcs Evolved',
            definition: 'Evolutionary reason animals use spinal shortcuts instead of always thinking first.',
            howItWorks: 'Thinking requires dense, complex neuron networks — which is too slow in emergencies, and many simpler animals have very little or no complex thinking network at all.',
            realLifeExample: 'Reflex arcs remain far more efficient for quick survival responses even in humans.',
            whatIfFails: 'Waiting for the thinking brain before moving away from fire would cause severe burns.',
            pageRef: 'SEBA Ch 7 • p. 117'
          },
          {
            id: 'nmj-muscle',
            label: 'Neuromuscular Junction & Muscle Shortening',
            definition: 'At the {{neuromuscular junction}} (Fig 7.1b), motor nerve chemicals trigger muscle cells to shorten and pull bones.',
            howItWorks: 'Muscle cells contain special proteins that change BOTH their shape and arrangement inside the cell in response to nervous electrical impulses, making the cell shorter.',
            realLifeExample: 'Your arm biceps shortening to yank your hand away from a hot flame.',
            whatIfFails: 'Without special contractile proteins changing shape/arrangement, muscles could not move bones.',
            pageRef: 'SEBA Ch 7 • p. 119'
          },
          {
            id: 'brain-spine-protection',
            label: 'Brain & Spine Protection (Skull & Backbone)',
            definition: 'Both delicate organs of the {{cns}} are heavily armoured against physical shock.',
            howItWorks: 'The brain sits inside a bony box (cranium/skull) containing a fluid-filled balloon that acts as a shock absorber. The spinal cord is protected inside the hard vertebral column (backbone).',
            realLifeExample: 'Like packing a fragile glass screen inside bubble wrap (fluid) inside a sturdy cardboard box (skull).',
            whatIfFails: 'Direct bumps or falls would easily crush soft nerve tissue.',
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
      label: 'Endocrine System — Female (SEBA Fig 7.7b)',
      src3d: '/diagrams/st02-endocrine-female-3d.webp',
      srcBook: '/diagrams/st02-endocrine-female-book.webp',
      sourceCredit3d: 'Blausen Medical — Female Endocrine (CC BY 3.0)',
      sourceCreditBook: 'SEBA Class 10 Science, Fig 7.7(b) (Female)',
      width: 414,
      height: 736
    },
    malePrimaryView: {
      id: 'endocrine-male',
      label: 'Endocrine System — Male (SEBA Fig 7.7a)',
      src3d: '/diagrams/st02-endocrine-male-3d.webp',
      srcBook: '/diagrams/st02-endocrine-male-book.webp',
      sourceCredit3d: 'Blausen Medical — Male Endocrine (CC BY 3.0)',
      sourceCreditBook: 'SEBA Class 10 Science, Fig 7.7(a) (Male)',
      width: 608,
      height: 1146
    },
    revisionTabs: [
      {
        id: 'endo-female',
        label: 'Female Fig 7.7(b)',
        src: '/diagrams/st02-endocrine-female-book.webp',
        credit: 'SEBA Class 10 Science, Fig 7.7(b)',
        width: 414,
        height: 736
      },
      {
        id: 'endo-male',
        label: 'Male Fig 7.7(a)',
        src: '/diagrams/st02-endocrine-male-book.webp',
        credit: 'SEBA Class 10 Science, Fig 7.7(a)',
        width: 608,
        height: 1146
      }
    ],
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
    recallPrompts: [
      { prompt: 'Which emergency hormone prepares a squirrel to fight or run?', answer: 'Adrenaline (from Adrenal glands)' },
      { prompt: 'Which mineral is required to make Thyroxin?', answer: 'Iodine (prevents goitre)' },
      { prompt: 'What happens with deficiency vs. excess of Growth Hormone?', answer: 'Deficiency: Dwarfism • Excess: Gigantism' },
      { prompt: 'Name the mechanism controlling timing & amount of hormones.', answer: 'Feedback mechanism' },
      { prompt: 'Which gland secretes insulin to lower blood sugar?', answer: 'Pancreas' },
      { prompt: 'Which hormone causes male vs. female puberty changes?', answer: 'Male: Testosterone • Female: Oestrogen' }
    ],
    parts: [
      {
        id: 'pituitary-f',
        label: 'Pituitary Gland & Hypothalamus',
        shortLabel: 'Pituitary',
        pinX: 49,
        pinY: 12,
        zoomX: 49,
        zoomY: 14,
        scale: 1.9,
        badgeNum: 1,
        accentColor: '#A855F7',
        summary: 'Pea-sized gland beneath the brain releasing Growth Hormone; stimulated by Hypothalamus.',
        subComponents: [
          {
            id: 'gh-f',
            label: 'Growth Hormone (Dwarfism & Gigantism)',
            definition: 'Chemical messenger from the pituitary regulating overall growth and development of the body.',
            howItWorks: 'Unlike plants that grow leaves anywhere, animals show carefully controlled, patterned body growth — we never grow fingers on our face! {{endocrine}} release hormones into blood to coordinate growth evenly.',
            realLifeExample: 'Steady height increase from primary school through teenage years.',
            whatIfFails: 'Deficiency in childhood causes {{dwarfism}}; excess secretion causes {{gigantism}}.',
            pageRef: 'SEBA Ch 7 • pp. 122–124'
          },
          {
            id: 'fig77-orientation-f',
            label: 'Other Glands on SEBA Fig 7.7',
            definition: 'Orientation note for extra labels printed on SEBA Fig 7.7(a)/(b).',
            howItWorks: 'Hypothalamus releases hormones that stimulate the pituitary to release hormones. Pineal (brain), Parathyroid (neck), and Thymus (upper chest) also appear on the diagram.',
            realLifeExample: 'Only one-line recognition is needed for SEBA Class 10 board exams.',
            whatIfFails: 'Do not panic seeing those names when revising Fig 7.7.',
            pageRef: 'SEBA Ch 7 • pp. 123–124 (Fig 7.7)'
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
        summary: 'Neck gland making Thyroxin using dietary iodine from salt.',
        subComponents: [
          {
            id: 'thyroxin-f',
            label: 'Thyroxin & Iodine',
            definition: 'Hormone regulating carbohydrate, protein, and fat metabolism to provide the best balance for growth.',
            howItWorks: 'Thyroid gland requires iodine from food to synthesise {{thyroxin}} accurately.',
            realLifeExample: 'That is why Assam households are advised to use iodised salt in cooking.',
            whatIfFails: 'SEBA Q: What happens without iodine? → {{goitre}} (visibly swollen neck).',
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
        summary: 'Emergency fight-or-flight glands sitting atop the kidneys.',
        subComponents: [
          {
            id: 'adrenaline-f',
            label: 'Adrenaline & Squirrel Fight-or-Flight',
            definition: 'Emergency hormone from adrenal glands preparing the whole body at once for fear, danger, or excitement.',
            howItWorks: 'Electrical nerve fibres cannot reach every cell and need reset time. So {{adrenaline}} travels via blood to create common preparations useful for BOTH fighting and running away.',
            keySteps: [
              '1. Heart beats faster → supplies more oxygen to skeletal muscles.',
              '2. Small arteries around digestive system & skin contract → diverts blood to muscles.',
              '3. Breathing rate increases (diaphragm & rib muscles contract faster).',
              '4. Whole body is primed simultaneously to fight OR run away!'
            ],
            realLifeExample: 'A cornered squirrel gets ready to fight OR sprint; your heart pounds if a stray dog chases you.',
            whatIfFails: 'Without adrenaline, muscles would lack rapid extra oxygen during emergencies.',
            comparisonTable: {
              title: 'Nervous vs. Hormonal Coordination (SEBA Ex Q11)',
              headers: ['Feature', 'Nervous System', 'Hormonal System'],
              rows: [
                ['Message Type', 'Electrical impulse', 'Chemical messenger (hormone)'],
                ['Pathway', 'Wired neuron network', 'Bloodstream (reaches all cells)'],
                ['Speed', 'Very fast (instant)', 'Relatively slow'],
                ['Duration', 'Short-lived; needs reset time', 'Long-lasting, continuous effect']
              ]
            },
            pageRef: 'SEBA Ch 7 • pp. 122–123'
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
            definition: 'Hormone made by the pancreas that lowers high blood sugar levels to keep them steady.',
            howItWorks: 'Pancreas cells detect rising glucose after a meal and secrete {{insulin}} into the bloodstream.',
            realLifeExample: 'Diabetes patients whose pancreas secretes too little insulin may take insulin injections.',
            whatIfFails: 'Blood sugar rises dangerously — causing diabetes.',
            pageRef: 'SEBA Ch 7 • pp. 124–125'
          },
          {
            id: 'feedback-f',
            label: 'Feedback Mechanism',
            definition: 'Built-in control switch regulating the exact timing and amount of hormone released.',
            howItWorks: 'Sugar rises → pancreas detects rise and releases more insulin. Once sugar falls back to normal → insulin secretion reduces automatically.',
            realLifeExample: 'Works just like a thermostat or automatic electric rice cooker switching OFF once done.',
            whatIfFails: 'SEBA Exam Key: Always use the phrase "{{feedback mechanism}}" for hormone regulation!',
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
            definition: 'Female sex hormone produced by ovaries starting around {{puberty}}.',
            howItWorks: 'Drives female puberty changes such as breast development and starting monthly egg maturation.',
            realLifeExample: 'Marks the transition from childhood toward adulthood in girls (ages ~10–12).',
            whatIfFails: 'Reproductive organs and female secondary sexual changes fail to mature normally.',
            pageRef: 'SEBA Ch 7 • p. 124'
          }
        ]
      }
    ],
    maleParts: [
      {
        id: 'pituitary-m',
        label: 'Pituitary Gland & Hypothalamus',
        shortLabel: 'Pituitary',
        pinX: 50,
        pinY: 12,
        zoomX: 50,
        zoomY: 14,
        scale: 1.9,
        badgeNum: 1,
        accentColor: '#A855F7',
        summary: 'Pea-sized gland beneath the brain releasing Growth Hormone; stimulated by Hypothalamus.',
        subComponents: [
          {
            id: 'gh-m',
            label: 'Growth Hormone (Dwarfism & Gigantism)',
            definition: 'Chemical messenger controlling overall patterned body growth and development.',
            howItWorks: 'Unlike plants growing leaves anywhere, animal growth is tightly patterned (no fingers on face!). Ductless {{endocrine}} pour hormones directly into blood.',
            realLifeExample: 'Gradual height gain through adolescence.',
            whatIfFails: 'Deficiency causes {{dwarfism}}; excess causes {{gigantism}}.',
            pageRef: 'SEBA Ch 7 • pp. 122–124'
          },
          {
            id: 'fig77-orientation-m',
            label: 'Other Glands on SEBA Fig 7.7',
            definition: 'Orientation note for extra labels printed on SEBA Fig 7.7(a)/(b).',
            howItWorks: 'Hypothalamus releases hormones that stimulate the pituitary. Pineal (brain), Parathyroid (neck), and Thymus (upper chest) are also labelled on the figure.',
            realLifeExample: 'Only one-line recognition is needed for SEBA Class 10 board exams.',
            whatIfFails: 'Do not confuse these labels with the core Class 10 hormones.',
            pageRef: 'SEBA Ch 7 • pp. 123–124 (Fig 7.7)'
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
            howItWorks: 'Uses iodine from food to synthesise {{thyroxin}}.',
            realLifeExample: 'Using iodised salt prevents iodine deficiency.',
            whatIfFails: 'Lack of iodine causes {{goitre}} (swollen neck).',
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
            label: 'Adrenaline & Squirrel Fight-or-Flight',
            definition: 'Emergency hormone raising heartbeat & breathing while diverting blood to skeletal muscles.',
            howItWorks: 'Electrical signals cannot reach all cells and need reset time; {{adrenaline}} travels via blood to prepare the whole body for BOTH fighting and running.',
            keySteps: [
              '1. Heart beats faster → extra O₂ rushes to skeletal muscles.',
              '2. Small arteries around digestive tract & skin contract → diverts blood to muscles.',
              '3. Breathing rate speeds up via faster diaphragm/rib contractions.',
              '4. Whole body is primed to fight OR run away!'
            ],
            realLifeExample: 'A squirrel facing danger prepares to fight OR flee; heart pounds during fear.',
            whatIfFails: 'Body reacts slowly under sudden physical stress.',
            comparisonTable: {
              title: 'Nervous vs. Hormonal Coordination (SEBA Ex Q11)',
              headers: ['Feature', 'Nervous System', 'Hormonal System'],
              rows: [
                ['Message Type', 'Electrical impulse', 'Chemical messenger (hormone)'],
                ['Pathway', 'Wired neuron network', 'Bloodstream (reaches all cells)'],
                ['Speed', 'Very fast (instant)', 'Relatively slow'],
                ['Duration', 'Short-lived; needs reset time', 'Long-lasting, continuous effect']
              ]
            },
            pageRef: 'SEBA Ch 7 • pp. 122–123'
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
            label: 'Insulin',
            definition: 'Hormone produced by the pancreas that lowers high blood sugar levels safely.',
            howItWorks: 'Pancreas cells detect elevated sugar after eating and release {{insulin}} into blood.',
            realLifeExample: 'Diabetes treatment sometimes uses insulin injections.',
            whatIfFails: 'Deficiency causes harmful high blood sugar (diabetes).',
            pageRef: 'SEBA Ch 7 • pp. 124–125'
          },
          {
            id: 'feedback-m',
            label: 'Feedback Mechanism',
            definition: 'Built-in control switch regulating exact timing and amount of hormone released.',
            howItWorks: 'High blood sugar switches insulin ON; once sugar returns to normal, pancreas lowers insulin output automatically.',
            realLifeExample: 'Like an automatic electric rice cooker switching OFF once rice is ready.',
            whatIfFails: 'SEBA Exam Key: Always name "{{feedback mechanism}}" for hormone regulation!',
            pageRef: 'SEBA Ch 7 • p. 125'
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
            definition: 'Male sex hormone secreted by the testes starting at {{puberty}}.',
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
      label: 'Alimentary Canal (SEBA Fig 6.6)',
      src3d: '/diagrams/st03-digestion-3d.webp',
      srcBook: '/diagrams/st03-digestion-book.webp',
      sourceCredit3d: 'Blausen Medical — Digestive System (CC BY 3.0)',
      sourceCreditBook: 'SEBA Class 10 Science, Fig 6.6 (Alimentary Canal)',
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
    recallPrompts: [
      { prompt: 'Which enzyme in saliva converts starch into sugar?', answer: 'Salivary amylase' },
      { prompt: 'Why is HCl secreted inside the stomach?', answer: 'Creates acidic medium to activate Pepsin (and kills germs)' },
      { prompt: 'Does Bile Juice contain any digestive enzymes?', answer: 'NO — it emulsifies fats & makes food alkaline' },
      { prompt: 'Where does COMPLETE digestion & absorption occur?', answer: 'Small intestine (via Villi)' },
      { prompt: 'Name the energy reserve in plants vs. humans.', answer: 'Plants: Starch • Humans: Glycogen' },
      { prompt: 'Which muscle controls food leaving the stomach?', answer: 'Sphincter muscle' }
    ],
    parts: [
      {
        id: 'life-processes-intro',
        label: 'Before Food Enters (Life Processes Intro)',
        shortLabel: 'Intro pp.94',
        pinX: 35,
        pinY: 16,
        zoomX: 50,
        zoomY: 22,
        scale: 1.35,
        badgeNum: 0,
        accentColor: '#6366F1',
        summary: 'SEBA Ch 6 Opening (pp. 94–95): Why living bodies need maintenance, nutrition & bio-catalysts.',
        subComponents: [
          {
            id: 'criteria-of-life',
            label: 'Molecular Movement & 4 Maintenance Jobs',
            definition: 'Invisible molecular movement inside cells is the true criterion of life — keeping organised structures from breaking down.',
            howItWorks: 'Life relies on carbon-based raw materials and 4 linked maintenance jobs: Nutrition, Respiration, Transportation, and Excretion.',
            realLifeExample: 'Even while you sleep quietly, molecules keep moving and repairing cells inside your body.',
            whatIfFails: 'Simple diffusion fails in multicellular humans because all cells are NOT in direct contact with the environment.',
            pageRef: 'SEBA Ch 6 • pp. 94–95'
          },
          {
            id: 'auto-vs-hetero',
            label: 'Autotrophic vs. Heterotrophic & Glycogen',
            definition: '{{autotrophic}} make food from inorganic CO₂ + H₂O; {{heterotrophic}} depend on autotrophs and use {{enzymes}} as bio-catalysts.',
            howItWorks: 'Extra carbohydrate energy is stored differently: plants store energy as STARCH, whereas humans and animals store energy as {{glycogen}}.',
            realLifeExample: 'Eating rice (plant starch) gives glucose; surplus glucose is stored in your liver as glycogen.',
            whatIfFails: 'SEBA MCQ favourite: Do NOT mix up Starch (plants) and Glycogen (humans)!',
            comparisonTable: {
              title: 'Autotrophic vs. Heterotrophic Nutrition',
              headers: ['Feature', 'Autotrophic', 'Heterotrophic'],
              rows: [
                ['Food Source', 'Inorganic CO₂ + H₂O + sunlight', 'Complex organic food from others'],
                ['Energy Reserve', 'Starch (in plants)', 'Glycogen (in humans/animals)'],
                ['Examples', 'Green plants, some bacteria', 'Humans, cows, fungi, lions']
              ]
            },
            pageRef: 'SEBA Ch 6 • pp. 95–96'
          }
        ]
      },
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
            label: 'Salivary Amylase & Activity 6.3',
            definition: 'An enzyme in saliva ({{salivary amylase}}) that breaks complex starch into simple sugar.',
            howItWorks: 'Teeth crush food into tiny uniform bits while the tongue mixes saliva evenly across it.',
            realLifeExample: 'Chewing plain boiled rice slowly starts tasting mildly sweet.',
            whatIfFails: 'Starch digestion would not begin until food reaches the small intestine.',
            activityBox: {
              title: 'SEBA Activity 6.3 — Saliva + Starch Iodine Test',
              setup: 'Take 1 mL of 1% starch solution in Test Tube A and Test Tube B. Add 1 mL saliva to Tube A only. Leave both undisturbed for 20–30 minutes, then add a few drops of dilute iodine solution.',
              observation: 'Tube B (NO saliva) turns BLUE-BLACK. Tube A (WITH saliva) stays unchanged (no blue-black colour).',
              conclusion: 'Salivary amylase in saliva broke down the starch in Tube A into simple sugars, proving chemical digestion starts inside the mouth.'
            },
            pageRef: 'SEBA Ch 6 • p. 99'
          },
          {
            id: 'dental-caries',
            label: 'Dental Caries (Tooth Decay — More to Know)',
            definition: 'Gradual softening of hard enamel and dentine caused by bacterial acids ({{dental caries}}).',
            howItWorks: 'Bacteria act on sugars to produce acids that soften enamel/dentine. Masses of bacteria + food form sticky dental plaque, preventing saliva from reaching the tooth surface to neutralise acid.',
            realLifeExample: 'Brushing teeth after eating removes sticky plaque before acids make holes (cavities).',
            whatIfFails: 'If untreated, micro-organisms invade the tooth pulp causing inflammation, severe pain, and infection.',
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
            definition: 'Rhythmic wave-like contraction and relaxation of digestive-tube muscles ({{peristalsis}}).',
            howItWorks: 'Occurs along the entire alimentary canal so food is pushed forward in a smooth, regulated way.',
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
        summary: 'Large muscular churning organ releasing HCl, Pepsin, and Mucus; exits via Sphincter.',
        subComponents: [
          {
            id: 'hcl',
            label: 'Hydrochloric Acid (HCl) & Churning',
            definition: 'Strong acid released by gastric glands inside the muscular stomach wall.',
            howItWorks: 'Muscular walls churn and mix food thoroughly with digestive juices. HCl creates an acidic medium that activates {{pepsin}} (and kills germs).',
            realLifeExample: 'Like unlocking a tool — pepsin only works inside an acid bath.',
            whatIfFails: 'Without HCl, pepsin stays inactive and proteins cannot start digesting.',
            pageRef: 'SEBA Ch 6 • p. 99'
          },
          {
            id: 'pepsin',
            label: 'Pepsin & Stomach Sphincter',
            definition: 'Protein-digesting enzyme secreted by stomach gastric glands; controlled exit via {{sphincter}}.',
            howItWorks: 'Pepsin breaks large proteins (dal, fish, eggs) into smaller pieces. Then the exit sphincter muscle releases food in small amounts into the small intestine.',
            realLifeExample: 'Starts digesting your boiled egg or dal at lunch without flooding the intestine.',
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
            definition: 'Greenish-yellow fluid made by the liver (stored in gall bladder) performing {{emulsification}}.',
            howItWorks: '1) Makes acidic stomach food alkaline so pancreatic enzymes can act. 2) Bile salts break big fat globules into tiny droplets to boost enzyme efficiency.',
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
            label: 'Villi (Absorption → Every Cell)',
            definition: 'Millions of tiny finger-like projections ({{villi}}) lining the inside of the small intestine.',
            howItWorks: 'Massively increase surface area and contain rich blood vessels. Absorbed food travels via blood to EACH AND EVERY CELL for energy, building new tissues, and repairing old tissues.',
            realLifeExample: 'Like soft loops on a bath towel soaking up water far faster than a flat sheet.',
            whatIfFails: 'Digested food would exit the body instead of fueling, building, and repairing cells.',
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
            howItWorks: 'Remaining solid waste leaves the body through the anus, regulated by the anal {{sphincter}}.',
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
      label: 'Respiratory System (SEBA Fig 6.9)',
      src3d: '/diagrams/st04-lungs-3d.webp',
      srcBook: '/diagrams/st04-lungs-book.webp',
      sourceCredit3d: 'Blausen Medical — Respiratory System (CC BY 3.0)',
      sourceCreditBook: 'SEBA Class 10 Science, Fig 6.9 (Respiratory System)',
      width: 1100,
      height: 938
    },
    revisionTabs: [
      {
        id: 'lungs-fig',
        label: 'Lungs Fig 6.9',
        src: '/diagrams/st04-lungs-book.webp',
        credit: 'SEBA Class 10 Science, Fig 6.9',
        width: 1100,
        height: 938
      },
      {
        id: 'pathways-fig',
        label: 'Glucose Pathways Fig 6.8',
        src: '/diagrams/st04-pathways-book.webp',
        credit: 'SEBA Class 10 Science, Fig 6.8',
        width: 918,
        height: 328
      },
      {
        id: 'alveoli-fig',
        label: 'Alveoli Close-Up',
        src: '/diagrams/st04-alveoli-book.webp',
        credit: 'Wikimedia Commons — Alveolus (PD)',
        width: 881,
        height: 1131
      }
    ],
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
    recallPrompts: [
      { prompt: 'Where does Glucose (6C) split into Pyruvate (3C)?', answer: 'Cytoplasm (common to all pathways!)' },
      { prompt: 'Why do fishes breathe much faster than land animals?', answer: 'Dissolved O₂ in water is fairly low compared to O₂ in air' },
      { prompt: 'What prevents the trachea from collapsing?', answer: 'C-shaped rings of cartilage' },
      { prompt: 'What substance builds up in muscle cramps?', answer: 'Lactic acid (lack of O₂)' },
      { prompt: 'What is the energy currency made during respiration?', answer: 'ATP (from ADP + inorganic phosphate)' },
      { prompt: 'What happens to lime water with exhaled air?', answer: 'Turns milky quickly due to CO₂' }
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
            label: 'Fine Hair, Mucus & Internal Surfaces',
            definition: 'Natural dust traps inside the nasal passage protecting delicate lungs tucked deep inside the body.',
            howItWorks: 'Because gas-exchange surfaces must be fine, delicate, and very large, terrestrial animals keep them protected INSIDE the body with guarded air passages.',
            realLifeExample: 'Breathing through your nose on a dusty road filters grit and warms air.',
            whatIfFails: 'Dust, germs, and smoke reach delicate air sacs directly.',
            activityBox: {
              title: 'SEBA Activity 6.4 — Exhaled Air vs. Lime Water',
              setup: 'Blow exhaled air through a straw into freshly prepared lime water. In a second tube, pump room air using a syringe or pichkari.',
              observation: 'Lime water with EXHALED air turns milky MUCH faster than with room air from the pichkari.',
              conclusion: 'Exhaled air contains a far higher percentage of CO₂ than atmospheric air.'
            },
            pageRef: 'SEBA Ch 6 • pp. 101, 103'
          }
        ]
      },
      {
        id: 'trachea',
        label: 'Trachea & Cartilage Rings',
        shortLabel: 'Trachea',
        pinX: 51,
        pinY: 38,
        zoomX: 51,
        zoomY: 38,
        scale: 1.9,
        badgeNum: 2,
        accentColor: '#06B6D4',
        summary: 'Windpipe kept permanently open by C-shaped rings of cartilage.',
        subComponents: [
          {
            id: 'cartilage-rings',
            label: 'Rings of Cartilage & Smoking / Cilia',
            definition: 'Firm C-shaped {{cartilage rings}} keep the windpipe open; upper-airway {{cilia}} sweep out germs and dust.',
            howItWorks: 'Cartilage prevents the air passage from collapsing when there is little air inside. Cilia sweep trapped dirt/germs outward toward the throat.',
            realLifeExample: 'Like the ribbed coils of a vacuum hose that stop it from pinching flat.',
            whatIfFails: 'Smoking destroys cilia → germs, dust & smoke enter lungs causing infection, cough, and lung cancer!',
            pageRef: 'SEBA Ch 6 • pp. 103–104'
          }
        ]
      },
      {
        id: 'bronchi-lungs',
        label: 'Lungs, Residual Air & Aquatic Rate',
        shortLabel: 'Lungs',
        pinX: 35,
        pinY: 56,
        zoomX: 40,
        zoomY: 55,
        scale: 1.6,
        badgeNum: 3,
        accentColor: '#EC4899',
        summary: 'Spongy chest organs holding a residual volume of air between every breath.',
        subComponents: [
          {
            id: 'residual-volume',
            label: 'Residual Volume & Aquatic vs. Terrestrial Breathing',
            definition: 'Lungs ALWAYS keep a residual volume of air so there is sufficient time for O₂ absorption and CO₂ release.',
            howItWorks: 'Dissolved oxygen in water is fairly low compared to air. Therefore fishes open their mouths and force water past gills MUCH faster than land animals breathe.',
            realLifeExample: 'SEBA Activity 6.6: Watch a fish in an aquarium — it opens/closes its mouth far more times per minute than you breathe!',
            whatIfFails: 'Without residual volume, gas exchange would stop completely every time you exhale.',
            activityBox: {
              title: 'SEBA Activity 6.6 — Fish Breathing Rate',
              setup: 'Observe a fish in an aquarium and count how many times it opens and closes its mouth (and gill-slits behind eyes) in 1 minute. Compare with your own breaths per minute.',
              observation: 'The fish breathes MANY times faster per minute than a human.',
              conclusion: 'Because dissolved O₂ in water is fairly low compared to atmospheric air, aquatic organisms must breathe much faster to get enough oxygen.'
            },
            pageRef: 'SEBA Ch 6 • pp. 103–104'
          }
        ]
      },
      {
        id: 'alveoli-closeup',
        label: 'Alveoli & Haemoglobin (Close-Up)',
        shortLabel: 'Alveoli',
        pinX: 65,
        pinY: 59,
        zoomX: 50,
        zoomY: 50,
        scale: 1,
        badgeNum: 4,
        accentColor: '#22C55E',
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
            definition: 'Tiny balloon-like air sacs ({{alveoli}}) wrapped in dense blood capillaries.',
            howItWorks: 'Oxygen diffuses into blood capillaries while CO₂ leaves blood into alveolar air.',
            realLifeExample: 'Spread flat, your alveoli cover ~80 m² — almost the size of a badminton court!',
            whatIfFails: 'Smoking damages delicate sacs, cutting oxygen supply and trapping dirt.',
            pageRef: 'SEBA Ch 6 • pp. 103–104'
          },
          {
            id: 'haemoglobin',
            label: 'Haemoglobin & Deficiency (Ex Q10)',
            definition: 'Iron-rich respiratory pigment ({{haemoglobin}}) inside red blood cells (RBCs).',
            howItWorks: 'Grabs O₂ in lungs and drops it at hungry body tissues. CO₂ is more soluble, so it travels mostly dissolved in blood.',
            realLifeExample: 'Without haemoglobin, diffusion alone would take ~3 YEARS for O₂ to reach your toes!',
            whatIfFails: 'SEBA Ex Q10: Haemoglobin deficiency (anaemia) sharply cuts O₂ delivery to cells → fatigue, weakness, and low energy.',
            pageRef: 'SEBA Ch 6 • p. 104'
          }
        ]
      },
      {
        id: 'pathways-closeup',
        label: 'Inside Body Cells: 3 Glucose Pathways (Fig 6.8)',
        shortLabel: 'Fig 6.8',
        pinX: 51,
        pinY: 74,
        zoomX: 50,
        zoomY: 50,
        scale: 1,
        badgeNum: 5,
        accentColor: '#F59E0B',
        summary: 'Swaps to upright SEBA Fig 6.8 showing Glucose → Pyruvate → 3 energy pathways & ATP!',
        swapToView: {
          id: 'pathways-detail',
          label: 'Breakdown of Glucose (SEBA Fig 6.8)',
          src3d: '/diagrams/st04-pathways-book.webp',
          srcBook: '/diagrams/st04-pathways-book.webp',
          sourceCredit3d: 'SEBA Class 10 Science, Fig 6.8 (Glucose Pathways)',
          sourceCreditBook: 'SEBA Class 10 Science, Fig 6.8 (Glucose Pathways)',
          width: 918,
          height: 328
        },
        subComponents: [
          {
            id: 'glucose-pathways',
            label: '3 Pyruvate Pathways (SEBA Fig 6.8)',
            definition: 'Common first step in CYTOPLASM: Glucose (6C) splits into {{pyruvate}} (3C) + little energy.',
            howItWorks: 'Next step depends strictly on oxygen availability — giving {{aerobic}} or {{anaerobic}} respiration.',
            keySteps: [
              '1. Absence of O₂ (Yeast / Fermentation): Ethanol (2C) + CO₂ + little energy.',
              '2. Lack of O₂ (Human Muscle Cells): Lactic acid (3C) + little energy → causes cramps!',
              '3. Presence of O₂ (Mitochondria): CO₂ + H₂O + LARGE amount of ATP energy.'
            ],
            realLifeExample: 'Running a sudden sprint builds up {{lactic acid}} in calf muscles, causing cramps.',
            whatIfFails: 'SEBA Trap: First split (Glucose → Pyruvate) is in CYTOPLASM; aerobic finish is in MITOCHONDRIA.',
            comparisonTable: {
              title: 'Aerobic vs. Anaerobic Respiration (SEBA Ex Q8)',
              headers: ['Feature', 'Aerobic', 'Anaerobic'],
              rows: [
                ['Oxygen', 'Requires O₂ (presence of O₂)', 'Occurs WITHOUT O₂'],
                ['Site', 'Cytoplasm + Mitochondria', 'Cytoplasm only'],
                ['End Products', 'CO₂ + H₂O', 'Ethanol + CO₂ (yeast) / Lactic acid (muscles)'],
                ['Energy Released', 'Very LARGE amount', 'Small amount']
              ]
            },
            activityBox: {
              title: 'SEBA Activity 6.5 — Yeast Fermentation & Lime Water',
              setup: 'Mix sugar/fruit juice with yeast in a test tube fitted with a bent glass tube dipping into fresh lime water.',
              observation: 'Gas bubbles travel into the lime water and turn it MILKY.',
              conclusion: 'Yeast breaks down glucose anaerobically (fermentation), releasing CO₂ gas (and ethanol).'
            },
            pageRef: 'SEBA Ch 6 • p. 102 (Fig 6.8)'
          },
          {
            id: 'atp-currency',
            label: 'ATP — Energy Currency (More to Know)',
            definition: '{{atp}} (Adenosine Triphosphate) is synthesised from ADP + inorganic phosphate using energy released during respiration.',
            howItWorks: 'When broken down with water, ATP releases a fixed amount of energy (~30.5 kJ/mol) to drive endothermic cell reactions.',
            realLifeExample: 'Powers muscle contraction, protein synthesis, and conduction of nerve impulses.',
            whatIfFails: 'Cells cannot store or transfer respiration energy cleanly to other reactions.',
            pageRef: 'SEBA Ch 6 • p. 102'
          },
          {
            id: 'inhale-mechanics',
            label: 'Inhale vs. Exhale (Diaphragm & Ribs)',
            definition: 'Moving the diaphragm and ribs changes chest cavity volume to pull or push air.',
            howItWorks: 'Inhale: ribs lift UP and diaphragm flattens DOWN → chest cavity expands → air rushes into lungs. Exhale: ribs drop and diaphragm domes UP → air is pushed out.',
            realLifeExample: 'Feel your chest widen and belly push gently outward on a deep breath.',
            whatIfFails: 'Without diaphragm & rib movement, air cannot enter the alveoli efficiently.',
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
      label: 'Human Heart (SEBA Fig 6.10)',
      src3d: '/diagrams/st05-heart-3d.webp',
      srcBook: '/diagrams/st05-heart-book.webp',
      sourceCredit3d: 'Blausen Medical — Heart Sectional Anatomy (CC BY 3.0)',
      sourceCreditBook: 'SEBA Class 10 Science, Fig 6.10 (Human Heart)',
      width: 1100,
      height: 1100
    },
    revisionTabs: [
      {
        id: 'heart-fig',
        label: 'Heart Fig 6.10',
        src: '/diagrams/st05-heart-book.webp',
        credit: 'SEBA Class 10 Science, Fig 6.10',
        width: 1100,
        height: 1100
      },
      {
        id: 'double-fig',
        label: 'Double Circ Fig 6.11',
        src: '/diagrams/st05-double-book.webp',
        credit: 'SEBA Class 10 Science, Fig 6.11',
        width: 652,
        height: 826
      }
    ],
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
    recallPrompts: [
      { prompt: 'Normal systolic / diastolic blood pressure in humans?', answer: '120 / 80 mm Hg' },
      { prompt: 'What causes hypertension (high blood pressure)?', answer: 'Constriction of arterioles → higher resistance' },
      { prompt: 'Which artery carries deoxygenated (CO₂-rich) blood?', answer: 'Pulmonary artery' },
      { prompt: 'How many heart chambers do Fish / Amphibians / Mammals have?', answer: 'Fish: 2 • Amphibians: 3 • Mammals: 4' },
      { prompt: 'What is the size of a normal human heart?', answer: 'About as big as our fist' },
      { prompt: 'Name the two jobs of Lymph.', answer: 'Carries digested fat & drains excess tissue fluid' }
    ],
    parts: [
      {
        id: 'aorta-vessels',
        label: 'Aorta, Blood Pressure & Lymph',
        shortLabel: 'Aorta/BP',
        pinX: 51,
        pinY: 19,
        zoomX: 48,
        zoomY: 22,
        scale: 1.75,
        badgeNum: 1,
        accentColor: '#EF4444',
        summary: 'Main highway leaving left ventricle (Aorta) & returning to right atrium (Vena cava).',
        subComponents: [
          {
            id: 'artery-vein-cap',
            label: 'Arteries, Veins, Blood Pressure & Hypertension',
            definition: 'Blood is a fluid connective tissue whose plasma carries food, CO₂, wastes, and dissolved salts. Force of blood against vessel wall is higher in arteries than veins.',
            howItWorks: '{{systolic}} (~120 mm Hg) occurs during ventricular contraction; {{diastolic}} (~80 mm Hg) occurs during ventricular relaxation. Measured by a {{sphygmomanometer}}.',
            realLifeExample: 'Arteries: thick elastic walls, NO valves (away from heart). Veins: thin walls, HAVE valves (toward heart). Capillaries: 1-cell thick.',
            whatIfFails: '{{hypertension}} is caused by constriction of arterioles → increased resistance to flow → can rupture an artery and cause internal bleeding!',
            comparisonTable: {
              title: 'Arteries vs. Veins vs. Capillaries',
              headers: ['Vessel', 'Wall & Valves', 'Direction & Pressure'],
              rows: [
                ['Artery', 'Thick elastic, NO valves', 'Away from heart • High pressure'],
                ['Vein', 'Thin wall, HAS valves', 'Toward heart • Lower pressure'],
                ['Capillary', '1-cell thick wall', 'Exchange between blood & cells']
              ]
            },
            pageRef: 'SEBA Ch 6 • pp. 105, 107'
          },
          {
            id: 'platelets-lymph',
            label: 'Platelets & How Lymph Forms',
            definition: '{{platelets}} clot blood at cuts; {{lymph}} is colourless tissue fluid containing less protein than plasma.',
            howItWorks: 'Through pores in capillary walls, some plasma, proteins, and blood cells escape into intercellular spaces to form tissue fluid (lymph). It drains into lymphatic capillaries → larger lymph vessels → finally opens into larger veins.',
            realLifeExample: 'A brown scab stops bleeding so blood pressure does not drop; lymph carries digested fat from the intestine.',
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
            label: 'Pulmonary Artery vs. Vein (TRAP!)',
            definition: 'The ONLY artery carrying CO₂-rich blood, and the ONLY vein carrying O₂-rich blood.',
            howItWorks: 'Pulmonary ARTERY carries deoxygenated blood from Right Ventricle → Lungs. Pulmonary VEIN brings oxygenated blood from Lungs → Left Atrium.',
            realLifeExample: 'Remember: "Artery = Away from heart", NOT "always oxygen-rich"!',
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
        summary: 'Muscular organ about as big as our fist — right side handles CO₂-rich blood.',
        subComponents: [
          {
            id: 'right-path',
            label: 'Heart Size, Valves & Pumping Sequence',
            definition: 'The human heart is a muscular organ as big as our fist. Right chambers handle deoxygenated (CO₂-rich) blood arriving from the body.',
            howItWorks: 'Atria and ventricles relax and contract in exact sequence, while one-way valves prevent backward flow of blood.',
            keySteps: [
              '1. Left atrium relaxes & fills with O₂-rich blood from lungs (pulmonary vein).',
              '2. Left atrium contracts → transfers blood into relaxed Left ventricle.',
              '3. Left ventricle contracts → pumps O₂-rich blood out via Aorta to whole body.',
              '4. Simultaneously, Right atrium relaxes & receives CO₂-rich blood from body (vena cava).',
              '5. Right atrium contracts → Right ventricle relaxes → fills with used blood.',
              '6. Right ventricle contracts → pumps CO₂-rich blood via Pulmonary artery to lungs.'
            ],
            realLifeExample: 'One-way flaps work just like a bicycle tyre valve letting flow go forward only.',
            whatIfFails: 'Broken valves allow backward leakage every heartbeat, cutting oxygen efficiency.',
            pageRef: 'SEBA Ch 6 • pp. 105–106'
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
            label: 'Why Ventricles Have Thicker Walls',
            definition: 'Ventricles have much thicker muscular walls than atria.',
            howItWorks: 'Atria only drop blood into the ventricle right below; ventricles must pump blood under high pressure all the way to lungs and distant organs.',
            realLifeExample: 'Left ventricle is the strongest pump in the body — sending blood all the way to your toes.',
            whatIfFails: 'Weak pumping fails to push oxygen-rich blood to distant body cells.',
            pageRef: 'SEBA Ch 6 • p. 106'
          }
        ]
      },
      {
        id: 'septum-double',
        label: 'Septum, Double Loop & 2/3/4 Chambers',
        shortLabel: 'Fig 6.11',
        pinX: 53,
        pinY: 69,
        zoomX: 50,
        zoomY: 50,
        scale: 1,
        badgeNum: 5,
        accentColor: '#A855F7',
        summary: 'Swaps to SEBA Fig 6.11 showing the complete zero-mixing Figure-8 Double Circulation!',
        swapToView: {
          id: 'double-circ',
          label: 'Double Circulation (SEBA Fig 6.11)',
          src3d: '/diagrams/st05-double-book.webp',
          srcBook: '/diagrams/st05-double-book.webp',
          sourceCredit3d: 'SEBA Class 10 Science, Fig 6.11 (Double Circulation)',
          sourceCreditBook: 'SEBA Class 10 Science, Fig 6.11 (Double Circulation)',
          width: 652,
          height: 826
        },
        subComponents: [
          {
            id: 'septum-wall',
            label: 'Dividing Septum & 2 vs. 3 vs. 4 Chambers',
            definition: 'Solid muscular wall separating left (O₂-rich) and right (CO₂-rich) sides so blood never mixes.',
            howItWorks: 'Zero mixing delivers maximum oxygen to warm-blooded birds and mammals to keep body temperature constant.',
            comparisonTable: {
              title: 'Heart Chambers Across Vertebrates (SEBA p. 106)',
              headers: ['Group', 'Chambers', 'Mixing & Body Temp'],
              rows: [
                ['Fishes', '2 chambers', 'Single circulation; cold-blooded (no constant body temp)'],
                ['Amphibians & Many Reptiles', '3 chambers', 'Tolerate some mixing; body temp depends on environment'],
                ['Birds & Mammals', '4 chambers', 'ZERO mixing; high energy for constant warm body temp']
              ]
            },
            realLifeExample: 'Birds and mammals constantly burn food energy to keep steady body temperature in winter and summer.',
            whatIfFails: 'A hole in the septum mixes O₂-rich and CO₂-rich blood, sharply lowering energy.',
            pageRef: 'SEBA Ch 6 • p. 106'
          },
          {
            id: 'double-circ-def',
            label: 'Double Circulation Loop',
            definition: 'Blood passes through the heart TWICE during each complete cycle around the body ({{double circulation}}).',
            howItWorks: 'Loop 1: Heart → Lungs → Heart (oxygen refill). Loop 2: Heart → Body organs → Heart (delivery).',
            realLifeExample: 'Like a delivery scooter returning to the depot between pickup and drop-off.',
            whatIfFails: 'SEBA 3-mark favourite: Trace both loops cleanly in arrow order!',
            pageRef: 'SEBA Ch 6 • p. 106 (Fig 6.11)'
          }
        ]
      }
    ]
  },

  /* ==================== 06. EXCRETORY SYSTEM & NEPHRON ==================== */
  kidney: {
    labId: 'kidney',
    primaryView: {
      id: 'excretory-overview',
      label: 'Human Excretory System (SEBA Fig 6.13)',
      src3d: '/diagrams/st06-excretory-3d.webp',
      srcBook: '/diagrams/st06-kidney-book.webp',
      sourceCredit3d: 'BruceBlaus — Human Urinary System (CC BY-SA 4.0)',
      sourceCreditBook: 'SEBA Class 10 Science, Fig 6.13 (Excretory System)',
      width: 768,
      height: 1024
    },
    revisionTabs: [
      {
        id: 'excretory-fig',
        label: 'Excretory Fig 6.13',
        src: '/diagrams/st06-kidney-book.webp',
        credit: 'SEBA Class 10 Science, Fig 6.13',
        width: 1100,
        height: 806
      },
      {
        id: 'nephron-fig',
        label: 'Nephron Fig 6.14',
        src: '/diagrams/st06-nephron-book.webp',
        credit: 'SEBA Class 10 Science, Fig 6.14',
        width: 950,
        height: 1333
      },
      {
        id: 'dialysis-fig',
        label: 'Artificial Kidney',
        src: '/diagrams/st06-dialysis-book.webp',
        credit: 'Wikimedia Commons — Haemodialysis (CC BY 3.0)',
        width: 1000,
        height: 862
      }
    ],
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
    recallPrompts: [
      { prompt: 'Daily initial filtrate vs. actual excreted urine volume?', answer: '180 Litres/day filtrate vs. 1–2 Litres/day urine' },
      { prompt: 'Basic filtration unit inside each kidney?', answer: 'Nephron (glomerulus + Bowman’s capsule + tubule)' },
      { prompt: 'How does Artificial Kidney differ from a natural kidney?', answer: 'NO reabsorption occurs in haemodialysis!' },
      { prompt: 'Two factors regulating urine volume?', answer: 'Excess water in body & amount of dissolved waste' },
      { prompt: 'Difference between Ureter and Urethra?', answer: 'Ureter: kidney→bladder • Urethra: bladder→outside' },
      { prompt: 'How do unicellular organisms remove waste?', answer: 'Simple diffusion from body surface into surrounding water' }
    ],
    parts: [
      {
        id: 'kidneys-pair',
        label: 'Pair of Kidneys & Excretion Intro',
        shortLabel: 'Kidneys',
        pinX: 38,
        pinY: 30,
        zoomX: 48,
        zoomY: 30,
        scale: 1.7,
        badgeNum: 1,
        accentColor: '#EF4444',
        summary: 'Bean-shaped pair in the abdomen removing harmful nitrogenous metabolic wastes.',
        subComponents: [
          {
            id: 'excretion-def',
            label: 'Excretion Definition & Unicellular Contrast',
            definition: 'The biological process of removing harmful metabolic nitrogenous wastes (like urea and uric acid) from the body.',
            howItWorks: 'Unicellular organisms remove wastes by simple diffusion from their body surface straight into surrounding water. Multicellular humans need specialised excretory organs (kidneys).',
            realLifeExample: 'Renal arteries deliver waste-loaded blood into both kidneys; renal veins return cleaned blood.',
            whatIfFails: 'Toxic nitrogenous wastes accumulate rapidly in blood and endanger life.',
            pageRef: 'SEBA Ch 6 • p. 110'
          }
        ]
      },
      {
        id: 'nephron-closeup',
        label: 'Nephron Unit (Close-Up — Fig 6.14)',
        shortLabel: 'Nephron 6.14',
        pinX: 59,
        pinY: 31,
        zoomX: 50,
        zoomY: 50,
        scale: 1,
        badgeNum: 2,
        accentColor: '#38BDF8',
        summary: 'Swaps to OpenStax Nephron close-up — Glomerulus, 180 L/day filtrate & Selective Reabsorption!',
        swapToView: {
          id: 'nephron-detail',
          label: 'Nephron Filtration Unit (SEBA Fig 6.14)',
          src3d: '/diagrams/st06-nephron-3d.webp',
          srcBook: '/diagrams/st06-nephron-book.webp',
          sourceCredit3d: 'OpenStax Anatomy & Physiology (CC BY 3.0)',
          sourceCreditBook: 'SEBA Class 10 Science, Fig 6.14 (Nephron)',
          width: 950,
          height: 1333
        },
        subComponents: [
          {
            id: 'bowman-filtration',
            label: 'Step 1: Glomerulus & Bowman’s Capsule',
            definition: 'A {{nephron}} has a cluster of thin-walled blood capillaries (glomerulus) inside the cup-shaped {{bowman\'s capsule}}.',
            howItWorks: 'Blood pressure squeezes out water, urea, glucose, amino acids, and salts into the cup as the initial filtrate.',
            realLifeExample: 'Just like pouring tea through a strainer — useful liquid and waste initially drop through together.',
            whatIfFails: 'Blood waste stays unfiltered inside the bloodstream.',
            pageRef: 'SEBA Ch 6 • p. 111'
          },
          {
            id: 'selective-reabsorption',
            label: 'Step 2: Selective Reabsorption (180 L → 1–2 L!)',
            definition: 'Useful substances are recovered along the coiled nephron tubule ({{selective reabsorption}}).',
            howItWorks: 'In a healthy adult, initial filtrate in kidneys is about 180 LITRES daily! Yet excreted urine is only 1 to 2 LITRES a day because glucose, amino acids, salts, and most water are reabsorbed back into blood capillaries.',
            realLifeExample: 'On a hot dry day with less drinking water, kidneys reabsorb more water → dark concentrated urine.',
            whatIfFails: 'SEBA Q: Without reabsorption, vital glucose, amino acids & water would be lost!',
            pageRef: 'SEBA Ch 6 • p. 111 (More to Know)'
          },
          {
            id: 'alveoli-vs-nephron',
            label: 'Alveoli vs. Nephron (SEBA Ex Q13)',
            definition: 'Classic SEBA 3-mark comparison between the lung’s gas unit and the kidney’s filtration unit.',
            howItWorks: 'Both use huge surface areas of thin-walled blood capillaries to keep blood clean!',
            comparisonTable: {
              title: 'Alveoli vs. Nephron (SEBA Ch 6 Ex Q13)',
              headers: ['Feature', 'Alveoli (Lungs)', 'Nephron (Kidneys)'],
              rows: [
                ['Structure', 'Balloon-like air sacs with dense capillaries', 'Cup-shaped Bowman’s capsule + glomerulus + coiled tubule'],
                ['Function', 'Gas exchange: O₂ enters blood, CO₂ exits', 'Filters nitrogenous wastes (urea) & regulates water/salts'],
                ['Reabsorption?', 'No reabsorption step', 'Yes — selective reabsorption of glucose, salts & water']
              ]
            },
            realLifeExample: 'One cleans blood of gas waste (CO₂); the other cleans blood of liquid nitrogenous waste (urea).',
            whatIfFails: 'Always state BOTH structure and function side by side in board answers!',
            pageRef: 'SEBA Ch 6 • p. 113 (Ex Q13)'
          }
        ]
      },
      {
        id: 'dialysis-closeup',
        label: 'Artificial Kidney (Haemodialysis)',
        shortLabel: 'Dialysis',
        pinX: 60,
        pinY: 49,
        zoomX: 50,
        zoomY: 50,
        scale: 1,
        badgeNum: 3,
        accentColor: '#F59E0B',
        summary: 'Swaps to Haemodialysis circuit — how an artificial kidney cleans blood when both kidneys fail.',
        swapToView: {
          id: 'dialysis-detail',
          label: 'Artificial Kidney / Haemodialysis',
          src3d: '/diagrams/st06-dialysis-book.webp',
          srcBook: '/diagrams/st06-dialysis-book.webp',
          sourceCredit3d: 'Wikimedia Commons — Simplified Hemodialysis Circuit (CC BY 3.0)',
          sourceCreditBook: 'Wikimedia Commons — Simplified Hemodialysis Circuit (CC BY 3.0)',
          width: 1000,
          height: 862
        },
        subComponents: [
          {
            id: 'dialysis-compare',
            label: 'How Haemodialysis Works (More to Know)',
            definition: '{{haemodialysis}} purifies blood outside the body using semi-permeable tubes when both kidneys fail from injury, infection, or poor blood flow.',
            howItWorks: 'Patient’s blood flows through tubes bathed in {{dialysing fluid}}. It has the SAME osmotic pressure as blood, EXCEPT it has NO nitrogenous waste — so urea diffuses out into the tank!',
            realLifeExample: 'Clean blood is pumped back into the patient while used dialysing fluid (containing urea & excess salts) drains out.',
            whatIfFails: 'SEBA Trap: Unlike a real kidney, haemodialysis performs NO selective reabsorption!',
            pageRef: 'SEBA Ch 6 • p. 111'
          }
        ]
      },
      {
        id: 'ureter',
        label: 'Ureters (Paired Tubes)',
        shortLabel: 'Ureters',
        pinX: 41,
        pinY: 47,
        zoomX: 48,
        zoomY: 48,
        scale: 1.7,
        badgeNum: 4,
        accentColor: '#10B981',
        summary: 'Connects each kidney directly down into the urinary bladder.',
        subComponents: [
          {
            id: 'ureter-role',
            label: 'Urine Volume Regulation & Transport',
            definition: 'Pair of thin tubes carrying finished urine from both kidneys down to the urinary bladder.',
            howItWorks: 'Volume of urine entering the ureters depends strictly on TWO factors: (1) excess water in body and (2) amount of dissolved waste to be excreted.',
            realLifeExample: 'Drinking lots of water produces pale, larger-volume urine.',
            whatIfFails: 'Do NOT mix up Ureter (kidney → bladder) with Urethra (bladder → outside)!',
            pageRef: 'SEBA Ch 6 • pp. 110–111'
          }
        ]
      },
      {
        id: 'bladder',
        label: 'Urinary Bladder',
        shortLabel: 'Bladder',
        pinX: 47,
        pinY: 62,
        zoomX: 48,
        zoomY: 63,
        scale: 1.85,
        badgeNum: 5,
        accentColor: '#A855F7',
        summary: 'Muscular storage sac under nervous control.',
        subComponents: [
          {
            id: 'bladder-control',
            label: 'Why We Can Control the Urge to Urinate',
            definition: 'Expandable muscular bag storing urine until release.',
            howItWorks: 'Because the urinary bladder is muscular AND under nervous control, we can usually control the urge to urinate until reaching a washroom.',
            realLifeExample: 'As the bladder expands, pressure signals nerves that it is time to pass urine.',
            whatIfFails: 'Damage to bladder nerves causes loss of voluntary urinary control.',
            pageRef: 'SEBA Ch 6 • p. 111'
          }
        ]
      },
      {
        id: 'urethra',
        label: 'Urethra (Exit Passage)',
        shortLabel: 'Urethra',
        pinX: 47,
        pinY: 71,
        zoomX: 48,
        zoomY: 70,
        scale: 1.9,
        badgeNum: 6,
        accentColor: '#22C55E',
        summary: 'Final exit channel from bladder to outside the body.',
        subComponents: [
          {
            id: 'urine-pathway',
            label: 'Exact Urine Exit Order',
            definition: 'Kidneys → Ureters → Urinary Bladder → Urethra.',
            howItWorks: 'Muscular contraction releases stored urine safely outside the body.',
            realLifeExample: 'Always trace all 4 organs in exact arrow order for 2-mark questions.',
            whatIfFails: 'Reversing Ureter and Urethra loses easy board marks!',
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
      label: 'Female Reproductive System (SEBA Fig 8.11)',
      src3d: '/diagrams/st07-repro-female-3d.webp',
      srcBook: '/diagrams/st07-repro-female-book.webp',
      sourceCredit3d: 'Blausen Medical — Female Repro System (CC BY 3.0)',
      sourceCreditBook: 'SEBA Class 10 Science, Fig 8.11 (Female Repro)',
      width: 1000,
      height: 820
    },
    malePrimaryView: {
      id: 'repro-male',
      label: 'Male Reproductive System (SEBA Fig 8.10)',
      src3d: '/diagrams/st07-repro-male-3d.webp',
      srcBook: '/diagrams/st07-repro-male-book.webp',
      sourceCredit3d: 'Wikimedia Commons — Male Repro System (CC BY-SA)',
      sourceCreditBook: 'SEBA Class 10 Science, Fig 8.10 (Male Repro)',
      width: 1042,
      height: 566
    },
    revisionTabs: [
      {
        id: 'repro-female-fig',
        label: 'Female Fig 8.11',
        src: '/diagrams/st07-repro-female-book.webp',
        credit: 'SEBA Class 10 Science, Fig 8.11',
        width: 1000,
        height: 820
      },
      {
        id: 'repro-male-fig',
        label: 'Male Fig 8.10',
        src: '/diagrams/st07-repro-male-book.webp',
        credit: 'SEBA Class 10 Science, Fig 8.10',
        width: 1042,
        height: 566
      }
    ],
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
    recallPrompts: [
      { prompt: 'Where does fertilisation take place in humans?', answer: 'Fallopian tube (Oviduct) — NOT uterus!' },
      { prompt: 'Why are testes located outside the abdomen in scrotum?', answer: 'Sperm formation needs a LOWER temperature than 37°C' },
      { prompt: 'How long does menstruation normally last?', answer: 'About 2 to 8 days' },
      { prompt: 'Does Copper-T protect against STDs?', answer: 'NO — only Condoms help block STDs' },
      { prompt: 'Role of seminal vesicle & prostate gland?', answer: 'Fluid for easier transport + nutrition for sperms' },
      { prompt: 'Name the 3 substances exchanged across Placenta.', answer: 'Glucose, Oxygen (to embryo) & Waste (to mother)' }
    ],
    parts: [
      {
        id: 'puberty-f',
        label: 'Puberty & Sexual Maturation',
        shortLabel: 'Puberty',
        pinX: 30,
        pinY: 16,
        zoomX: 50,
        zoomY: 25,
        scale: 1.3,
        badgeNum: 0,
        accentColor: '#6366F1',
        summary: 'SEBA Ch 8 pp. 136–137: Why puberty starts & changes common to both boys and girls.',
        subComponents: [
          {
            id: 'puberty-changes-f',
            label: 'Puberty Changes & Germ-Cell Design',
            definition: '{{puberty}} begins when general body growth slows down so reproductive tissues can start maturing.',
            howItWorks: 'Common changes in both sexes: thick dark hair in armpits/genital area, thinner hair on legs/arms/face, oily skin & pimples. Girls: breast size increases, nipple skin darkens, menstruation starts. Boys: thick facial hair, voice cracks, occasional erection.',
            realLifeExample: 'Germ cells are specialised: the egg is large & contains food-store; the sperm is tiny & motile with a tail to swim.',
            whatIfFails: 'Board Intext Q3: Why does menstruation occur? → Because an unfertilised egg triggers shedding of the unneeded thick uterine lining.',
            pageRef: 'SEBA Ch 8 • pp. 136–137'
          }
        ]
      },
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
            definition: 'Makes female germ cells (eggs) carrying HALF the chromosomes (23) and {{oestrogen}} hormone.',
            howItWorks: 'At {{puberty}}, one ovary matures and releases one egg per month. Fusing with a 23-chromosome sperm restores 46 chromosomes.',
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
            definition: 'Thin {{fallopian tube}} carrying the released egg from the ovary toward the uterus.',
            howItWorks: 'Sperms swim upward from the vagina through the uterus into the oviduct, fusing with the egg to form a single-celled {{zygote}}.',
            realLifeExample: 'Surgical blocking (tubectomy) stops eggs passing through this tube.',
            whatIfFails: 'SEBA Trap: Never write fertilisation happens in the uterus — it happens in the FALLOPIAN TUBE!',
            pageRef: 'SEBA Ch 8 • p. 138'
          }
        ]
      },
      {
        id: 'uterus',
        label: 'Uterus, Implantation & Menstruation',
        shortLabel: 'Uterus',
        pinX: 49,
        pinY: 28,
        zoomX: 49,
        zoomY: 30,
        scale: 1.85,
        badgeNum: 3,
        accentColor: '#EF4444',
        summary: 'Elastic bag-like organ where embryo implants — or sheds monthly as menstruation.',
        subComponents: [
          {
            id: 'implantation-step',
            label: 'Implantation & Gestation (~9 Months)',
            definition: 'After fertilisation, the {{zygote}} divides into a ball of cells (embryo) and undergoes {{implantation}} into the thick uterine lining.',
            howItWorks: 'The uterus lining thickens richly with blood vessels to nourish the growing embryo for roughly 9 months until rhythmic muscular contractions push the baby out.',
            realLifeExample: 'Embryo grows safely inside the elastic muscular womb.',
            whatIfFails: 'Without a prepared thick lining, the embryo cannot implant.',
            pageRef: 'SEBA Ch 8 • p. 138'
          },
          {
            id: 'menstruation',
            label: 'Menstruation (2–8 Days)',
            definition: 'Monthly breakdown and exit of the thick spongy uterine lining as blood and mucus ({{menstruation}}).',
            howItWorks: 'If the egg is NOT fertilised (it lives ~1 day), the cushion lining is unneeded and sheds for about 2 to 8 days.',
            realLifeExample: 'A normal monthly cycle lasting roughly one week.',
            whatIfFails: 'SEBA Trap: Remember 2 to 8 days (NOT 2–6 days!).',
            pageRef: 'SEBA Ch 8 • p. 138'
          },
          {
            id: 'contraception-f',
            label: '4 Contraceptives, Reasons & Health (Ex Q11)',
            definition: '{{contraception}} prevents unwanted pregnancy; only condoms help block {{stds}}.',
            howItWorks: '1) Condom (mechanical barrier — ONLY STD blocker). 2) Oral pills (hormonal; side effects). 3) {{copper-t}} (IUCD inside uterus; NO STD protection; may irritate uterus). 4) Surgical (blocks oviduct/vas deferens — safe long term, BUT may cause infection if improperly performed).',
            keySteps: [
              'Reason 1: Protect the mother’s physical and mental health from repeated pregnancies.',
              'Reason 2: Prevent unwanted pregnancies.',
              'Reason 3: Family planning & controlling population size.',
              'Reason 4: Prevent transmission of STDs (Bacterial: Gonorrhoea, Syphilis; Viral: Warts, HIV-AIDS) using condoms.'
            ],
            realLifeExample: 'Prenatal sex determination and female foeticide are STRICTLY ILLEGAL and harm the child sex ratio.',
            whatIfFails: 'SEBA Q: Does Copper-T block STDs? → NO! Never confuse IUCD with condoms.',
            pageRef: 'SEBA Ch 8 • pp. 139–140'
          }
        ]
      },
      {
        id: 'placenta-closeup',
        label: 'Placenta & Fetus (Close-Up)',
        shortLabel: 'Placenta',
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
          sourceCreditBook: 'SEBA Class 10 Science, Fig 8.11 (Female Repro)',
          width: 950,
          height: 950
        },
        subComponents: [
          {
            id: 'placenta-function',
            label: 'Placenta (Lifeline Disc)',
            definition: 'Special disc-shaped tissue ({{placenta}}) embedded in the uterine wall connecting embryo to mother.',
            howItWorks: 'Contains villi on the embryo side surrounded by mother’s blood spaces. Passes GLUCOSE & O₂ to the embryo and carries WASTE substances back to the mother.',
            realLifeExample: 'Nourishes the growing baby for ~9 months until rhythmic uterine contractions deliver the child.',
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
            whatIfFails: 'Bacterial (Gonorrhoea, Syphilis) & Viral (Warts, HIV-AIDS) {{stds}} transmit without barrier protection.',
            pageRef: 'SEBA Ch 8 • pp. 138–139'
          }
        ]
      }
    ],
    maleParts: [
      {
        id: 'puberty-m',
        label: 'Puberty & Sexual Maturation',
        shortLabel: 'Puberty',
        pinX: 25,
        pinY: 22,
        zoomX: 48,
        zoomY: 32,
        scale: 1.3,
        badgeNum: 0,
        accentColor: '#6366F1',
        summary: 'SEBA Ch 8 pp. 136–137: Why puberty starts & changes common to both boys and girls.',
        subComponents: [
          {
            id: 'puberty-changes-m',
            label: 'Puberty Changes & Germ-Cell Design',
            definition: '{{puberty}} begins as general body growth slows down so reproductive tissues mature.',
            howItWorks: 'Common changes: thick dark hair in armpits/genital area, thinner hair on legs/arms/face, oily skin & pimples. Boys: thick facial hair, voice begins to crack, occasional enlargement/erection. Girls: breast size increases, nipple skin darkens, menstruation starts.',
            realLifeExample: 'Germ cells differ: sperm is tiny & motile with a tail to swim; egg is large with stored food.',
            whatIfFails: 'Driven by {{testosterone}} in boys and {{oestrogen}} in girls.',
            pageRef: 'SEBA Ch 8 • pp. 136–137'
          }
        ]
      },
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
            definition: 'Testes make male germ cells (sperms) and {{testosterone}} hormone.',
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
            label: 'Transport & Vasectomy Safety',
            definition: 'Muscular {{vas deferens}} carrying sperms upward to meet a tube from the urinary bladder.',
            howItWorks: 'If surgically blocked (vasectomy), sperm transfer stops permanently without removing testes.',
            realLifeExample: 'Safe long-term surgical contraception — BUT can cause infections if performed improperly.',
            whatIfFails: 'Remember: Surgical blocking does NOT protect against {{stds}}!',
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
            definition: 'Two glands pouring fluid into the {{vas deferens}} along the sperm route.',
            howItWorks: '1) Makes transport easier inside a liquid medium. 2) Provides direct nutrition so sperms stay active with their long swimming tail.',
            realLifeExample: 'Sperms are tiny cells made mainly of genetic material + a tail to swim toward the egg.',
            whatIfFails: 'Sperms would dry out, lose energy, and fail to swim to the Fallopian tube.',
            pageRef: 'SEBA Ch 8 • p. 137'
          }
        ]
      },
      {
        id: 'urethra-male',
        label: 'Urethra (Common Passage) & Contraception',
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
            label: 'Urine & Sperm Passage + 4 Reasons for Contraception',
            definition: 'Formed when {{vas deferens}} unites with the tube coming from the urinary bladder.',
            howItWorks: 'Condoms act as a physical barrier preventing sperm and infected STD fluids from entering.',
            keySteps: [
              '1. Protects woman’s physical & mental health from frequent pregnancies.',
              '2. Prevents unwanted pregnancies.',
              '3. Helps family planning & controls population size.',
              '4. Condoms block STDs: Bacterial (Gonorrhoea, Syphilis) & Viral (Warts, HIV-AIDS).'
            ],
            realLifeExample: 'Illegal prenatal sex determination and female foeticide harm the child sex ratio.',
            whatIfFails: 'Without barrier methods, STDs spread easily during unprotected intercourse.',
            pageRef: 'SEBA Ch 8 • pp. 137, 139–140'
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
      label: 'Sex Determination Cross (SEBA Fig 9.6)',
      src3d: '/diagrams/st08-sexdet-book.webp',
      srcBook: '/diagrams/st08-sexdet-book.webp',
      sourceCredit3d: 'SEBA Class 10 Science, Fig 9.6 (Sex Determination)',
      sourceCreditBook: 'SEBA Class 10 Science, Fig 9.6 (Sex Determination)',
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
    recallPrompts: [
      { prompt: 'Total chromosome pairs in a human cell?', answer: '23 pairs (22 matched + 1 sex pair)' },
      { prompt: 'Which parent determines the sex of a child?', answer: 'Father (X-sperm → Girl, Y-sperm → Boy)' },
      { prompt: 'Probability of a boy on the 4th child after 3 daughters?', answer: '50% (each pregnancy is independent!)' },
      { prompt: 'How is sex decided in some reptiles (turtles)?', answer: 'Temperature at which fertilised eggs are kept' },
      { prompt: 'Which animal can change sex during its lifetime?', answer: 'Snails (not genetically determined)' },
      { prompt: 'Which sex chromosome is shorter in humans?', answer: 'Y chromosome (in males)' }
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
            label: 'Why Can Genetic Inheritance Decide Sex?',
            definition: 'Out of 23 pairs (46 total {{sex chromosomes}}), both parents contribute equal gene sets across 22 matched pairs — only the 23rd pair differs!',
            howItWorks: 'Women have a matched XX pair, while men have a mismatched pair (one normal-sized X and one shorter Y). Therefore half of a father’s sperms inherit X and half inherit Y.',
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
            realLifeExample: 'Both girls and boys inherit one X straight from their mother.',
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
            howItWorks: 'Half the sperms carry X, half carry Y; whichever reaches the egg first sets the child’s sex.',
            realLifeExample: 'Just like flipping a fair coin — previous heads never change the next toss.',
            whatIfFails: 'SEBA MCQ trap: Do NOT write 25% or 75% after previous births — always 50%!',
            pageRef: 'SEBA Ch 9 • p. 146'
          }
        ]
      },
      {
        id: 'egg-gamete',
        label: 'Mother’s Gamete & Non-Genetic Exceptions',
        shortLabel: 'Env. vs. Gene',
        pinX: 82,
        pinY: 48,
        zoomX: 78,
        zoomY: 49,
        scale: 1.85,
        badgeNum: 4,
        accentColor: '#F472B6',
        summary: 'Not all species use XX/XY — compare Genetic vs. Environmental sex determination!',
        subComponents: [
          {
            id: 'non-genetic-exceptions',
            label: 'Environmental vs. Genetic Sex Determination',
            definition: 'Some organisms rely on environmental cues instead of {{sex chromosomes}} to decide biological sex.',
            howItWorks: 'In some reptiles (turtles/crocodiles), egg incubation temperature sets sex. In snails, individuals can CHANGE sex during their lifetime!',
            comparisonTable: {
              title: 'Environmental vs. Genetic Sex Determination',
              headers: ['Organism', 'Mechanism', 'Key Fact'],
              rows: [
                ['Reptiles (turtles, etc.)', 'Environmental (temperature)', 'Temperature of fertilised egg decides male or female'],
                ['Snails', 'Environmental / non-genetic', 'Individuals can CHANGE sex during their lifetime'],
                ['Humans', 'Genetic (XX / XY pair)', 'Father’s X-sperm (XX Girl) or Y-sperm (XY Boy), 50/50']
              ]
            },
            realLifeExample: 'Use the interactive simulator right below the diagram to test X vs. Y sperm AND reptile egg temperature!',
            whatIfFails: 'SEBA 2-mark favourite: Always quote BOTH Reptile (temperature) and Snail (changes sex)!',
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
            definition: 'Restores 46 chromosomes (23 pairs) as a {{zygote}} with matched XX sex chromosomes.',
            howItWorks: 'Develops into a female child with equal genetic contribution from both parents.',
            realLifeExample: '50% of all human births statistically.',
            whatIfFails: 'Remember: Write the full textbook cross arrows in 3-mark board answers.',
            pageRef: 'SEBA Ch 9 • p. 146 (Fig 9.6)'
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
            definition: 'Restores 46 chromosomes (23 pairs) as a {{zygote}} with mismatched XY sex chromosomes.',
            howItWorks: 'Triggered strictly when a Y-bearing sperm from the father fertilises the mother’s X-egg.',
            realLifeExample: '50% of all human births statistically.',
            whatIfFails: 'Always underline: "Father’s sperm determines the sex of the child."',
            pageRef: 'SEBA Ch 9 • p. 146 (Fig 9.6)'
          }
        ]
      }
    ]
  }
};
