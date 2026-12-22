export type ServiceId =
  | 'speech-therapy'
  | 'occupational-therapy'
  | 'aba-therapy'
  | 'preschool-program'
  | 'special-school';

export interface ServiceStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface TherapyService {
  id: ServiceId;
  title: string;
  shortDesc: string;
  cardBg: string;
  cardHoverBg: string;
  accentColor: string;
  ageRange: string;
  sessionDuration: string;
  heroImage: string;
  heroImageAlt: string;
  tagline: string;
  overview: string;
  extendedDescription: string;
  highlights: string[];
  whoCanBenefit: string[];
  processSteps: ServiceStep[];
  faqs: ServiceFaq[];
}

export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  graduation: string;
  institution: string;
  experience: string;
  specialization: string;
  languages: string;
  photoUrl: string;
  photoAlt: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  avatarUrl: string;
  avatarAlt: string;
}

export interface WhyChooseItem {
  id: string;
  titleLine1: string;
  titleLine2: string;
  iconKey: 'heart' | 'team' | 'star' | 'home';
  description: string;
}

export const ASSETS = {
  logo: '/assets/aistudio/Logo_2-01_90365d4c.png',
  heroChild: '/src/assets/images/hero_child_blocks_1796124324087.jpg',
  aboutTherapistChild: '/src/assets/images/about_therapist_child_1796124325441.jpg',
  serviceSpeech: '/src/assets/images/service_speech_therapy_1797915328097.jpg',
  serviceAba: '/src/assets/images/service_aba_therapy_1797915329671.jpg',
  serviceSpecialSchool: '/src/assets/images/service_special_school_1797915331939.jpg',
  therapistSpeechLead: '/src/assets/images/therapist_speech_lead_1797915330019.jpg',
  therapistOtLead: '/src/assets/images/therapist_ot_lead_1797915329119.jpg',
  therapistAbaLead: '/src/assets/images/therapist_aba_lead_1797915332267.jpg',
  parent1: '/src/assets/images/parent_avatar_1_1796124326181.jpg',
  parent2: '/src/assets/images/parent_avatar_2_1796124327618.jpg',
  parent3: '/src/assets/images/parent_avatar_3_1796124328791.jpg',
} as const;

export const CONTACT_INFO = {
  phoneDisplay: '01410-999409',
  phoneHref: 'tel:+8801410999409',
  whatsappHref:
    'https://wa.me/8801410999409?text=Hello%20Blooming%20Mind%2C%20I%20would%20like%20to%20inquire%20about%20therapy%20services.',
  email: 'bd.bloomingmind@gmail.com',
  emailHref: 'mailto:bd.bloomingmind@gmail.com',
  location: 'Narayanganj, Bangladesh',
  fullAddress: 'Blooming Mind Therapy & Wellness Center Ltd., Chashara, Narayanganj, Bangladesh',
  hoursWeekday: 'Saturday – Thursday: 9:00 AM – 6:30 PM',
  hoursClosed: 'Friday: Closed',
  copyright: '© 2026 Blooming Mind Therapy & Wellness Center. All rights reserved.',
} as const;

export const THERAPY_SERVICES: TherapyService[] = [
  {
    id: 'speech-therapy',
    title: 'Speech & Language Therapy',
    shortDesc: 'Build better communication skills',
    cardBg: 'bg-[#FDECEF]',
    cardHoverBg: 'hover:bg-[#FCE1E6]',
    accentColor: '#D95B73',
    ageRange: '18 months – 14 years',
    sessionDuration: '45 min individual sessions',
    heroImage: ASSETS.serviceSpeech,
    heroImageAlt: 'Speech therapist working with illustrated animal flashcards alongside a smiling young boy',
    tagline: 'Helping children find their voice with joy, clarity, and confidence.',
    overview:
      'Our certified speech-language pathologists help children express themselves clearly, understand spoken language, and build joyful social communication at home and school.',
    extendedDescription:
      'Every child communicates differently. Whether your child is late to speak their first words, struggles with pronunciation and fluency, or needs support with conversational turn-taking and alternative communication (AAC), we use play-centered, evidence-based speech sessions tailored to their personality.',
    highlights: [
      'Early speech delay and expressive vocabulary building',
      'Articulation, speech clarity, fluency, and oral-motor strengthening',
      'Receptive language comprehension and following multi-step directions',
      'Social communication, eye contact, and pragmatic conversation skills',
      'Parent home-practice coaching and bilingual (Bengali & English) support',
    ],
    whoCanBenefit: [
      'Toddlers and preschoolers with delayed first words or short sentences',
      'Children who struggle to pronounce certain sounds clearly or stutter',
      'Children on the autism spectrum developing functional communication',
      'School-age children facing difficulty expressing thoughts or stories',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Comprehensive Speech Evaluation',
        description:
          'Play-based screening of receptive language, expressive vocabulary, oral-motor skills, and social interaction.',
      },
      {
        step: '02',
        title: 'Personalized Communication Plan',
        description:
          'Clear 12-week goals focused on everyday words, clear pronunciation, and confident interaction with family and peers.',
      },
      {
        step: '03',
        title: 'Playful Sessions & Parent Coaching',
        description:
          'Interactive picture cards, storytelling, and practical daily conversation routines parents can reinforce at home.',
      },
    ],
    faqs: [
      {
        question: 'When should I seek a speech evaluation for my child?',
        answer:
          'If your child is not using single words by 18 months, two-word phrases by age 2, or seems frustrated when trying to be understood, an early screening gives you clarity and gentle next steps.',
      },
      {
        question: 'Can sessions be conducted in Bengali or English?',
        answer:
          'Yes. Our therapists work fluently in both Bengali and English and align sessions with the primary language spoken in your home and school.',
      },
    ],
  },
  {
    id: 'occupational-therapy',
    title: 'Occupational Therapy',
    shortDesc: 'Develop daily living and motor skills',
    cardBg: 'bg-[#E3F7ED]',
    cardHoverBg: 'hover:bg-[#D5F2E4]',
    accentColor: '#1E8A5B',
    ageRange: '2 – 14 years',
    sessionDuration: '45–60 min play-based sessions',
    heroImage: ASSETS.aboutTherapistChild,
    heroImageAlt: 'Occupational therapist gently guiding a laughing young girl with wooden stacking rings and play blocks',
    tagline: 'Empowering everyday independence through purposeful play and sensory balance.',
    overview:
      'Through purposeful play and sensory integration, Occupational Therapy empowers children to master everyday independence, coordination, handwriting, and emotional self-regulation.',
    extendedDescription:
      'For children, "occupation" means playing, learning, dressing, feeding, writing, and exploring the world comfortably. Our pediatric occupational therapists design joyful sensory-motor activities that build hand strength, posture, focus, and calm responses to everyday sounds, textures, and movement.',
    highlights: [
      'Fine motor coordination, pencil grip strength, and handwriting readiness',
      'Sensory processing integration in a calm, child-friendly sensory space',
      'Daily living independence including dressing, feeding, and grooming',
      'Gross motor balance, core posture, and bilateral hand coordination',
      'Classroom attention, visual-motor skills, and self-regulation routines',
    ],
    whoCanBenefit: [
      'Children who find holding pencils, using scissors, or buttoning shirts difficult',
      'Children sensitive to loud sounds, clothing textures, or messy play',
      'Children who seek constant movement or struggle to sit calmly in class',
      'Children needing confidence with feeding, dressing, and daily routines',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Sensory & Motor Profile',
        description:
          'Gentle observation of fine motor grip, balance, sensory responses, and everyday self-care skills.',
      },
      {
        step: '02',
        title: 'Sensory-Smart Therapy Gym',
        description:
          'Structured tactile games, stacking, swings, and craft challenges that feel like joyful play to your child.',
      },
      {
        step: '03',
        title: 'Everyday Routine Carryover',
        description:
          'Simple sensory diets and home activity tips so progress shows up at mealtime, bedtime, and school.',
      },
    ],
    faqs: [
      {
        question: 'How does Occupational Therapy help with school handwriting?',
        answer:
          'We strengthen hand muscles, wrist stability, finger dexterity, and visual-motor coordination through fun games before layering structured letter formation practice.',
      },
      {
        question: 'Do parents observe or join Occupational Therapy sessions?',
        answer:
          'Yes. We regularly invite parents during the closing minutes of each session to demonstrate activities and answer questions about home routines.',
      },
    ],
  },
  {
    id: 'aba-therapy',
    title: 'ABA Therapy',
    shortDesc: 'Encourage positive behaviour & learning',
    cardBg: 'bg-[#E2F2FD]',
    cardHoverBg: 'hover:bg-[#D2EAFB]',
    accentColor: '#1F78B4',
    ageRange: '2 – 12 years',
    sessionDuration: 'Structured 1:1 & small-group blocks',
    heroImage: ASSETS.serviceAba,
    heroImageAlt: 'ABA behavioral therapist encouraging a smiling young girl matching wooden shapes with a visual star schedule',
    tagline: 'Compassionate, positive reinforcement that builds lasting skills and joy.',
    overview:
      'Evidence-based Applied Behavior Analysis tailored with warmth and positive reinforcement to nurture communication, adaptive habits, attention, and joyful learning.',
    extendedDescription:
      'Modern, child-led ABA focuses on understanding why behaviors happen and teaching meaningful communication, coping, and play skills in their place. Our team breaks complex skills into encouraging, achievable steps celebrated with genuine praise and visual clarity.',
    highlights: [
      'Individualized positive behavior support plans (IBSP)',
      'Functional communication training to reduce frustration and meltdowns',
      'Joint attention, play skills, turn-taking, and peer social interaction',
      'Classroom readiness, waiting, and transitioning smoothly between tasks',
      'Data-tracked weekly progress reviews shared transparently with parents',
    ],
    whoCanBenefit: [
      'Children diagnosed with Autism Spectrum Disorder (ASD)',
      'Children experiencing frequent frustration, tantrums, or rigid routines',
      'Children who need gentle structure to follow instructions and engage in play',
      'Families looking for consistent, encouraging behavior strategies at home',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Functional Behavior Assessment',
        description:
          'We observe your child’s strengths, motivators, and triggers to understand how they learn best.',
      },
      {
        step: '02',
        title: 'Individualized Skill Targets',
        description:
          'Tailored goals across communication, social play, waiting, and self-regulation using visual schedules.',
      },
      {
        step: '03',
        title: 'Measurable Weekly Growth',
        description:
          'Consistent tracking and parent coaching workshops ensure skills generalize naturally to home and school.',
      },
    ],
    faqs: [
      {
        question: 'Is your ABA approach rigid or play-based?',
        answer:
          'Our ABA therapy is warm, naturalistic, and assent-based. We follow your child’s interests and pair learning with joyful play and positive encouragement.',
      },
      {
        question: 'How often are progress updates shared?',
        answer:
          'Parents receive brief daily session summaries and a structured milestone review every month with our lead behavioral therapist.',
      },
    ],
  },
  {
    id: 'preschool-program',
    title: 'Preschool Program',
    shortDesc: 'Play, Learn & Prepare for School',
    cardBg: 'bg-[#F3E9FB]',
    cardHoverBg: 'hover:bg-[#E9DAF8]',
    accentColor: '#7546A8',
    ageRange: '2.5 – 5.5 years',
    sessionDuration: 'Morning & midday half-day batches',
    heroImage: ASSETS.heroChild,
    heroImageAlt: 'Cheerful preschool boy resting his chin on his hands behind colorful wooden stacking rings and building blocks',
    tagline: 'An inclusive early-learning foundation built on curiosity, kindness, and readiness.',
    overview:
      'An inclusive early-learning preschool environment blending Montessori-inspired discovery, sensory play, storytelling, and guided peer socialization.',
    extendedDescription:
      'Starting school is a major milestone. Our Preschool Program offers a gentle bridge from home to classroom life—featuring small group sizes, calm visual schedules, creative art and music circles, and quiet guidance from early educators and developmental specialists.',
    highlights: [
      'Small teacher-to-child ratios for attentive, nurturing guidance',
      'Foundational pre-literacy, early numeracy, music, art, and storytelling',
      'Gentle classroom routines that build confidence for mainstream schools',
      'Guided peer play fostering sharing, turn-taking, and friendship skills',
      'Optional integrated therapist check-ins for children who benefit from extra support',
    ],
    whoCanBenefit: [
      'Young children aged 2.5 to 5.5 preparing for kindergarten or primary school',
      'Shy or sensitive learners who thrive best in calm, small-group classrooms',
      'Children transitioning from individual therapy into group learning settings',
      'Families seeking an inclusive, joyful early-childhood community in Narayanganj',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Warm Classroom Visit',
        description:
          'Tour our bright preschool rooms with your child so they feel excited and comfortable before day one.',
      },
      {
        step: '02',
        title: 'Gentle Settling-In Week',
        description:
          'Gradual, supportive orientation designed around your child’s comfort level and separation readiness.',
      },
      {
        step: '03',
        title: 'Joyful Daily Discovery',
        description:
          'Circle time, sensory tables, early phonics, outdoor movement, and regular parent milestone portfolios.',
      },
    ],
    faqs: [
      {
        question: 'What is the student-to-teacher ratio in the Preschool Program?',
        answer:
          'We keep classes intimate with an average ratio of 1 educator per 4–5 children so every child receives warm personal attention.',
      },
      {
        question: 'Can a child attend both Preschool and Speech or OT sessions?',
        answer:
          'Yes! Many families coordinate seamlessly with our onsite therapists so their child’s therapy goals are reinforced inside the preschool classroom.',
      },
    ],
  },
  {
    id: 'special-school',
    title: 'Special School',
    shortDesc: 'Personalized education for every child',
    cardBg: 'bg-[#FEEFD3]',
    cardHoverBg: 'hover:bg-[#FCE5BC]',
    accentColor: '#C47B1B',
    ageRange: '4 – 16 years',
    sessionDuration: 'Full individualized school program',
    heroImage: ASSETS.serviceSpecialSchool,
    heroImageAlt: 'Caring special education teacher guiding three smiling young students with wooden learning puzzles and counting beads',
    tagline: 'Dignified, individualized special education where every learner shines at their own pace.',
    overview:
      'A nurturing, structured special education school where every student learns through an Individualized Education Program (IEP) supported by multidisciplinary therapists.',
    extendedDescription:
      'Every child deserves an education designed around how they think, sense, and grow. At Blooming Mind Special School, dedicated special educators collaborate daily with speech, occupational, and behavioral therapists to blend functional academics, communication, creative arts, and practical life skills.',
    highlights: [
      'Custom Individualized Education Plans (IEPs) reviewed every term',
      'Coordinated academic, speech, occupational, and behavioral support onsite',
      'Functional literacy, numeracy, art, music, and sensory-friendly classrooms',
      'Practical life-skills training nurturing independence and self-confidence',
      'Regular parent-teacher conferences and family empowerment workshops',
    ],
    whoCanBenefit: [
      'Children with autism, Down syndrome, ADHD, or developmental delays',
      'Learners with speech, sensory, or intellectual learning differences',
      'Students who felt overwhelmed in large mainstream classrooms',
      'Families seeking coordinated schooling and therapy under one trusted roof',
    ],
    processSteps: [
      {
        step: '01',
        title: 'Multidisciplinary Intake Assessment',
        description:
          'Educators and therapists evaluate academic readiness, communication, and sensory preferences together.',
      },
      {
        step: '02',
        title: 'Custom IEP Blueprint',
        description:
          'Parents and teachers co-create an Individualized Education Plan with meaningful academic and life-skill goals.',
      },
      {
        step: '03',
        title: 'Integrated Daily Schooling',
        description:
          'Small-group instruction, hands-on tactile learning, integrated therapy sessions, and joyful seasonal showcases.',
      },
    ],
    faqs: [
      {
        question: 'How is an Individualized Education Plan (IEP) created?',
        answer:
          'Our special educators, therapists, and parents collaborate during admission to set realistic, encouraging 6-month goals tailored specifically to your child.',
      },
      {
        question: 'Can students later transition to a mainstream school?',
        answer:
          'When a student builds strong classroom readiness and families wish to transition, we actively prepare them and coordinate smoothly with mainstream schools.',
      },
    ],
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'nusrat-jahan',
    name: 'Nusrat Jahan',
    designation: 'Senior Speech & Language Pathologist',
    graduation: 'B.Sc. in Speech & Language Therapy',
    institution: 'Bangladesh Health Professions Institute (BHPI), University of Dhaka',
    experience: '8+ Years Clinical Experience',
    specialization: 'Early Speech Delay, Autism Communication, Articulation & Bilingual Language Support',
    languages: 'Bengali & English',
    photoUrl: ASSETS.therapistSpeechLead,
    photoAlt: 'Nusrat Jahan, Senior Speech and Language Pathologist',
  },
  {
    id: 'tanvir-ahmed',
    name: 'Tanvir Ahmed',
    designation: 'Senior Occupational Therapist',
    graduation: 'B.Sc. in Occupational Therapy',
    institution: 'Bangladesh Health Professions Institute (BHPI), University of Dhaka',
    experience: '7+ Years Clinical Experience',
    specialization: 'Pediatric Sensory Integration, Fine Motor Development, Handwriting & Daily Living Skills',
    languages: 'Bengali & English',
    photoUrl: ASSETS.therapistOtLead,
    photoAlt: 'Tanvir Ahmed, Senior Occupational Therapist',
  },
  {
    id: 'farhana-yasmin',
    name: 'Farhana Yasmin',
    designation: 'Lead ABA & Child Behavior Therapist',
    graduation: 'M.Sc. in Clinical & Developmental Psychology',
    institution: 'University of Dhaka',
    experience: '6+ Years Clinical Experience',
    specialization: 'Positive Behavior Support (ABA), Autism Early Intervention, Social Skills & Parent Coaching',
    languages: 'Bengali & English',
    photoUrl: ASSETS.therapistAbaLead,
    photoAlt: 'Farhana Yasmin, Lead ABA and Child Behavior Therapist',
  },
];

export const ABOUT_HIGHLIGHTS: string[] = [
  'Expert & Caring Therapists',
  'Individualized Therapy Plans',
  'Child-Friendly Environment',
  'Holistic Development Approach',
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'compassionate-care',
    titleLine1: 'Compassionate',
    titleLine2: 'Care',
    iconKey: 'heart',
    description: 'Every session begins with warmth, patience, and genuine respect for your child.',
  },
  {
    id: 'experienced-professionals',
    titleLine1: 'Experienced',
    titleLine2: 'Professionals',
    iconKey: 'team',
    description: 'Certified therapists and special educators collaborating under one roof.',
  },
  {
    id: 'personalized-plans',
    titleLine1: 'Personalized',
    titleLine2: 'Therapy Plans',
    iconKey: 'star',
    description: 'Tailored developmental milestones built around your child’s unique strengths.',
  },
  {
    id: 'supportive-environment',
    titleLine1: 'Supportive',
    titleLine2: 'Environment',
    iconKey: 'home',
    description: 'Bright, sensory-friendly rooms designed to feel safe and inviting.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'parent-1',
    quote:
      '“Blooming Mind has made a huge difference in my child’s communication and confidence. The therapists are truly caring and professional.”',
    author: '— Parent of a 5-year-old',
    avatarUrl: ASSETS.parent1,
    avatarAlt: 'Smiling mother of a 5-year-old child',
  },
  {
    id: 'parent-2',
    quote:
      '“Within four months of Occupational and ABA therapy, our son began dressing himself and eagerly joining group play. Every therapist treats him like family.”',
    author: '— Father of a 6-year-old',
    avatarUrl: ASSETS.parent2,
    avatarAlt: 'Smiling father of a 6-year-old child',
  },
  {
    id: 'parent-3',
    quote:
      '“The Preschool Program gave my daughter the gentle structure she needed to speak up and make friends. Walking into Blooming Mind feels like stepping into a second home.”',
    author: '— Mother of a 4-year-old',
    avatarUrl: ASSETS.parent3,
    avatarAlt: 'Smiling mother of a 4-year-old child',
  },
];

export const STORY_STEPS = [
  {
    step: '01',
    title: 'Warm Developmental Assessment',
    description:
      'We begin by listening closely to your family’s goals and observing your child through relaxed, play-based evaluation.',
  },
  {
    step: '02',
    title: 'Personalized Growth Roadmap',
    description:
      'Our multidisciplinary team crafts an individualized plan combining speech, occupational, ABA, or educational milestones.',
  },
  {
    step: '03',
    title: 'Joyful Evidence-Based Sessions',
    description:
      'Children thrive when therapy feels like play—using colorful tactile tools, sensory spaces, and gentle encouragement.',
  },
  {
    step: '04',
    title: 'Partnering With Parents',
    description:
      'We share practical home activities and celebrate every milestone together so progress continues beyond the clinic.',
  },
];
