export type PublicationStatus =
  | 'published'
  | 'presented'
  | 'accepted'
  | 'proposal_accepted'
  | 'proposal_approved'
  | 'under_review'
  | 'in_progress';

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  year: number;
  venue: string;
  category: 'journal' | 'conference_proceeding' | 'conference_presentation' | 'book_chapter' | 'manuscript';
  doi?: string;
  url?: string;
  status: PublicationStatus;
  award?: string;
  abstract?: string;
  keywords?: string[];
  certificateImage?: string;
  certificateAlt?: string;
}

export interface ResearchProject {
  id: string;
  title: string;
  shortTag: string;
  theme: 'ai_scaffolding' | 'self_regulated_learning' | 'programming_education' | 'instructional_design';
  problem: string;
  methodology: string;
  contribution: string;
  relatedPublication?: string;
  doi?: string;
  link?: string;
  statusLabel: string;
  keyInsights: string[];
}

export type AwardCategory =
  | 'individual_award'
  | 'team_achievement'
  | 'academic_distinction'
  | 'grant_scholarship'
  | 'fellowship'
  | 'nomination';

export interface Award {
  id: string;
  title: string;
  organization: string;
  year: string;
  category: AwardCategory;
  categoryLabel: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
  featured?: boolean;
  teamMembers?: string;
}

export interface LeadershipRole {
  id: string;
  title: string;
  organization: string;
  period: string;
  category: 'association' | 'editorial' | 'university' | 'community';
  description: string;
  elected?: boolean;
  featured?: boolean;
}

export interface CertificateRecord {
  id: string;
  title: string;
  organization: string;
  date: string;
  sectionLabel: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  optional?: boolean;
}

export interface TeachingCourse {
  id: string;
  courseTitle: string;
  role: string;
  institution: string;
  period: string;
  description: string;
  audience: string;
  innovations: string[];
}

export interface InstructionalArtifact {
  id: string;
  title: string;
  type: string;
  technologies: string[];
  description: string;
  pedagogicalFocus: string;
  evidence: string;
}

// ----------------------------------------------------
// RESEARCH THEMES
// ----------------------------------------------------
export const RESEARCH_THEMES = [
  {
    id: 'ai_scaffolding',
    title: 'AI Learning Companions & Adaptive Scaffolding',
    shortDesc: 'Designing context-sensitive LLM chatbots and minimalist scaffolding that support inquiry without short-circuiting cognitive struggle.',
    bulletPoints: [
      'Theory-informed prompting architectures for calibrated learner assistance',
      'Evaluation of automated vs. human feedback on student motivation',
      'Systematic review and design principles for assistive AI in special education'
    ]
  },
  {
    id: 'self_regulated_learning',
    title: 'Self-Regulated Learning & Metacognition',
    shortDesc: 'Investigating how learners monitor, evaluate, and regulate their cognitive processes when interacting with generative AI and interactive systems.',
    bulletPoints: [
      'Comparative tracking of metacognitive behaviors in design versus debugging tasks',
      'Behavioral, perceived, and reflective evidence in chatbot-mediated programming',
      'Fine-grained interaction analytics (click paths, time-on-task, and help-seeking loops)'
    ]
  },
  {
    id: 'programming_education',
    title: 'AI-Supported Programming & Computational Thinking',
    shortDesc: 'Uncovering debugging patterns, obstacle resolution, and performance indicators in introductory and block-based programming environments.',
    bulletPoints: [
      'Empirical analysis of debugging strategies and their impact on block-based learning',
      'Predictive modeling connecting troubleshooting behaviors to assignment success',
      'Integrating Open Educational Resources (OER) to expand equitable computing literacy'
    ]
  },
  {
    id: 'instructional_design',
    title: 'Instructional Design & Topic Modeling in EdTech',
    shortDesc: 'Developing minimalist, research-grounded instructional multimedia, educational game frameworks, and computational literature syntheses.',
    bulletPoints: [
      'Frameworks for instructionally effective AI-assisted educational game design',
      'Distinct topic modeling syntheses using LDA (AERA) and NMF (SERA)',
      'Designing accessible online pathways and social presence for diverse learner populations'
    ]
  }
];

// ----------------------------------------------------
// FEATURED RESEARCH PROJECTS (AERA LDA & SERA NMF strictly separated)
// ----------------------------------------------------
export const RESEARCH_PROJECTS: ResearchProject[] = [
  {
    id: 'proj-debugging-strategies-bbp',
    title: 'Impact of Debugging Strategies on Student Learning Performance in Block-Based Programming',
    shortTag: 'Computational Thinking',
    theme: 'programming_education',
    problem: 'Novice programmers in block-based environments frequently encounter trial-and-error spirals, obscuring which concrete troubleshooting actions genuinely advance conceptual mastery.',
    methodology: 'Quasi-experimental study tracking student navigation logs, error identification cycles, and assignment benchmarks to map debugging strategy effectiveness in computing coursework.',
    contribution: 'Published in The Journal of Applied Instructional Design; establishes empirical evidence showing systematic debugging techniques directly predict higher computational problem-solving performance.',
    relatedPublication: 'Askarnia (2026). The Journal of Applied Instructional Design.',
    doi: '10.59668/2579.26932',
    link: 'https://doi.org/10.59668/2579.26932',
    statusLabel: 'Published Journal Article',
    keyInsights: [
      'Differentiates trial-and-error versus hypothesis-driven debugging behaviors',
      'Directly informs the instructional design of computational thinking modules',
      'Published in The Journal of Applied Instructional Design'
    ]
  },
  {
    id: 'proj-ai-scaffolding-programming',
    title: 'AI-Supported Scaffolding and Self-Regulated Learning in Programming: Design vs. Debugging Tasks',
    shortTag: 'Generative AI & Metacognition',
    theme: 'ai_scaffolding',
    problem: 'Generative AI tools frequently produce complete code solutions directly, risking the circumvention of productive struggle needed for deep algorithmic problem-solving.',
    methodology: 'Empirical comparative study analyzing behavioral log data, help-seeking frequency, and learner self-regulation across structured program design versus debugging tasks in an undergraduate computing setting.',
    contribution: 'Working manuscript posted on SSRN (in progress); delineates how scaffolded conversational prompts foster metacognitive monitoring across design and debugging workflows.',
    relatedPublication: 'Askarnia, Cheon, & Park (2026). SSRN Working Paper (In Progress).',
    doi: '10.2139/ssrn.7269178',
    link: 'https://doi.org/10.2139/ssrn.7269178',
    statusLabel: 'In Progress · SSRN Preprint',
    keyInsights: [
      'Differentiates scaffolding needs during code construction vs. error diagnosis',
      'Examines how contextual prompt constraints prevent cognitive offloading',
      'Tracks self-regulated learning patterns in AI-augmented programming'
    ]
  },
  {
    id: 'proj-aera-lda-aied',
    title: 'Identifying Research Trends and Themes in Artificial Intelligence in Education: An LDA Topic Modeling Study',
    shortTag: 'AERA 2026 · LDA Synthesis',
    theme: 'instructional_design',
    problem: 'The rapid expansion of artificial intelligence in education literature requires systematic computational synthesis to clarify evolving themes and methodological gaps.',
    methodology: 'Unsupervised Latent Dirichlet Allocation (LDA) topic modeling conducted across educational technology and AI in Education scholarship.',
    contribution: 'Published in the Proceedings of the 2026 AERA Annual Meeting and recognized with the AERA Top-Ranked Student Proposal Recognition (Division C – SIG-IT, 2026).',
    relatedPublication: 'Askarnia, Cheon, & Inan (2026). Proceedings of the 2026 AERA Annual Meeting.',
    doi: '10.3102/2282504',
    link: 'https://doi.org/10.3102/2282504',
    statusLabel: 'Published Proceeding · AERA Recognition',
    keyInsights: [
      'Applies Latent Dirichlet Allocation (LDA) to map macro-level research trends in AIEd',
      'Identifies gaps between algorithmic development and pedagogical validation',
      'Honored with AERA Division C – SIG-IT Top-Ranked Student Proposal Recognition'
    ]
  },
  {
    id: 'proj-sera-nmf-aied',
    title: 'Exploring Research Themes in Artificial Intelligence Education Using Non-Negative Matrix Factorization',
    shortTag: 'SERA 2026 · NMF Synthesis',
    theme: 'instructional_design',
    problem: 'Distinct matrix factorization models capture different semantic structures in educational AI literature than probabilistic topic models, necessitating dedicated NMF analysis.',
    methodology: 'Computational text mining using Non-Negative Matrix Factorization (NMF) to extract coherent, non-overlapping thematic structures in AI education scholarship.',
    contribution: 'Presented at the 2026 SERA Annual Meeting in New Orleans and awarded the SERA Outstanding Graduate Student Paper Award (2026).',
    relatedPublication: 'Askarnia, Cheon, Abbaszadeh, Huang, & Mukombe (2026). SERA Annual Meeting.',
    statusLabel: 'Presented · SERA Paper Award',
    keyInsights: [
      'Applies Non-Negative Matrix Factorization (NMF) as a distinct analytical approach from LDA',
      'Produces sharp thematic factor decomposition across AI education literature',
      'Recipient of the 2026 SERA Outstanding Graduate Student Paper Award'
    ]
  }
];

// ----------------------------------------------------
// PUBLICATIONS & SCHOLARLY WORKS (Complete & Accurately Status-Tagged)
// ----------------------------------------------------
export const PUBLICATIONS: Publication[] = [
  // Journal Articles & Book Chapters & Working Manuscripts
  {
    id: 'pub-jaid-2026',
    title: 'Impact of Debugging Strategies on Student Learning Performance in Block-Based Programming',
    authors: ['Askarnia, M.'],
    year: 2026,
    venue: 'The Journal of Applied Instructional Design',
    category: 'journal',
    status: 'published',
    doi: '10.59668/2579.26932',
    url: 'https://doi.org/10.59668/2579.26932',
    abstract: 'Investigates how distinct debugging workflows and strategies implemented by undergraduate learners influence computational problem-solving and task performance in block-based programming environments.',
    keywords: ['Debugging Strategies', 'Block-Based Programming', 'Instructional Design', 'Performance Modeling']
  },
  {
    id: 'pub-aera-open-2026',
    title: 'Reframing School Attendance Research: A Non-Negative Matrix Factorization Analysis of Deficit and Strengths-Based Discourses',
    authors: ['Askarnia, M.', 'et al.'],
    year: 2026,
    venue: 'Reframing School Attendance: Moving Quickly Toward Positive, Strengths-Based Approaches, AERA Open',
    category: 'journal',
    status: 'proposal_accepted',
    abstract: 'Employs Non-Negative Matrix Factorization (NMF) to interrogate shifting deficit versus strengths-based discourses in school attendance scholarship.',
    keywords: ['Non-Negative Matrix Factorization', 'Text Mining', 'Attendance Research', 'AERA Open']
  },
  {
    id: 'pub-book-chap-2026',
    title: 'Designing AI-Enhanced Online Programming Modules in Higher Education: A Scaffold-Based Development Framework',
    authors: ['Askarnia, M.'],
    year: 2026,
    venue: 'Exploring Effective Online Teaching and Learning (EdTech Books)',
    category: 'book_chapter',
    status: 'proposal_approved',
    abstract: 'Proposes a minimalist, scaffold-based instructional design framework for integrating AI-supported feedback into online higher education programming courses.',
    keywords: ['EdTech Books', 'Online Course Development', 'AI Scaffolding', 'Higher Education']
  },
  {
    id: 'pub-ssrn-2026',
    title: 'AI-Supported Scaffolding and Self-Regulated Learning in Programming: A Comparison of Design and Debugging Tasks',
    authors: ['Askarnia, M.', 'Cheon, J.', 'Park, E.'],
    year: 2026,
    venue: 'SSRN Working Paper Series',
    category: 'manuscript',
    status: 'in_progress',
    doi: '10.2139/ssrn.7269178',
    url: 'https://doi.org/10.2139/ssrn.7269178',
    abstract: 'Examines the interplay between AI-generated scaffolding prompts and students’ self-regulated learning strategies across creative design and programmatic debugging tasks.',
    keywords: ['AI Scaffolding', 'Self-Regulated Learning', 'Metacognition', 'Programming Education']
  },
  {
    id: 'pub-ms-metacog-2027',
    title: "Regulation, knowledge, and experience: Differentiating high- and low-performing students' metacognition in programming assignments",
    authors: ['Askarnia, M.', 'Cheon, J.', 'Park, E.'],
    year: 2027,
    venue: 'Manuscript in Preparation',
    category: 'manuscript',
    status: 'in_progress',
    abstract: 'Investigates how metacognitive regulation, prior knowledge, and programming experience distinguish high- and low-performing undergraduate learners.',
    keywords: ['Metacognition', 'Self-Regulated Learning', 'Programming Assignments']
  },
  {
    id: 'pub-ms-perceptual-2027',
    title: 'Operationalizing Perceptual-Attentional Principles for AI-Generated Instructional Scenes',
    authors: ['Raeiszadeh Oskouei, P.', 'Askarnia, M.', 'Cheon, J.'],
    year: 2027,
    venue: 'Manuscript in Preparation',
    category: 'manuscript',
    status: 'in_progress',
    abstract: 'Translates perceptual and attentional design principles into systematic guidelines for generating clear, low-cognitive-load AI instructional visuals.',
    keywords: ['Visual Attention', 'Instructional Media', 'Generative AI']
  },

  // Published Conference Proceedings
  {
    id: 'pub-aera-proc-2026',
    title: 'Identifying Research Trends and Themes in Artificial Intelligence in Education: A Topic Modeling Approach',
    authors: ['Askarnia, M.', 'Cheon, J.', 'Inan, F.'],
    year: 2026,
    venue: 'Proceedings of the 2026 AERA Annual Meeting, American Educational Research Association',
    category: 'conference_proceeding',
    status: 'published',
    doi: '10.3102/2282504',
    url: 'https://doi.org/10.3102/2282504',
    award: 'AERA Top-Ranked Student Proposal Recognition (Division C – SIG-IT)',
    abstract: 'Synthesizes thematic shifts across educational AI literature using Latent Dirichlet Allocation (LDA) topic modeling to identify pedagogical gaps and trajectories.',
    keywords: ['Artificial Intelligence in Education', 'Topic Modeling', 'LDA', 'AERA']
  },
  {
    id: 'pub-site-proc-2025-debug',
    title: 'Analyzing Debugging Patterns Using an AI-Generated Debugging Framework in Block-Based Programming',
    authors: ['Askarnia, M.', 'et al.'],
    year: 2025,
    venue: 'In R. Jake Cohen (Ed.), Proceedings of Society for Information Technology & Teacher Education International Conference (pp. 9–14). Orlando, FL, USA',
    category: 'conference_proceeding',
    status: 'published',
    abstract: 'Presents an empirical framework capturing how AI scaffolding supports novice programmers in identifying and repairing logic flaws in block-based code.',
    keywords: ['SITE Conference', 'Debugging Framework', 'Block-Based Code', 'AI in Teacher Education']
  },
  {
    id: 'pub-site-proc-2025-graphic',
    title: 'Presenting Timing Effects of Graphic Organizer on Second Language Learners’ Retention and Transfer',
    authors: ['Askarnia, M.', 'et al.'],
    year: 2025,
    venue: 'In R. Jake Cohen (Ed.), Proceedings of Society for Information Technology & Teacher Education International Conference (pp. 1109–1113). Orlando, FL, USA',
    category: 'conference_proceeding',
    status: 'published',
    abstract: 'Evaluates cognitive load and instructional timing effects (pre-task vs. post-task) of graphic organizers on second-language retention and transfer.',
    keywords: ['Cognitive Load', 'Graphic Organizers', 'Multimedia Learning', 'Retention & Transfer']
  },

  // 2027 Conference Proposals & Presentations
  {
    id: 'pub-iafor-2027-art',
    title: 'Redefining the Role of Art Educators in the Age of Generative AI: Toward an Integrated Conceptual Framework',
    authors: ['Ramezani, M.', 'Askarnia, M.'],
    year: 2027,
    venue: 'IAFOR International Conference on Arts & Humanities (IICAH2027), Hawaii, United States',
    category: 'conference_presentation',
    status: 'accepted',
    abstract: 'Proposes an integrated conceptual framework for art educators navigating generative AI tools in studio and design pedagogy.',
    keywords: ['Generative AI', 'Art Education', 'Conceptual Framework', 'IICAH2027']
  },
  {
    id: 'pub-iafor-2027-creativity',
    title: 'Framing the future of creativity after ChatGPT: AI narratives in global art and design education',
    authors: ['Askarnia, M.', 'et al.'],
    year: 2027,
    venue: 'The IAFOR International Conference on Arts & Humanities (IICAH2027), Hawaii, USA',
    category: 'conference_presentation',
    status: 'accepted',
    abstract: 'Examines emerging global narratives on creativity and authorship in post-ChatGPT art and design education.',
    keywords: ['Creativity', 'Art & Design Education', 'Generative AI', 'IICAH2027']
  },
  {
    id: 'pub-sera-2027-feedback-quality',
    title: 'Educational Quality of AI-Generated Feedback in Undergraduate Programming: Patterns Across Tasks and Student Performance',
    authors: ['Askarnia, M.', 'et al.'],
    year: 2027,
    venue: 'Southwest Educational Research Association (SERA) Conference, San Antonio, TX, USA',
    category: 'conference_presentation',
    status: 'accepted',
    abstract: 'Analyzes the pedagogical quality of AI-generated feedback across programming tasks and how feedback attributes relate to student performance.',
    keywords: ['AI Feedback', 'Programming Education', 'SERA 2027']
  },
  {
    id: 'pub-sera-2027-motivation',
    title: 'Automated vs. Human Feedback: Effects on Students’ Motivation in Online Learning Environments',
    authors: ['Askarnia, M.', 'et al.'],
    year: 2027,
    venue: 'Southwest Educational Research Association (SERA) Conference, San Antonio, TX, USA',
    category: 'conference_presentation',
    status: 'accepted',
    abstract: 'Compares automated feedback and instructor feedback in terms of learner motivation and engagement in online courses.',
    keywords: ['Automated Feedback', 'Motivation', 'Online Learning', 'SERA 2027']
  },
  {
    id: 'pub-sera-2027-preservice',
    title: 'Preservice Teachers’ Readiness to Use Generative AI for Formative Feedback: A Cross-Sectional Survey Study',
    authors: ['Askarnia, M.', 'et al.'],
    year: 2027,
    venue: 'Southwest Educational Research Association (SERA) Conference, San Antonio, TX, USA',
    category: 'conference_presentation',
    status: 'accepted',
    abstract: 'Examines preservice teachers’ readiness, confidence, and perceived barriers in adopting generative AI for formative feedback.',
    keywords: ['Preservice Teachers', 'Generative AI', 'Formative Feedback', 'SERA 2027']
  },
  {
    id: 'pub-aera-2027-feedback',
    title: 'Educationally valuable AI-generated feedback: A theory-informed framework from an undergraduate programming course',
    authors: ['Askarnia, M.', 'Abbaszadeh, A.', 'Cheon, J.'],
    year: 2027,
    venue: 'American Educational Research Association (AERA) 2027 Annual Meeting',
    category: 'conference_presentation',
    status: 'under_review',
    abstract: 'Develops a theory-informed framework defining what makes AI-generated feedback educationally valuable in introductory computing.',
    keywords: ['AI Feedback', 'Theoretical Framework', 'AERA 2027']
  },
  {
    id: 'pub-aera-2027-games',
    title: 'What makes AI-generated educational games instructionally effective? Developing a framework for AI-assisted educational game design',
    authors: ['Askarnia, M.', 'Thapa, B.', 'Cheon, J.'],
    year: 2027,
    venue: 'American Educational Research Association (AERA) 2027 Annual Meeting',
    category: 'conference_presentation',
    status: 'under_review',
    abstract: 'Proposes an instructional effectiveness framework for designing and evaluating AI-assisted educational games.',
    keywords: ['Educational Games', 'AI-Assisted Design', 'AERA 2027']
  },

  // 2026 Conference Presentations & In-Progress Papers
  {
    id: 'pub-aect-2026-gamified',
    title: 'Evaluating Large Language Models as Gamified Instructional Design Assistants in K–12 Education',
    authors: ['Askarnia, M.', 'et al.'],
    year: 2026,
    venue: 'Association for Educational Communications and Technology (AECT) International Convention, Chicago, IL, USA',
    category: 'conference_presentation',
    status: 'in_progress',
    abstract: 'Evaluates how large language models function as design assistants for gamified K–12 learning activities.',
    keywords: ['LLMs', 'Gamification', 'K-12 Education', 'AECT 2026']
  },
  {
    id: 'pub-aect-2026-roi-math',
    title: 'ROI Mathematics Software: District-Level Insights from Teacher Feedback in Southern U.S. Schools',
    authors: ['Askarnia, M.', 'et al.'],
    year: 2026,
    venue: 'Association for Educational Communications and Technology (AECT) International Convention, Chicago, IL, USA',
    category: 'conference_presentation',
    status: 'in_progress',
    abstract: 'Synthesizes district-level teacher feedback regarding instructional value and return on investment of mathematics software.',
    keywords: ['Educational Software', 'ROI', 'Mathematics Education', 'AECT 2026']
  },
  {
    id: 'pub-aect-2026-predict',
    title: 'Predicting Student Performance from Debugging Strategies in Block-Based Programming Environments',
    authors: ['Askarnia, M.'],
    year: 2026,
    venue: 'Association for Educational Communications and Technology (AECT) International Convention, Chicago, IL, USA',
    category: 'conference_presentation',
    status: 'presented',
    abstract: 'Demonstrates predictive modeling connecting learner debugging behaviors and time-allocation metrics directly to assignment performance.',
    keywords: ['AECT 2026', 'Performance Prediction', 'Block-Based Code', 'Learning Analytics']
  },
  {
    id: 'pub-aect-2026-srl',
    title: 'Examining Self-Regulated Learning in Chatbot-Supported Programming: Behavioral, Perceived, and Reflective Evidence',
    authors: ['Askarnia, M.', 'Cheon, J.'],
    year: 2026,
    venue: 'Association for Educational Communications and Technology (AECT) International Convention, Chicago, IL, USA',
    category: 'conference_presentation',
    status: 'presented',
    abstract: 'Presents triangulated behavioral, perceived, and reflective evidence measuring how chatbot agents support self-regulated learning in programming.',
    keywords: ['AECT 2026', 'Self-Regulated Learning', 'Chatbots', 'Learning Analytics']
  },
  {
    id: 'pub-aect-2026-special-needs',
    title: 'Building Bridges to Social Presence: Enhancing Retention for Students with Special Needs in Online Learning Environments',
    authors: ['Askarnia, M.', 'et al.'],
    year: 2026,
    venue: 'Association for Educational Communications and Technology (AECT) International Convention, Chicago, IL, USA',
    category: 'conference_presentation',
    status: 'presented',
    abstract: 'Examines instructional interventions designed to strengthen social presence and retention for students with special needs in online courses.',
    keywords: ['AECT 2026', 'Social Presence', 'Special Education', 'Online Accessibility']
  },
  {
    id: 'pub-site-2026-art-forms',
    title: 'Learning Structures in AI-Integrated Visual Art Forms: Creative Engagement Patterns',
    authors: ['Askarnia, M.', 'et al.'],
    year: 2026,
    venue: 'Society for Information Technology & Teacher Education (SITE) International Conference, Philadelphia, PA, USA',
    category: 'conference_presentation',
    status: 'presented',
    abstract: 'Analyzes creative engagement patterns and learning structures when generative AI tools are integrated into visual art workflows.',
    keywords: ['SITE 2026', 'Visual Arts', 'AI Integration']
  },
  {
    id: 'pub-site-2026-chatbot',
    title: 'Chatbot-Supported Scaffolding in Block-Based Programming: Usage Patterns, Perceived Support, and Learning Performance',
    authors: ['Askarnia, M.'],
    year: 2026,
    venue: 'Society for Information Technology & Teacher Education (SITE) International Conference, Philadelphia, PA, USA',
    category: 'conference_presentation',
    status: 'presented',
    abstract: 'Evaluates learner interaction frequencies with embedded chatbot assistants and relationships with perceived support and assignment performance.',
    keywords: ['SITE 2026', 'Chatbot Scaffolding', 'Block-Based Programming']
  },
  {
    id: 'pub-site-2026-twitter',
    title: 'Learning Discourse in the Digital Public Sphere: A Decade of Pedagogical Communication from Elite U.S. Art Colleges on Twitter/X',
    authors: ['Askarnia, M.', 'et al.'],
    year: 2026,
    venue: 'Society for Information Technology & Teacher Education (SITE) International Conference, Philadelphia, PA, USA',
    category: 'conference_presentation',
    status: 'presented',
    abstract: 'Investigates ten years of public pedagogical communication and institutional discourse from U.S. art colleges.',
    keywords: ['SITE 2026', 'Digital Discourse', 'Art Education']
  },
  {
    id: 'pub-site-2026-assistive',
    title: 'AI-Enhanced Assistive Technologies for Students with Disabilities: A Systematic Review of Types, Barriers, and Design Principles',
    authors: ['Askarnia, M.', 'et al.'],
    year: 2026,
    venue: 'Society for Information Technology & Teacher Education (SITE) International Conference, Philadelphia, PA, USA',
    category: 'conference_presentation',
    status: 'presented',
    abstract: 'A systematic review classifying AI-enhanced assistive technologies, identifying implementation barriers and universal design principles.',
    keywords: ['SITE 2026', 'Assistive Technology', 'Accessibility', 'Systematic Review']
  },
  {
    id: 'pub-sera-2026-nmf',
    title: 'Exploring Research Themes in Artificial Intelligence Education Using Non-Negative Matrix Factorization',
    authors: ['Askarnia, M.', 'Cheon, J.', 'Abbaszadeh, A.', 'Huang, M.', 'Mukombe, C.'],
    year: 2026,
    venue: 'Southwest Educational Research Association (SERA) Conference, New Orleans, LA, USA',
    category: 'conference_presentation',
    status: 'presented',
    award: 'Outstanding Graduate Student Paper Award',
    abstract: 'Applies Non-Negative Matrix Factorization (NMF) to uncover latent research themes across artificial intelligence in education scholarship.',
    keywords: ['SERA Award', 'Non-Negative Matrix Factorization', 'AI Education']
  },
  {
    id: 'pub-sera-2026-roi',
    title: 'Defining the Characteristics of High-ROI Mathematics Software: Insights from Teacher Feedback in Southern U.S. Districts',
    authors: ['Askarnia, M.', 'et al.'],
    year: 2026,
    venue: 'Southwest Educational Research Association (SERA) Conference, New Orleans, LA, USA',
    category: 'conference_presentation',
    status: 'presented',
    abstract: 'Identifies educator-reported characteristics associated with high instructional return on investment in district mathematics software.',
    keywords: ['SERA 2026', 'Mathematics Software', 'Teacher Feedback']
  },
  {
    id: 'pub-aera-2026-lda-pres',
    title: 'Identifying Research Trends and Themes in Artificial Intelligence in Education: A Topic Modeling Approach',
    authors: ['Askarnia, M.', 'Cheon, J.', 'Inan, F.'],
    year: 2026,
    venue: 'American Educational Research Association (AERA) Conference, Los Angeles, CA, USA',
    category: 'conference_presentation',
    status: 'presented',
    doi: '10.3102/2282504',
    url: 'https://doi.org/10.3102/2282504',
    award: 'Top-Ranked Student Proposal Recognition (AERA Division C – SIG-IT)',
    abstract: 'Presents an LDA topic modeling analysis mapping research trends and thematic evolution across AI in education scholarship.',
    keywords: ['AERA 2026', 'LDA', 'Topic Modeling', 'AI in Education']
  },
  {
    id: 'pub-aera-2026-organizer',
    title: 'Optimizing Graphic Organizers for L2 Learning: Effects of Timing and Interactivity',
    authors: ['Askarnia, M.', 'et al.'],
    year: 2026,
    venue: 'American Educational Research Association (AERA) Conference, Los Angeles, CA, USA',
    category: 'conference_presentation',
    status: 'presented',
    abstract: 'Investigates experimental outcomes regarding how interactive versus static graphic organizers positioned before or after instruction affect second-language learning.',
    keywords: ['AERA 2026', 'Cognitive Load', 'Second Language Acquisition', 'Interactivity']
  },
  {
    id: 'pub-egso-2026-conf',
    title: 'Education Graduate Student Organization Annual Conference Presentation',
    authors: ['Askarnia, M.'],
    year: 2026,
    venue: 'Education Graduate Student Organization (EGSO) Annual Conference, Texas Tech University (March 6, 2026)',
    category: 'conference_presentation',
    status: 'presented',
    abstract: 'Conference presentation examining AI-enhanced instructional design and self-regulated learning at the Texas Tech University College of Education annual graduate conference.',
    keywords: ['EGSO Conference 2026', 'Texas Tech University', 'Instructional Technology'],
    certificateImage: '/assets/portfolio/pres-egso-2026.jpg',
    certificateAlt: 'Certificate of Presentation awarded to Masoud Askarnia for presenting at the Education Graduate Student Organization Annual Conference 2026 on March 6, 2026'
  },

  // 2025 & 2024 Conference Presentations
  {
    id: 'pub-aect-2025-debug',
    title: 'The Impact of Debugging Strategies on Student Learning Performance in Block-Based Programming',
    authors: ['Askarnia, M.'],
    year: 2025,
    venue: 'Association for Educational Communications and Technology (AECT) Conference, Las Vegas, NV, USA',
    category: 'conference_presentation',
    status: 'presented',
    abstract: 'Empirical study examining cognitive stumbling blocks and troubleshooting habits among undergraduate students learning block-based programming.',
    keywords: ['AECT 2025', 'Computational Thinking', 'Debugging', 'Visual Programming']
  },
  {
    id: 'pub-aect-2024-challenges',
    title: 'Exploring the Challenges, Difficulties, and Struggles Faced by Undergraduate Students in Block-Based Programming',
    authors: ['Askarnia, M.'],
    year: 2024,
    venue: 'Association for Educational Communications and Technology (AECT) Conference, Kansas City, MO, USA (October 19–23, 2024)',
    category: 'conference_presentation',
    status: 'presented',
    abstract: 'Explores recurring conceptual difficulties and debugging bottlenecks experienced by undergraduate novices in block-based programming.',
    keywords: ['AECT 2024', 'Block-Based Programming', 'Novice Programmers']
  },
  {
    id: 'pub-sera-2024-organizers',
    title: 'The Effects of Different Graphic Organizers on EFL Online Learning',
    authors: ['Askarnia, M.', 'et al.'],
    year: 2024,
    venue: 'Southwest Educational Research Association (SERA) Conference, Dallas, TX, USA',
    category: 'conference_presentation',
    status: 'presented',
    abstract: 'Evaluates how different visual graphic organizer structures influence comprehension and retention in online English as a Foreign Language (EFL) instruction.',
    keywords: ['SERA 2024', 'Graphic Organizers', 'EFL Online Learning']
  },
  {
    id: 'pub-sera-2024-self-efficacy',
    title: 'Investigating How the Interest of Subject Matter, the Self-Efficacy of Subject Matter, and the Control of Learning Process are Related to Learning Performance in a Block-Based Programming Course',
    authors: ['Askarnia, M.'],
    year: 2024,
    venue: 'Southwest Educational Research Association (SERA) Conference, Dallas, TX, USA',
    category: 'conference_presentation',
    status: 'presented',
    abstract: 'Examines relationships among subject-matter interest, self-efficacy, perceived control of learning, and student performance in block-based computing.',
    keywords: ['SERA 2024', 'Self-Efficacy', 'Block-Based Programming']
  }
];

// ----------------------------------------------------
// FEATURED HONORS & RECOGNITION (WITH PHOTOGRAPHS)
// ----------------------------------------------------
export const FEATURED_AWARDS: Award[] = [
  {
    id: 'award-aect-delt-2026',
    title: 'Graduate Emerging Learning Technology Award',
    organization: 'Association for Educational Communications and Technology (AECT), Division of Emerging Learning Technologies',
    year: '2026',
    category: 'individual_award',
    categoryLabel: 'Individual Award',
    description: 'Recognizes outstanding graduate student design and scholarship for "Designing Dual AI Chatbot Support for Programming Design and Debugging: A Design Case in an Undergraduate Programming Course."',
    imageSrc: '/assets/portfolio/award-aect-delt-2026.jpg',
    imageAlt: 'Engraved AECT Division of Emerging Learning Technologies plaque for the 2026 Graduate Emerging Learning Technology Award presented to Masoud Askarnia',
    featured: true
  },
  {
    id: 'award-sera-paper-2026',
    title: 'Outstanding Graduate Student Paper Award',
    organization: 'Southwest Educational Research Association (SERA)',
    year: '2026',
    category: 'individual_award',
    categoryLabel: 'Individual Award · Lead Author',
    description: 'Awarded to lead author Masoud Askarnia and co-authors for "Exploring Research Themes in Artificial Intelligence Education Using Non-Negative Matrix Factorization" at the 2026 SERA Annual Meeting.',
    imageSrc: '/assets/portfolio/award-sera-paper-2026.jpg',
    imageAlt: 'Official Southwest Educational Research Association certificate for the 2026 Outstanding Graduate Student Paper Award presented to Masoud Askarnia and co-authors',
    featured: true
  },
  {
    id: 'award-team-wayv-2026',
    title: 'AECT Design & Development Competition Finalist (Top 3)',
    organization: 'Association for Educational Communications and Technology (AECT) · Team WAYV',
    year: '2026',
    category: 'team_achievement',
    categoryLabel: 'Team Achievement',
    teamMembers: 'Team WAYV: Masoud Askarnia (Texas Tech University) & Blessed Mhungu (University at Buffalo); Mentor: Paula Marcelle',
    description: 'Selected among the top three national finalists in the 2026 AECT Design & Development Competition for excellence in instructional design, innovation, collaboration, and professional practice.',
    imageSrc: '/assets/portfolio/award-team-wayv-2026.jpg',
    imageAlt: '2026 AECT Design & Development Competition Finalist Certificate of Recognition presented to Team WAYV (Masoud Askarnia and Blessed Mhungu)',
    featured: true
  },
  {
    id: 'award-phi-kappa-phi-2026',
    title: 'Phi Kappa Phi Honor Society',
    organization: 'Texas Tech University Chapter',
    year: '2026',
    category: 'academic_distinction',
    categoryLabel: 'Academic Distinction',
    description: 'Elected to membership in The Honor Society of Phi Kappa Phi by the Texas Tech University chapter in recognition of superior academic standing across all disciplines.',
    imageSrc: '/assets/portfolio/award-phi-kappa-phi-2026.jpg',
    imageAlt: 'Official membership certificate for The Honor Society of Phi Kappa Phi, Texas Tech University Chapter, awarded to Masoud Askarnia on April 2, 2026',
    featured: true
  },
  {
    id: 'award-gsrs-2026',
    title: 'Graduate Student Research Support Award',
    organization: 'Texas Tech University Graduate School',
    year: '2025–2026',
    category: 'grant_scholarship',
    categoryLabel: 'Research Award',
    description: 'Competitive institutional Graduate School award supporting doctoral research execution, experimental instrumentation, and data collection.',
    imageSrc: '/assets/portfolio/award-gsrs-2026.jpg',
    imageAlt: 'Texas Tech University Graduate School 2025–2026 certificate recognizing Masoud Askarnia as a Graduate Student Research Support Award Recipient',
    featured: true
  },
  {
    id: 'award-helen-hodges-2026',
    title: 'Helen Hodges Educational Charitable Trust Scholarship',
    organization: 'Helen Hodges Educational Charitable Trust · Texas Tech University',
    year: '2025–2026',
    category: 'grant_scholarship',
    categoryLabel: 'Scholarship',
    description: 'Competitive merit scholarship honoring distinguished academic performance and educational research trajectory.',
    imageSrc: '/assets/portfolio/award-helen-hodges-2026.jpg',
    imageAlt: 'Helen Hodges Educational Charitable Trust 2025–2026 Scholarship Recipient certificate honoring Masoud Askarnia',
    featured: true
  }
];

export const ADDITIONAL_HONORS: Award[] = [
  {
    id: 'award-aect-cochran-2026',
    title: 'Cochran Leadership Intern',
    organization: 'AECT Leadership Internship Program & AECT Foundation',
    year: '2026',
    category: 'fellowship',
    categoryLabel: 'National Fellowship',
    description: 'Selected for the competitive AECT Cochran Leadership Internship Program providing executive leadership development and association governance engagement.'
  },
  {
    id: 'award-aera-sig-it-2026',
    title: 'AERA Graduate Student Top-Ranked Proposal Recognition',
    organization: 'American Educational Research Association (AERA) Division C – SIG Instructional Technology',
    year: '2026',
    category: 'academic_distinction',
    categoryLabel: 'Academic Distinction',
    description: 'Recognized among the top-ranked graduate student proposals accepted through double-blind peer review for the 2026 AERA Annual Meeting (LDA topic modeling study).'
  },
  {
    id: 'award-teaching-fellow-2026',
    title: 'Teaching Effectiveness and Career Enhancement (TEACH) Fellow',
    organization: 'Texas Tech University Teaching, Learning, and Professional Development Center (TLPDC)',
    year: '2026–2027',
    category: 'fellowship',
    categoryLabel: 'Teaching Fellowship',
    description: 'Year-long competitive teaching fellowship focused on instructional observation, student feedback synthesis, and evidence-based pedagogical refinement.'
  },
  {
    id: 'award-oer-grant-2026',
    title: 'Open Educational Resources (OER) Adoption Incentive Grant',
    organization: 'Texas Tech University Libraries',
    year: '2026',
    category: 'grant_scholarship',
    categoryLabel: 'Institutional Grant',
    description: 'Competitive grant supporting a two-year instructional redesign integrating zero-cost Open Educational Resources and AI literacy modules in undergraduate computing.'
  },
  {
    id: 'award-teaching-nominee-2026',
    title: 'Nominee, Helen Devitt Jones Excellence in Graduate Teaching Award',
    organization: 'Texas Tech University',
    year: '2026',
    category: 'nomination',
    categoryLabel: 'Nomination',
    description: 'University-level nomination recognizing graduate instructors demonstrating sustained instructional impact and pedagogical innovation.'
  },
  {
    id: 'award-cobb-scholarship-2024',
    title: 'David and Gaylan Cobb Endowed Scholarship',
    organization: 'Texas Tech University College of Education',
    year: '2024',
    category: 'grant_scholarship',
    categoryLabel: 'Endowed Scholarship',
    description: 'Endowment scholarship awarded in recognition of scholarly promise and contributions in educational technology.'
  }
];

// ----------------------------------------------------
// LEADERSHIP & SCHOLARLY SERVICE
// ----------------------------------------------------
export const LEADERSHIP_ROLES: LeadershipRole[] = [
  {
    id: 'lead-aera-liaison',
    title: 'AERA Campus Liaison',
    organization: 'American Educational Research Association (AERA) Graduate Student Council (GSC)',
    period: '2026–2027',
    category: 'association',
    description: 'Serves as Texas Tech University campus representative connecting graduate scholars to national AERA initiatives, division resources, and professional development networks.',
    elected: false,
    featured: true
  },
  {
    id: 'lead-aect-mentoring',
    title: 'Professional Development and Mentoring Coordinator',
    organization: 'Association for Educational Communications and Technology (AECT) Graduate Student Assembly (GSA)',
    period: '2026–Present',
    category: 'association',
    description: 'Elected national officer designing mentoring pipelines, professional webinars, and peer networks for graduate students across the international association.',
    elected: true,
    featured: true
  },
  {
    id: 'lead-sera-council',
    title: 'Graduate Student Council Member (TTU Representative)',
    organization: 'Southwest Educational Research Association (SERA)',
    period: '2026–Present',
    category: 'association',
    description: 'Elected regional representative advocating for graduate student research programming and collaborative workshops across the Southwest region.',
    elected: true,
    featured: true
  },
  {
    id: 'lead-aect-delt-rep',
    title: 'GSA Board Representative, Division of Emerging Learning Technologies (DELT)',
    organization: 'Association for Educational Communications and Technology (AECT)',
    period: '2025–Present',
    category: 'association',
    description: 'Elected liaison representing emerging technology graduate researchers on the national divisional executive board.',
    elected: true,
    featured: false
  },
  {
    id: 'lead-aect-ldc',
    title: 'Leadership Development Committee (LDC) Member',
    organization: 'Association for Educational Communications and Technology (AECT)',
    period: '2026–Present',
    category: 'association',
    description: 'Contributes to strategic national leadership programming, co-facilitating sessions on empowering influence and guiding emerging scholars.',
    elected: false,
    featured: false
  },
  {
    id: 'serv-tf-reviewer',
    title: 'Peer Reviewer',
    organization: 'Taylor & Francis Journals (Recognized by Web of Science)',
    period: '2015–Present',
    category: 'editorial',
    description: 'Conducts rigorous peer reviews for international peer-reviewed journals indexing educational technology, computing, and information systems.',
    featured: true
  },
  {
    id: 'serv-aera-reviewer',
    title: 'Conference Proposal Reviewer',
    organization: 'American Educational Research Association (AERA) Annual Meeting',
    period: '2026–2027',
    category: 'editorial',
    description: 'Evaluates scholarly submissions for Division C (Engineering, Computer Science, and Digital Literacy) and specialized SIGs in Advanced Technologies for Learning.',
    featured: true
  },
  {
    id: 'serv-egso-coordinator',
    title: 'Conference Organizer & Peer Review Coordinator',
    organization: 'Education Graduate Student Organization (EGSO) Annual Research Conference, TTU',
    period: '2026',
    category: 'editorial',
    description: 'Designed and managed a double-blind peer review workflow across 24 submissions (72 total reviews), recruiting reviewers and synthesizing program decisions.',
    featured: true
  },
  {
    id: 'serv-aect-taskforce',
    title: 'Awards Review Task Force Member',
    organization: 'AECT Learner Engagement Division (LED)',
    period: '2026',
    category: 'editorial',
    description: 'Evaluated nominated digital learning artifacts and learner engagement initiatives for division-level awards recognition.',
    featured: false
  },
  {
    id: 'serv-aect-site-reviewer',
    title: 'Conference Reviewer & Session Facilitator',
    organization: 'AECT Online Conference, AECT International Convention & SITE Conference',
    period: '2023–Present',
    category: 'editorial',
    description: 'Active proposal reviewer and session facilitator for annual conventions in instructional technology and teacher education.',
    featured: false
  },
  {
    id: 'univ-egso-president',
    title: 'President (Elected)',
    organization: 'Education Graduate Student Organization (EGSO), Texas Tech University',
    period: '2026–Present',
    category: 'university',
    description: 'Chief elected representative for graduate students across the College of Education, presiding over executive boards, organizing scholarly conferences, and liaising with college leadership.',
    elected: true,
    featured: true
  },
  {
    id: 'univ-sga-senator',
    title: 'Graduate Senator (61st Session)',
    organization: 'Student Government Association (SGA), Texas Tech University',
    period: '2025–Present',
    category: 'university',
    description: 'Represents Graduate School scholars in university governance, authoring resolutions and collaborating on research funding, student services, and campus accessibility.',
    elected: true,
    featured: true
  },
  {
    id: 'univ-strategic-priority',
    title: 'Strategic Priority 2 Implementation Planning Team Member',
    organization: 'College of Education, Texas Tech University',
    period: '2026',
    category: 'university',
    description: 'Appointed to the college strategic planning committee advancing research infrastructure, interdisciplinary grants, and institutional research impact.',
    featured: false
  },
  {
    id: 'univ-egso-treasurer',
    title: 'Treasurer (Elected)',
    organization: 'Education Graduate Student Organization (EGSO), Texas Tech University',
    period: '2025–2026',
    category: 'university',
    description: 'Managed organizational budgets, conference travel grants, and student activity funding allocations for College of Education graduate students.',
    elected: true,
    featured: false
  },
  {
    id: 'comm-beyond-barriers',
    title: 'Vice President & Former Senior Research Coordinator',
    organization: 'Beyond Barriers: Inclusive Learning Advocates for Accessible Education',
    period: '2025–Present',
    category: 'community',
    description: 'Leads digital advocacy and accessible learning initiatives aimed at removing barriers for learners with disabilities and diverse learning needs.',
    featured: true
  },
  {
    id: 'comm-robotics-judge',
    title: 'Certified Robot Referee & FTC / FLL Robotics Competition Judge',
    organization: 'FIRST Tech Challenge (FTC) & FIRST LEGO League (FLL)',
    period: '2025–2026',
    category: 'community',
    description: 'Evaluates K-12 student robotics engineering notebooks, software logic, team presentations, and live robotic field matches at regional STEM competitions.',
    featured: false
  },
  {
    id: 'comm-stem-outreach',
    title: 'STEM Outreach Volunteer & Academic Judge',
    organization: 'Tech Savvy STEM Event & South Plains Regional History Day Contest',
    period: '2026',
    category: 'community',
    description: 'Mentors K-12 students in hands-on aeronautical flight simulations and evaluates regional middle and high school student academic scholarship projects.',
    featured: false
  }
];

export const LEADERSHIP_CERTIFICATES: CertificateRecord[] = [
  {
    id: 'cert-aect-online-reviewer',
    title: 'AECT 2026 Online Conference Reviewer',
    organization: 'Association for Educational Communications and Technology (AECT)',
    date: '2026',
    sectionLabel: 'Editorial & Conference Service',
    description: 'Certificate of Appreciation for reviewing proposal submissions for the 2026 AECT Online Conference.',
    imageSrc: '/assets/portfolio/service-aect-online-reviewer-2026.jpg',
    imageAlt: 'AECT Certificate of Appreciation awarded to Masoud Askarnia for reviewing proposal submissions for the 2026 Online Conference'
  },
  {
    id: 'cert-aect-convention-reviewer',
    title: 'AECT 2026 International Convention Reviewer',
    organization: 'Association for Educational Communications and Technology (AECT)',
    date: '2026',
    sectionLabel: 'Editorial & Conference Service',
    description: 'Certificate of Appreciation for peer reviewing proposal submissions for the 2026 AECT International Convention.',
    imageSrc: '/assets/portfolio/service-aect-convention-reviewer-2026.jpg',
    imageAlt: 'AECT Certificate of Appreciation awarded to Masoud Askarnia for reviewing proposal submissions for the 2026 International Convention'
  },
  {
    id: 'cert-aect-taskforce',
    title: 'AECT Awards Review Task Force',
    organization: 'AECT Learner Engagement Division',
    date: '2026',
    sectionLabel: 'Editorial & Conference Service',
    description: 'Certificate of Appreciation for service on the Awards Review Task Force advancing learner engagement initiatives within AECT.',
    imageSrc: '/assets/portfolio/service-aect-awards-taskforce-2026.jpg',
    imageAlt: 'AECT Learner Engagement Division Certificate of Appreciation awarded to Masoud Askarnia for service on the 2026 Awards Review Task Force'
  },
  {
    id: 'cert-egso-treasurer',
    title: 'EGSO Treasurer Service Appreciation',
    organization: 'Education Graduate Student Organization (EGSO), Texas Tech University',
    date: '2025–2026',
    sectionLabel: 'University Leadership',
    description: 'Certificate of Appreciation recognizing dedicated service as EGSO Treasurer during the 2025–2026 academic year.',
    imageSrc: '/assets/portfolio/service-egso-treasurer-2026.jpg',
    imageAlt: 'EGSO Certificate of Appreciation presented to Masoud Askarnia for service as EGSO Treasurer during 2025–2026'
  },
  {
    id: 'cert-sga-senate',
    title: 'Texas Tech 61st Student Senate Official Roster',
    organization: 'Student Government Association (SGA), Texas Tech University',
    date: '2025–2026',
    sectionLabel: 'University Governance',
    description: 'Official Sixty-First Session of the Student Senate roster listing Masoud Askarnia as Graduate School Senator.',
    imageSrc: '/assets/portfolio/service-sga-senate-roster.jpg',
    imageAlt: 'Official printed roster of the Sixty-First Session of the Texas Tech Student Senate listing Masoud Askarnia under Graduate School Senators'
  },
  {
    id: 'cert-aect-panel',
    title: 'AECT Joint Division Event Panelist',
    organization: 'AECT GSA, Systems Thinking & Change, OTP, and Emerging Learning Technologies',
    date: 'February 5, 2026',
    sectionLabel: 'Association Mentoring',
    description: 'Invited panelist for "From Framing to Review: Navigating the AECT Proposal Process Across Divisions" representing DELT as GSA Advocate.',
    imageSrc: '/assets/portfolio/service-aect-joint-panel-2026.jpg',
    imageAlt: 'Event flyer for AECT Joint Division Panel on Navigating the AECT Proposal Process featuring Masoud Askarnia, M.S.'
  },
  {
    id: 'cert-egso-workshop',
    title: 'EGSO Conference Workshop Key Speaker',
    organization: 'Education Graduate Student Organization (EGSO), Texas Tech University',
    date: 'November 20',
    sectionLabel: 'Graduate Mentoring',
    description: 'Key speaker alongside College of Education faculty in the EGSO "All About Conference Workshop" guiding graduate researchers.',
    imageSrc: '/assets/portfolio/service-egso-workshop-speaker.jpg',
    imageAlt: 'EGSO All About Conference Workshop promotional flyer listing Masoud Askarnia among the four key speakers'
  }
];

export const PROFESSIONAL_DEVELOPMENT: CertificateRecord[] = [
  {
    id: 'pd-stem-literacy',
    title: 'STEM Information Literacy Certificate',
    organization: 'Texas Tech University Libraries',
    date: 'Spring 2026',
    sectionLabel: 'Professional Development',
    description: 'Certificate of Completion in STEM research methodologies, scientific literature evaluation, and advanced database inquiry.',
    imageSrc: '/assets/portfolio/pd-stem-literacy-2026.jpg',
    imageAlt: 'Texas Tech University Libraries STEM Information Literacy Certificate of Completion awarded to M. Askarnia in Spring 2026'
  },
  {
    id: 'pd-grad-research',
    title: 'Graduate Research Strategies Initiative',
    organization: 'Texas Tech University Libraries & Graduate School',
    date: 'February 4, 2026',
    sectionLabel: 'Professional Development',
    description: 'Certificate of Completion for structured doctoral-level research planning, scholarly synthesis, and research dissemination strategies.',
    imageSrc: '/assets/portfolio/pd-grad-research-strategies-2026.jpg',
    imageAlt: 'Texas Tech University Libraries and Graduate School Certificate of Completion for the Graduate Research Strategies Initiative awarded to Masoud Askarnia'
  },
  {
    id: 'pd-ai-awareness',
    title: 'AI Awareness Training (FY 25–26)',
    organization: 'Texas Tech University',
    date: 'May 27, 2026',
    sectionLabel: 'Professional Development',
    description: 'Institutional completion of Texas Tech University AI Awareness Training addressing responsible AI governance, academic integrity, and data stewardship.',
    imageSrc: '/assets/portfolio/pd-ai-awareness-2026.jpg',
    imageAlt: 'Texas Tech University certificate awarded to Masoud Askarnia for successful completion of AI Awareness Training FY 25-26',
    optional: true
  }
];

// ----------------------------------------------------
// TEACHING & INSTRUCTIONAL DESIGN COURSES
// ----------------------------------------------------
export const TEACHING_EXPERIENCE: TeachingCourse[] = [
  {
    id: 'teach-ttu-gpti',
    courseTitle: 'Computing and Information Technology (EDIT)',
    role: 'Graduate Part-Time Instructor (GPTI)',
    institution: 'Texas Tech University, College of Education',
    period: '2023–Present',
    audience: 'Undergraduate pre-service teachers and non-CS majors',
    description: 'Instructor of record for undergraduate coursework focusing on educational computing, computational thinking, emerging learning technologies, and practical digital literacy.',
    innovations: [
      'Engineered an interactive chatbot tutor providing graduated scaffolding without directly giving answers',
      'Integrated Open Educational Resources (OER) to replace costly proprietary courseware',
      'Developed diagnostic debugging frameworks in block-based programming (Scratch) for novice learners',
      'Supported students with diverse academic accommodations and varying technical backgrounds'
    ]
  },
  {
    id: 'teach-instructional-designer-creat',
    courseTitle: 'Advanced Instructional Design and Educational Technologies',
    role: 'Instructional Designer (Research Assistant)',
    institution: 'Center for Research in Education and Advanced Technologies (CREAT), TTU',
    period: '2026',
    audience: 'Graduate education faculty and cross-disciplinary researchers',
    description: 'Collaborates with faculty to design minimalist multimedia instructional systems, online learning experiences, and learning analytics pipelines incorporating emerging technologies.',
    innovations: [
      'Built custom JavaScript execution hooks in Articulate Storyline to capture granular learner navigation logs',
      'Designed interactive faculty advising modules supporting student academic planning and degree trajectory monitoring',
      'Created automated assessment rubrics and interactive formative feedback loops'
    ]
  },
  {
    id: 'teach-instructional-designer-ciel',
    courseTitle: 'Online Learning Innovation & Interaction Tracking',
    role: 'Instructional Designer & Research Assistant',
    institution: 'Center for Innovation in E-Learning (CIEL), Texas Tech University',
    period: '2024–2026',
    audience: 'University-wide online learners and faculty',
    description: 'Designed interactive e-learning modules, analyzed learner engagement patterns, and developed online course architectures incorporating modern accessibility and minimalist design principles.',
    innovations: [
      'Programmed direct data extraction bridges streaming Storyline interaction metrics into analysis dashboards',
      'Applied Universal Design for Learning (UDL) guidelines for distance education courses',
      'Conducted iterative usability evaluations to optimize online instructional interfaces'
    ]
  },
  {
    id: 'teach-stem-higher-ed',
    courseTitle: 'Information Technology, MIS & Operations Research',
    role: 'Adjunct Professor & Lecturer',
    institution: 'Higher Education Institutions & Technical University of Liberec (TUL)',
    period: '2015–2022',
    audience: 'Over 2,000 undergraduate and graduate students across 10+ institutions',
    description: 'Delivered foundational and advanced STEM coursework including Management Information Systems (MIS), Advanced Programming, Operations Research, and E-Commerce.',
    innovations: [
      'Authored course instructional texts bridging theoretical models and applied technical implementation',
      'Delivered face-to-face computer science courses tailored for deaf and hard-of-hearing students',
      'Adapted mathematical optimization problems into visual computational models'
    ]
  }
];

export const INSTRUCTIONAL_ARTIFACTS: InstructionalArtifact[] = [
  {
    id: 'art-storyline-js-tracker',
    title: 'Articulate Storyline Granular Interaction Tracker',
    type: 'Learning Analytics Engine',
    technologies: ['Articulate Storyline 360', 'JavaScript API', 'Webhooks'],
    description: 'A custom tracking module embedded inside e-learning packages that logs click paths, time-on-task, hover latencies, branch choices, and formative quiz retries to an analytics datastore.',
    pedagogicalFocus: 'Reveals latent learning difficulties and navigation bottlenecks in self-paced multimedia modules.',
    evidence: 'Deploys JavaScript trigger logic with millisecond timestamps, generating empirical interaction datasets.'
  },
  {
    id: 'art-aims-special-needs',
    title: 'Acquiring Independent Money Skills (AIMS)',
    type: 'Accessible Financial Literacy Course',
    technologies: ['Articulate Rise', 'Storyline', 'Accessible PDF'],
    description: 'An interactive, accessible online financial literacy curriculum tailored for student populations with special academic and cognitive accommodation needs.',
    pedagogicalFocus: 'Structured micro-learning units with visual scaffolding, step-by-step simulations, and low-cognitive-load scenarios.',
    evidence: 'Evaluated for screen-reader compatibility, keyboard navigation, and high-contrast accessibility compliance.'
  },
  {
    id: 'art-ai-tutor-scaffold',
    title: 'Contextual AI Scaffolding Tutor for Novice Programmers',
    type: 'Intelligent Scaffolding Prototype',
    technologies: ['LLM System Prompting', 'Python', 'Block-Based Computing'],
    description: 'A pedagogical conversational agent engineered to answer student programming inquiries with targeted hints, Socratic questions, and debugging checklists rather than direct answers.',
    pedagogicalFocus: 'Promotes metacognitive self-regulation, error comprehension, and systematic troubleshooting.',
    evidence: 'Informed empirical studies presented at AECT 2026, SITE 2026, and SSRN working papers.'
  },
  {
    id: 'art-academic-advising',
    title: 'Interactive Academic Advising Modules for Faculty',
    type: 'Professional Development Module',
    technologies: ['Articulate 360', 'Qualtrics', 'Multimedia Simulation'],
    description: 'Case-based simulation modules designed for faculty advisors to practice complex student advising scenarios, degree audit evaluations, and proactive retention interventions.',
    pedagogicalFocus: 'Branching scenario learning where faculty decisions yield immediate diagnostic feedback.',
    evidence: 'Implemented within university administrative units to enhance institutional advising consistency.'
  }
];

// ----------------------------------------------------
// ACADEMIC EDUCATION HISTORY (No GPAs)
// ----------------------------------------------------
export const EDUCATION_HISTORY = [
  {
    degree: 'Doctoral Program in Instructional Technology (EDIT)',
    status: 'Doctoral Candidate',
    institution: 'Texas Tech University, College of Education',
    location: 'Texas, USA',
    period: '2023–2027 (Expected)',
    notes: 'Focus: AI-Supported Learning, Minimalist Scaffolding, Self-Regulated Learning, Computational Thinking',
    coursework: [
      'Research in Instructional Technology',
      'Distance Education',
      'Online Teaching and Learning Technologies',
      'Interactive Instructional Multimedia Development',
      'Advanced Instructional Design and Development',
      'Data Analysis with Statistical Software',
      'Online Course Development'
    ]
  },
  {
    degree: 'M.Sc. in Information Technology Management',
    subfield: 'Advanced Information Systems',
    institution: 'Affiliated with Tabriz University',
    location: 'Tabriz, Iran',
    period: 'Graduated 2014',
    notes: 'First-Class Honours',
    coursework: [
      'Fuzzy Logic and Artificial Intelligence',
      'Management Information Systems (MIS)',
      'Enterprise Resource Planning (ERP)',
      'Knowledge Management',
      'Systems Analysis & Statistical Analysis',
      'Operational Research & Expert Systems'
    ]
  },
  {
    degree: 'B.Sc. in Information Technology Engineering',
    subfield: 'Computer Engineering',
    institution: 'Affiliated with Tabriz University',
    location: 'Tabriz, Iran',
    period: 'Graduated 2012',
    coursework: [
      'Algorithm Design & Logic Circuits',
      'Artificial Intelligence',
      'Computer Networking & Operating Systems',
      'Database Design & Software Engineering',
      'Operational Research'
    ]
  }
];

// ----------------------------------------------------
// ACADEMIC CONTACT & PROFILE (Anti-crawler email handling)
// ----------------------------------------------------
export function resolveAcademicEmail(): string {
  const local = [109, 46, 97, 115, 107, 97, 114, 110, 105, 97].map(c => String.fromCharCode(c)).join('');
  const domain = [116, 116, 117, 46, 101, 100, 117].map(c => String.fromCharCode(c)).join('');
  return `${local}@${domain}`;
}

export const PROFILE = {
  name: 'Masoud Askarnia',
  title: 'Doctoral Candidate in Instructional Technology',
  secondaryRole: 'Graduate Part-Time Instructor (GPTI)',
  department: 'Department of Curriculum and Instruction (Instructional Technology)',
  college: 'College of Education',
  university: 'Texas Tech University',
  location: 'Texas, USA',
  website: 'https://askarnia.com',
  websiteDomain: 'ASKARNIA.COM',
  headshot: '/assets/aistudio/AskarniaIII_df9d40ee.png',
  tagline: 'Designing AI-Enhanced Learning Experiences That Support Thinking, Problem-Solving, and Independent Learning.',
  bio: 'Masoud Askarnia is a Doctoral Candidate and Graduate Part-Time Instructor (GPTI) in Instructional Technology at Texas Tech University with over a decade of higher education teaching and instructional design experience. Guided by a scaffolding and minimalist design perspective, his scholarship investigates how AI learning companions can strengthen self-regulated learning, metacognition, and computational thinking rather than encouraging passive reliance.',
  links: {
    googleScholar: 'https://scholar.google.com/citations?user=placeholder_masoud_askarnia',
    orcid: 'https://orcid.org/0009-0000-0000-0000',
    linkedIn: 'https://www.linkedin.com/in/masoud-askarnia',
    website: 'https://askarnia.com'
  },
  metrics: {
    yearsTeaching: '10+',
    studentsTaught: '2,000+',
    papersAndPresentations: '30+',
    nationalAwards: '6'
  }
};
