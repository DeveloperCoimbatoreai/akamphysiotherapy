export type BodyRegion = "neck" | "shoulder" | "back" | "hip" | "knee" | "chest";

export type AnatomicalMode =
  | "hero"
  | "story"
  | "services-hero"
  | "msk"
  | "ortho"
  | "neuro"
  | "cardio"
  | "geriatric"
  | "fitness";

export const BRAND = {
  name: "AKAM Physiotherapy Centre",
  shortName: "AKAM",
  location:
    "14/67 LIC Colony, 3rd Street, Kurichi Industrial Estate, Coimbatore - 641021.",
  city: "Kurichi Industrial Estate, Coimbatore",
  phoneDisplay: "9488505059",
  phoneHref: "tel:9488505059",
  secondaryPhoneDisplay: "9487720977",
  secondaryPhoneHref: "tel:9487720977",
  whatsappNumber: "919488505059",
  tagline: "Healing Starts At Home. Healing Starts At AKAM.",
  heroSupporting:
    "At AKAM Physiotherapy, we listen to your full story, find the real root cause of your pain, and help you move towards a better life through Functional Rehabilitation.",
  philosophy: "Fix Appointment → Fix Problem → Fit Better Life",
  philosophyUpper: "FIX APPOINTMENT → FIX PROBLEM → FIT BETTER LIFE",
  storyChain: "We Listen → We Find → We Explain → We Make You Fit For Life.",
  combinedDoctorsStatement:
    "Together, 5+ Years of Experience in Listening, Treating & Making People Fit For Life.",
} as const;

export interface BodyRegionInfo {
  id: BodyRegion;
  label: string;
  focusTitle: string;
  description: string;
  relatedServiceSlug: string;
}

export const BODY_REGIONS: BodyRegionInfo[] = [
  {
    id: "neck",
    label: "Neck",
    focusTitle: "Cervical & Upper Posture",
    description:
      "Evaluating cervical stiffness, screen-posture strain, and radiating tension to restore pain-free head and shoulder movement.",
    relatedServiceSlug: "msk-pain-relief",
  },
  {
    id: "shoulder",
    label: "Shoulder",
    focusTitle: "Shoulder Joint & Rotator Mobility",
    description:
      "Targeted assessment of overhead reach, scapular control, and soft-tissue mobility for everyday lifting and dressing.",
    relatedServiceSlug: "msk-pain-relief",
  },
  {
    id: "back",
    label: "Back",
    focusTitle: "Lumbar Spine & Sciatica Relief",
    description:
      "Root-cause mechanical evaluation of sitting posture, spinal load, and nerve irritation so you can sit, bend, and walk comfortably.",
    relatedServiceSlug: "msk-pain-relief",
  },
  {
    id: "hip",
    label: "Hip",
    focusTitle: "Pelvic Stability & Gait Control",
    description:
      "Restoring balanced hip mobility, weight transfer, and post-surgical strength for confident walking and stair climbing.",
    relatedServiceSlug: "ortho-rehab",
  },
  {
    id: "knee",
    label: "Knee",
    focusTitle: "Knee Alignment & Load Support",
    description:
      "Progressive joint protection, muscle balance, and functional knee rehabilitation after injury, arthritis, or replacement.",
    relatedServiceSlug: "ortho-rehab",
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  quote: string;
  description: string;
  image: string;
  imageAlt: string;
  focusRegion: BodyRegion;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "INITIAL EVALUATION",
    quote: "We Listen, Find Out The Root Cause And We Clarify It To You.",
    description:
      "Every appointment begins with an unhurried conversation. We listen to your full pain history, evaluate how your joints and muscles move together, and explain the underlying cause in clear, everyday language.",
    image: "/images/clinic-consultation.jpg",
    imageAlt:
      "Physiotherapist listening attentively to a patient during an initial root-cause evaluation at AKAM Physiotherapy Centre",
    focusRegion: "back",
  },
  {
    number: "02",
    title: "PERSONALISED ONE ON ONE SESSION",
    quote: "A Treatment Approach Is Selected, Exclusively For Your Condition.",
    description:
      "You receive dedicated one-on-one clinical attention. Rather than a generic routine, hands-on therapy and guided movement techniques are tailored specifically to your body's presentation.",
    image: "/images/rehab-exercise.jpg",
    imageAlt:
      "One-on-one physiotherapy treatment session focused on personalised joint and muscle care",
    focusRegion: "shoulder",
  },
  {
    number: "03",
    title: "CUSTOMISED EXERCISE PRESCRIPTION",
    quote:
      "No Same Exercise For Everyone. Your Pain Is Different, So Your Exercise Should Be Different.",
    description:
      "Your daily routine, age, and recovery pace shape your exercise plan. Every movement is demonstrated, adjusted to your comfort, and easy to continue safely at home.",
    image: "/images/fitness-posture.svg",
    imageAlt:
      "Customised therapeutic exercise prescription setup in a sunlit physiotherapy studio",
    focusRegion: "knee",
  },
  {
    number: "04",
    title: "FUNCTIONAL REHABILITATION",
    quote:
      "Pain Relief Is Not Enough. We Help You To Move Again, Work Again And Live Again.",
    description:
      "Our goal goes beyond temporary symptom relief. We rebuild strength, coordination, and confidence so you return smoothly to walking, working, and living normally.",
    image: "/images/story-better-life.svg",
    imageAlt:
      "Patient walking confidently outdoors after completing functional rehabilitation",
    focusRegion: "hip",
  },
];

export interface ServiceItem {
  number: string;
  slug: string;
  title: string;
  tagline?: string;
  shortDescription: string;
  conditions: string[];
  visualDirection: string;
  image: string;
  imageAlt: string;
  modelMode: AnatomicalMode;
  highlightRegion: BodyRegion;
  whatToExpect: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    slug: "msk-pain-relief",
    title: "MSK PAIN RELIEF",
    shortDescription:
      "Focused root-cause assessment and hands-on musculoskeletal physiotherapy to relieve persistent joint, spine, and nerve-related pain.",
    conditions: [
      "Back Pain",
      "Neck Pain",
      "Shoulder Pain",
      "Knee Pain",
      "Sciatica",
      "Joint Pain",
    ],
    visualDirection:
      "A human anatomical model highlighting the neck, shoulder, back and knee.",
    image: "/images/service-01-msk.jpg",
    imageAlt:
      "Musculoskeletal pain assessment addressing neck, shoulder, back, and knee discomfort",
    modelMode: "msk",
    highlightRegion: "back",
    whatToExpect: [
      "Detailed movement and posture screening to locate the mechanical driver of pain.",
      "Clear explanation of why the discomfort occurs during sitting, standing, or sleeping.",
      "Targeted manual therapy paired with gentle home-friendly mobility drills.",
    ],
  },
  {
    number: "02",
    slug: "ortho-rehab",
    title: "ORTHO REHAB",
    shortDescription:
      "Structured orthopaedic recovery to restore range of motion, joint stability, and safe weight-bearing after fractures, surgeries, or sports injuries.",
    conditions: [
      "After Fracture",
      "After Surgery",
      "Knee / Hip Replacement",
      "Sports Injury",
    ],
    visualDirection:
      "A rehabilitation model demonstrating joint mobility and recovery exercises.",
    image: "/images/service-02-ortho.jpg",
    imageAlt:
      "Orthopaedic rehabilitation session restoring joint mobility and recovery strength",
    modelMode: "ortho",
    highlightRegion: "knee",
    whatToExpect: [
      "Stage-by-stage recovery pacing aligned with orthopaedic healing timelines.",
      "Safe restoration of joint bending, straightening, and muscle activation.",
      "Guided progression back to stairs, walking, work, and recreational movement.",
    ],
  },
  {
    number: "03",
    slug: "neuro-rehab",
    title: "NEURO REHAB",
    shortDescription:
      "Patient, encouraging neurological rehabilitation focused on balance, coordination, muscle control, and independence in daily activities.",
    conditions: [
      "Stroke Rehab",
      "Parkinson's Care",
      "Balance Problem",
      "Nerve Pain / Weakness",
    ],
    visualDirection:
      "A human movement model demonstrating balance, coordination and functional movement.",
    image: "/images/service-03-neuro.jpg",
    imageAlt:
      "Neurological rehabilitation care supporting balance, coordination, and functional independence",
    modelMode: "neuro",
    highlightRegion: "hip",
    whatToExpect: [
      "Task-oriented movement retraining for transfers, standing balance, and gait.",
      "Calm, repeatable coordination exercises tailored to the patient's energy levels.",
      "Practical guidance for family caregivers to support safe daily movement at home.",
    ],
  },
  {
    number: "04",
    slug: "cardio-pulmonary-rehab",
    title: "CARDIO PULMONARY REHAB",
    shortDescription:
      "Guided breathing retraining and paced stamina building for patients recovering breathlessness, endurance, and daily energy.",
    conditions: [
      "Breathing Difficulty",
      "Post-COVID Recovery",
      "Heart Care Rehab",
      "Low Stamina",
    ],
    visualDirection:
      "A clean anatomical respiratory or chest model with subtle breathing animation.",
    image: "/images/service-04-cardio-v2.jpg",
    imageAlt:
      "Cardio pulmonary rehabilitation focused on breathing efficiency and steady daily stamina",
    modelMode: "cardio",
    highlightRegion: "chest",
    whatToExpect: [
      "Diaphragmatic breathing mechanics and chest expansion techniques.",
      "Carefully monitored, gradual endurance building without overwhelming fatigue.",
      "Energy conservation strategies for comfortable daily routines at home.",
    ],
  },
  {
    number: "05",
    slug: "pediatric-care",
    title: "PEDIATRIC CARE",
    tagline: "Healthy Movement Starts Young.",
    shortDescription:
      "At AKAM Physiotherapy, we understand that every child grows and moves at their own pace. Early assessment and intervention play a key role in building strong posture, movement, and confidence.",
    conditions: [
      "Delayed Developmental Milestones",
      "Posture Problems",
      "Flat Foot",
      "Developmental Support",
      "Balance & Coordination Issues",
      "Sports Injuries in Children",
    ],
    visualDirection:
      "Play-based pediatric physiotherapy supporting posture, balance, and confident movement.",
    image: "/images/service-05-pediatric.jpg",
    imageAlt:
      "Pediatric physiotherapy supporting healthy childhood posture, balance, and movement",
    modelMode: "geriatric",
    highlightRegion: "knee",
    whatToExpect: [
      "Detailed Assessment",
      "Play-Based Therapy",
      "Fun & Engaging Exercises",
      "Parent Guidance & Home Program",
    ],
  },
  {
    number: "06",
    slug: "sports-fitness-specialist",
    title: "SPORTS & FITNESS SPECIALIST",
    tagline: "Not Just Pain-Free. Stay Fit For Life.",
    shortDescription:
      "Whether you are recovering from a sports injury or working towards better fitness, the right training makes all the difference. At AKAM, we focus on safe recovery, strength, and long-term performance.",
    conditions: [
      "Sports Injury Rehabilitation",
      "Return To Play Training",
      "Strength & Flexibility Training",
      "Posture Correction",
      "Injury Prevention",
      "General Body Fitness",
    ],
    visualDirection:
      "A realistic human movement model demonstrating stretching, posture and strength exercises.",
    image: "/images/service-06-fitness.jpg",
    imageAlt:
      "Sports injury rehabilitation, return-to-play training, and general body fitness coaching",
    modelMode: "fitness",
    highlightRegion: "shoulder",
    whatToExpect: [
      "Root Cause Analysis",
      "Personalised Training Plan",
      "Strength + Mobility Training",
      "Safe Return To Sport",
    ],
  },
  {
    number: "07",
    slug: "geriatric-care",
    title: "GERIATRIC CARE",
    tagline: "Age Is Just A Number. Movement Is Life.",
    shortDescription:
      "Respectful, confidence-building physiotherapy tailored for senior citizens to reduce joint stiffness, prevent falls, and preserve everyday independence.",
    conditions: [
      "Elderly Care",
      "Joint Pain",
      "Balance & Falls Prevention",
      "Walking Training",
      "Independence For Senior Citizens",
    ],
    visualDirection:
      "An elderly person walking confidently with supportive physiotherapy guidance.",
    image: "/images/service-05-geriatric.jpg",
    imageAlt:
      "Senior citizen walking steadily with supportive physiotherapy guidance in a bright clinic",
    modelMode: "geriatric",
    highlightRegion: "knee",
    whatToExpect: [
      "Gentle joint comfort care paired with practical standing and walking practice.",
      "Balance confidence drills designed to lower everyday fall risk at home.",
      "Respectful, unhurried sessions that honour each senior's pace and dignity.",
    ],
  },
];

export interface DoctorProfile {
  id: string;
  name: string;
  initials: string;
  title: string;
  experience: string;
  quote: string;
  expertise: string[];
  summary: string;
  photoSrc?: string;
}

export const DOCTORS: DoctorProfile[] = [
  {
    id: "dr-vc-agathian",
    name: "Dr. V.C. Agathian PT",
    initials: "VCA",
    title: "Pain Relief & Rehab Specialist",
    experience: "5+ Years Experience",
    quote:
      "Known as a Great Listener & Great Communicator. He gives you clarity, not confusion.",
    expertise: [
      "Geriatric Care",
      "Sports & Fitness Specialist",
      "Pediatric Care",
    ],
    summary:
      "Dr. V.C. Agathian PT takes the time to hear every detail of what you are experiencing, translates complex physical findings into clear everyday explanations, and builds practical functional recovery and lifelong fitness plans.",
    photoSrc: "/images/doctor-agathian.jpg",
  },
  {
    id: "dr-karthika-moorthy",
    name: "Dr. Karthika Moorthy PT",
    initials: "KM",
    title: "MSK Pain Relief Specialist",
    experience: "5+ Years Experience",
    quote: "She believes Healing Starts At Home.",
    expertise: [
      "Cardio Pulmonary Rehabilitation",
      "Orthopaedic Rehabilitation",
      "Neurological Rehabilitation",
    ],
    summary:
      "Dr. Karthika Moorthy PT combines attentive musculoskeletal care with deep clinical focus across orthopaedic, neurological, and cardio pulmonary rehabilitation—empowering patients to carry recovery smoothly into their home routines.",
    photoSrc: "/images/doctor-karthika.jpg",
  },
];

export interface EditorialArticle {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
  keyTakeaways: string[];
}

export const EDITORIAL_ARTICLES: EditorialArticle[] = [
  {
    slug: "understanding-your-pain",
    category: "Pain Education",
    title: "Understanding Your Pain",
    excerpt:
      "Why pain often shows up far from its mechanical origin, and how calm listening helps make sense of what your body is signalling.",
    readTime: "3 min read",
    image: "/images/story-pain.jpg",
    imageAlt: "Adult reflecting on everyday back and shoulder stiffness at home",
    paragraphs: [
      "Pain is a protective signal, not a personal failing. Many people visit a physiotherapy clinic after weeks or months of trying to wait out stiffness in the neck, lower back, or knee—often worried because no one has explained why everyday tasks suddenly feel harder.",
      "At AKAM Physiotherapy Centre, understanding begins by listening to how your day actually looks: how long you sit, how you lift, how well you sleep, and which movements bring relief or discomfort.",
      "When you understand what is happening in simple words, anxiety drops and recovery becomes a steady, collaborative step forward rather than guesswork.",
    ],
    keyTakeaways: [
      "Pain signals deserve calm, clear explanation rather than confusion.",
      "Daily habits, posture, and movement load often interact across multiple joints.",
      "Clarity gives you confidence in every stage of rehabilitation.",
    ],
  },
  {
    slug: "why-root-cause-evaluation-matters",
    category: "Clinical Approach",
    title: "Why Root Cause Evaluation Matters",
    excerpt:
      "Short-term relief fades when the underlying movement pattern stays unchanged. Discovering the root cause protects long-term comfort.",
    readTime: "3 min read",
    image: "/images/clinic-consultation.jpg",
    imageAlt: "Initial physiotherapy consultation and movement evaluation",
    paragraphs: [
      "A sore knee or stiff shoulder is frequently compensating for weakness or restricted motion elsewhere. Focusing only on the painful spot may calm symptoms briefly, only for the same discomfort to return once normal work resumes.",
      "A structured initial evaluation looks at joint mobility, muscle balance, posture, and functional habits together. By identifying the primary mechanical driver, treatment becomes targeted and efficient.",
      "Once the root cause is clear, both the physiotherapist and the patient know exactly why each session and home exercise is chosen.",
    ],
    keyTakeaways: [
      "Pain location and root cause are not always the same spot.",
      "Targeted one-on-one evaluation saves time and avoids generic routines.",
      "Clear diagnosis in everyday language builds lasting self-care.",
    ],
  },
  {
    slug: "importance-of-personalised-exercises",
    category: "Movement Care",
    title: "The Importance of Personalised Exercises",
    excerpt:
      "No two people carry pain the same way. Why customised exercise prescription matters more than generic printed sheets.",
    readTime: "3 min read",
    image: "/images/rehab-exercise.jpg",
    imageAlt: "Physiotherapist guiding a patient through a customised exercise",
    paragraphs: [
      "Two people can both experience back pain or knee stiffness for completely different reasons. Giving everyone the exact same exercise list ignores body mechanics, age, daily responsibilities, and current recovery tolerance.",
      "Personalised exercise prescription adapts range, pace, and resistance to your current capacity—and evolves step by step as your movement improves.",
      "Because exercises are chosen specifically for your routine, they feel achievable at home, where consistent healing truly takes root.",
    ],
    keyTakeaways: [
      "Your pain is different, so your exercise should be different.",
      "Exercises should match your daily home and work demands.",
      "Small, well-chosen movements practiced consistently outperform generic routines.",
    ],
  },
  {
    slug: "functional-rehabilitation-explained",
    category: "Rehabilitation",
    title: "Functional Rehabilitation Explained",
    excerpt:
      "Moving beyond temporary pain relief so you can walk, sit, climb stairs, work, and live your normal life with confidence.",
    readTime: "4 min read",
    image: "/images/service-02-ortho.jpg",
    imageAlt: "Functional rehabilitation session rebuilding strength and confident movement",
    paragraphs: [
      "Feeling less pain while resting is an encouraging first milestone, but real recovery means trusting your body during real life—getting out of a chair, working a full day, carrying groceries, or going for a morning walk.",
      "Functional rehabilitation bridges the gap between symptom relief and everyday independence. It trains strength, balance, and coordination in patterns that mirror how you actually move.",
      "This is the heart of AKAM's philosophy: Fix Appointment → Fix Problem → Fit Better Life.",
    ],
    keyTakeaways: [
      "Pain relief is the beginning, not the finish line.",
      "Rehab trains real-world movements like walking, sitting, and lifting safely.",
      "Confidence in movement supports a full return to everyday living.",
    ],
  },
  {
    slug: "staying-active-as-you-age",
    category: "Geriatric Care",
    title: "Staying Active As You Age",
    excerpt:
      "Age is just a number—movement is life. How gentle balance, joint care, and walking training support independence for seniors.",
    readTime: "3 min read",
    image: "/images/geriatric-care.jpg",
    imageAlt: "Senior citizen walking confidently during supportive physiotherapy",
    paragraphs: [
      "Stiffness or fear of falling can slowly cause older adults to shrink their daily world. Yet joints and muscles respond positively to gentle, respectful movement at every age.",
      "Guided geriatric physiotherapy focuses on comfortable joint mobility, steady walking posture, and practical balance habits that keep seniors confident inside and outside the home.",
      "With patient one-on-one encouragement, staying active becomes safe, dignified, and deeply rewarding.",
    ],
    keyTakeaways: [
      "Guided movement helps preserve independence and confidence.",
      "Balance and walking training lower everyday fall anxiety.",
      "Care is always paced respectfully around comfort and safety.",
    ],
  },
  {
    slug: "movement-strength-better-living",
    category: "General Fitness",
    title: "Movement, Strength & Better Living",
    excerpt:
      "Staying fit for life means nurturing posture, flexibility, and strength before small aches become lasting limitations.",
    readTime: "3 min read",
    image: "/images/service-06-fitness.jpg",
    imageAlt: "Physiotherapy posture alignment and strength coaching session",
    paragraphs: [
      "Physiotherapy is not only for moments of acute pain or post-surgical recovery. Guided general body fitness helps bridge clinical care and sustainable everyday vitality.",
      "By checking posture alignment, joint flexibility, and core stability early, you build resilience against desk strain, repetitive work fatigue, and preventable injuries.",
      "Staying pain-free is wonderful—staying fit for life is even better.",
    ],
    keyTakeaways: [
      "Proactive posture and strength habits reduce future strain.",
      "Clinically guided fitness respects your joints and recovery history.",
      "Consistent movement supports long-term energy and comfort.",
    ],
  },
];

export const FOUR_STORY_SCENES = [
  {
    id: "stage-pain",
    step: "01",
    label: "Pain",
    heading: "When everyday movement starts feeling heavy.",
    description:
      "Simple tasks—turning your neck, rising from a chair, climbing stairs, or sitting through work—quietly become tiring when discomfort goes unexplained.",
    image: "/images/story-pain.jpg",
    imageAlt: "Person experiencing everyday back and shoulder discomfort at home",
    progressStart: 0,
    progressEnd: 0.25,
    region: "back" as BodyRegion,
  },
  {
    id: "stage-understanding",
    step: "02",
    label: "Understanding",
    heading: "We listen first and pinpoint the real root cause.",
    description:
      "Through calm one-on-one evaluation, we map how your spine, joints, and muscles interact—and explain what we find in simple, clear words.",
    image: "/images/clinic-consultation.jpg",
    imageAlt: "Physiotherapist explaining root-cause evaluation to patient",
    progressStart: 0.25,
    progressEnd: 0.5,
    region: "neck" as BodyRegion,
  },
  {
    id: "stage-rehabilitation",
    step: "03",
    label: "Rehabilitation",
    heading: "Personalised movement tailored exclusively to your body.",
    description:
      "No copy-paste exercises. One-on-one sessions and customised exercise prescriptions gently restore joint mobility, alignment, and muscular control.",
    image: "/images/rehab-exercise.jpg",
    imageAlt: "Personalised rehabilitation exercise with physiotherapist guidance",
    progressStart: 0.5,
    progressEnd: 0.75,
    region: "shoulder" as BodyRegion,
  },
  {
    id: "stage-better-life",
    step: "04",
    label: "Better Life",
    heading: "Walk, work, and live your normal life again.",
    description:
      "Functional rehabilitation builds lasting confidence and strength so healing continues at home—fitting you for a steadier, freer life.",
    image: "/images/story-better-life.svg",
    imageAlt: "Person walking confidently and stretching freely in morning light",
    progressStart: 0.75,
    progressEnd: 1.0,
    region: "knee" as BodyRegion,
  },
];
