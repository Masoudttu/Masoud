export interface Publication {
  id: string;
  title: string;
  authors: string[];
  year: number;
  venue: string;
  category: 'journal' | 'conference_proceeding' | 'conference_presentation' | 'book_chapter';
  doi?: string;
  url?: string;
  status: 'published' | 'accepted' | 'under_review';
  award?: string;
  abstract?: string;
  keywords?: string[];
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
  statusBadge: string;
  keyInsights: string[];
}

export interface Award {
  id: string;
  title: string;
  organization: string;
  year: number;
  category: 'honor' | 'grant' | 'fellowship';
  description: string;
  amount?: string;
  highlight?: boolean;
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
    icon: 'Sparkles',
    shortDesc: 'Designing context-sensitive LLM chatbots and conversational tutors that scaffold student inquiry without short-circuiting deep cognitive struggle.',
    bulletPoints: [
      'Theory-informed prompting architectures for calibrated learner assistance',
      'Evaluation of automated vs. human feedback on student motivation',
      'Systematic review and design principles for assistive AI in special education'
    ]
  },
  {
    id: 'self_regulated_learning',
    title: 'Self-Regulated Learning & Metacognition',
    icon: 'Brain',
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
    icon: 'Code2',
    shortDesc: 'Uncovering debugging patterns, obstacle resolution, and performance indicators in introductory and block-based programming environments.',
    bulletPoints: [
      'Empirical analysis of debugging strategies and their impact on block-based learning',
      'Predictive modeling connecting troubleshooting behaviors to assignment success',
      'Integrating Open Educational Resources (OER) to expand equitable computing literacy'
    ]
  },
  {
    id: 'instructional_design',
    title: 'Instructional Design & Emerging Technologies',
    icon: 'Layers',
    shortDesc: 'Developing research-grounded instructional multimedia, inclusive online course architectures, and educational game frameworks.',
    bulletPoints: [
      'Frameworks for instructionally effective AI-assisted educational game design',
      'Topic modeling (LDA, NMF, BERTopic) to analyze decades of educational discourse',
      'Designing accessible online pathways and social presence for diverse learner populations'
    ]
  }
];

// ----------------------------------------------------
// FEATURED RESEARCH PROJECTS
// ----------------------------------------------------
export const RESEARCH_PROJECTS: ResearchProject[] = [
  {
    id: 'proj-ai-scaffolding-programming',
    title: 'AI-Supported Scaffolding and Self-Regulated Learning in Programming',
    shortTag: 'Generative AI & Metacognition',
    theme: 'ai_scaffolding',
    problem: 'Generative AI tools frequently generate complete code solutions directly, which risks circumscribing the generative struggle necessary for developing deep algorithmic problem-solving skills.',
    methodology: 'Empirical comparative study analyzing behavioral log data, help-seeking frequency, and learner self-regulation across structured program design versus debugging tasks in an undergraduate computing setting.',
    contribution: 'Delineates how scaffolded conversational prompts foster metacognitive monitoring rather than surface-level solution copying, differentiating high- and low-performing regulation patterns.',
    relatedPublication: 'Askarnia, Cheon, & Park (2026). SSRN.',
    doi: '10.2139/ssrn.7269178',
    link: 'https://doi.org/10.2139/ssrn.7269178',
    statusBadge: 'Published Paper',
    keyInsights: [
      'Differentiates scaffolding needs during code construction vs. error diagnosis',
      'Identifies how contextual prompt constraints prevent cognitive offloading',
      'Provides empirical metrics for self-regulated learning in AI-augmented classrooms'
    ]
  },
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
    statusBadge: 'Journal Article',
    keyInsights: [
      'Synthesizes trial-and-error versus hypothesis-driven debugging behaviors',
      'Directly informs the instructional design of computational thinking modules',
      'Published in leading applied instructional design venue'
    ]
  },
  {
    id: 'proj-topic-modeling-aied',
    title: 'Identifying Research Trends and Themes in AI in Education: A Topic Modeling Approach',
    shortTag: 'AIEd Synthesis',
    theme: 'instructional_design',
    problem: 'The rapid expansion of artificial intelligence in education literature has created fragmented thematic understanding, requiring systematic computational synthesis of evolving scholarship.',
    methodology: 'Natural language processing and computational topic modeling (LDA and Non-Negative Matrix Factorization) conducted across large corpora of educational technology literature.',
    contribution: 'Honored with the AERA SIG-IT Top-Ranked Student Proposal Recognition (2026) and SERA Outstanding Graduate Student Paper Award ($750); maps the shifting epistemological priorities across a decade of AIEd.',
    relatedPublication: 'Askarnia, Cheon, & Inan (2026). Proceedings of the 2026 AERA Annual Meeting.',
    doi: '10.3102/2282504',
    link: 'https://doi.org/10.3102/2282504',
    statusBadge: 'Award-Winning Study',
    keyInsights: [
      'Unsupervised topic discovery reveals latent clusters in AI learning research',
      'Identified critical gaps between algorithmic advances and pedagogical validation',
      'Awarded top honors at both national (AERA) and regional (SERA) research conventions'
    ]
  },
  {
    id: 'proj-oer-computing-redesign',
    title: 'Open Educational Resources (OER) Adoption and Evaluation in Undergraduate Computing',
    shortTag: 'Course Redesign & Equity',
    theme: 'instructional_design',
    problem: 'High commercial textbook costs and rigid curriculum resources create financial barriers and reduce engagement among non-computer science undergraduates learning computing principles.',
    methodology: 'Two-year funded course redesign and empirical evaluation project ($2,000 TTU Libraries Grant) integrating open educational resources, AI literacy modules, and accessible instructional materials.',
    contribution: 'Develops an affordable, open course architecture while measuring longitudinal changes in student self-efficacy, computational thinking, and persistence.',
    statusBadge: 'Funded Research Grant ($2,000)',
    keyInsights: [
      'Funded by Texas Tech University Libraries Open Educational Resources Grant',
      'Integrates AI literacy and programming concepts for non-CS majors',
      'Combines accessibility, zero-cost course materials, and rigorous outcome evaluation'
    ]
  }
];

// ----------------------------------------------------
// PUBLICATIONS & SCHOLARLY WRITINGS
// ----------------------------------------------------
export const PUBLICATIONS: Publication[] = [
  // Journal Articles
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
    abstract: 'Investigates how distinct debugging workflows and strategies implemented by undergraduate learners influence their overall computational problem-solving and task performance in block-based programming environments.',
    keywords: ['Debugging Strategies', 'Block-Based Programming', 'Instructional Design', 'Performance Modeling']
  },
  {
    id: 'pub-ssrn-2026',
    title: 'AI-Supported Scaffolding and Self-Regulated Learning in Programming: A Comparison of Design and Debugging Tasks',
    authors: ['Askarnia, M.', 'Cheon, J.', 'Park, E.'],
    year: 2026,
    venue: 'SSRN Working Paper Series',
    category: 'journal',
    status: 'published',
    doi: '10.2139/ssrn.7269178',
    url: 'https://doi.org/10.2139/ssrn.7269178',
    abstract: 'Explores the interplay between AI-generated scaffolding prompts and students self-regulated learning strategies across two distinct computational tasks: creative design and programmatic debugging.',
    keywords: ['AI Scaffolding', 'Self-Regulated Learning', 'Metacognition', 'Programming Education']
  },
  {
    id: 'pub-aera-open-2026',
    title: 'Reframing School Attendance Research: A Non-Negative Matrix Factorization Analysis of Deficit and Strengths-Based Discourses',
    authors: ['Askarnia, M.', 'et al.'],
    year: 2026,
    venue: 'Reframing School Attendance: Moving Quickly Toward Positive, Strengths-Based Approaches, AERA Open',
    category: 'journal',
    status: 'accepted',
    abstract: 'Employs computational text analytics and non-negative matrix factorization (NMF) to critically interrogate shifting discourses surrounding student school attendance literature.',
    keywords: ['Non-Negative Matrix Factorization', 'Text Mining', 'Attendance Research', 'AERA Open']
  },
  {
    id: 'pub-customer-loyalty-2016',
    title: 'Customer Loyalty Modeling Using the Methodology of System Dynamics (Case Study: High Speed Internet Services Company)',
    authors: ['Askarnia, M.', 'et al.'],
    year: 2016,
    venue: 'ISC Indexed Marketing Research Journal, Vol. 5, Issue 4, pp. 185-204',
    category: 'journal',
    status: 'published',
    abstract: 'Formulates a dynamic systems model to simulate customer retention, network service quality, and organizational loyalty feedback loops.',
    keywords: ['System Dynamics', 'Computer Simulation', 'Information Systems', 'Empirical Modeling']
  },

  // Conference Proceedings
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
    abstract: 'Synthesizes thematic shifts across global educational AI literature utilizing Latent Dirichlet Allocation (LDA) to identify critical pedagogical gaps and research trajectories.',
    keywords: ['Artificial Intelligence in Education', 'Topic Modeling', 'LDA', 'AERA']
  },
  {
    id: 'pub-site-proc-2025-debug',
    title: 'Analyzing Debugging Patterns Using an AI-Generated Debugging Framework in Block-Based Programming',
    authors: ['Askarnia, M.', 'et al.'],
    year: 2025,
    venue: 'In R. Jake Cohen (Ed.), Proceedings of Society for Information Technology & Teacher Education International Conference (pp. 9-14). Orlando, FL',
    category: 'conference_proceeding',
    status: 'published',
    abstract: 'Presents an empirical framework capturing how artificial intelligence scaffolding assists novice programmers in identifying and repairing logic flaws in block-based code.',
    keywords: ['SITE Conference', 'Debugging Framework', 'Block-Based Code', 'AI in Teacher Education']
  },
  {
    id: 'pub-site-proc-2025-graphic',
    title: 'Presenting Timing Effects of Graphic Organizer on Second Language Learners Retention and Transfer',
    authors: ['Askarnia, M.', 'et al.'],
    year: 2025,
    venue: 'In R. Jake Cohen (Ed.), Proceedings of Society for Information Technology & Teacher Education International Conference (pp. 1109-1113). Orlando, FL',
    category: 'conference_proceeding',
    status: 'published',
    abstract: 'Evaluates the cognitive load and instructional timing effects (pre-task vs. post-task) of digital graphic organizers on second-language information retention and conceptual transfer.',
    keywords: ['Cognitive Load', 'Graphic Organizers', 'Multimedia Learning', 'Retention & Transfer']
  },

  // Book Chapters
  {
    id: 'pub-book-chap-2026',
    title: 'Designing AI-Enhanced Online Programming Modules in Higher Education: A Scaffold-Based Development Framework',
    authors: ['Askarnia, M.'],
    year: 2026,
    venue: 'Book chapter in "Exploring Effective Online Teaching and Learning" (Ed Tech Books)',
    category: 'book_chapter',
    status: 'accepted',
    abstract: 'Proposes an instructional design blueprint for higher education faculty integrating automated feedback engines into online programming and digital literacy coursework.',
    keywords: ['Ed Tech Books', 'Online Course Development', 'AI Scaffolding', 'Higher Education']
  },

  // Conference Presentations
  {
    id: 'pub-aect-2026-srl',
    title: 'Examining Self-Regulated Learning in Chatbot-Supported Programming: Behavioral, Perceived, and Reflective Evidence',
    authors: ['Askarnia, M.', 'Cheon, J.'],
    year: 2026,
    venue: 'Association for Educational Communications and Technology (AECT) International Convention, Chicago, IL',
    category: 'conference_presentation',
    status: 'accepted',
    abstract: 'Presents triangulated evidence (interaction tracking, survey items, and reflective logs) measuring how chatbot pedagogical agents impact self-regulated learning in introductory computing.',
    keywords: ['AECT 2026', 'Self-Regulated Learning', 'Chatbots', 'Learner Analytics']
  },
  {
    id: 'pub-aect-2026-predict',
    title: 'Predicting Student Performance from Debugging Strategies in Block-Based Programming Environments',
    authors: ['Askarnia, M.'],
    year: 2026,
    venue: 'Association for Educational Communications and Technology (AECT) International Convention, Chicago, IL',
    category: 'conference_presentation',
    status: 'accepted',
    abstract: 'Demonstrates predictive modeling connecting learner debugging behaviors and time-allocation metrics directly to subsequent project benchmarks.',
    keywords: ['AECT 2026', 'Performance Prediction', 'Block-Based Code', 'Learning Analytics']
  },
  {
    id: 'pub-aect-2026-special-needs',
    title: 'Building Bridges to Social Presence: Enhancing Retention for Students with Special Needs in Online Learning Environments',
    authors: ['Askarnia, M.', 'et al.'],
    year: 2026,
    venue: 'Association for Educational Communications and Technology (AECT) International Convention, Chicago, IL',
    category: 'conference_presentation',
    status: 'accepted',
    abstract: 'Examines instructional interventions designed to establish community cohesion and emotional presence for learners with accommodation requirements in distance education.',
    keywords: ['AECT 2026', 'Social Presence', 'Special Education', 'Online Accessibility']
  },
  {
    id: 'pub-sera-2026-nmf',
    title: 'Exploring Research Themes in Artificial Intelligence Education Using Non-Negative Matrix Factorization',
    authors: ['Askarnia, M.'],
    year: 2026,
    venue: 'Southwest Educational Research Association (SERA) Annual Meeting, New Orleans, LA',
    category: 'conference_presentation',
    status: 'accepted',
    award: 'SERA Outstanding Graduate Student Paper Award ($750)',
    abstract: 'Award-winning paper analyzing the semantic structure of artificial intelligence education studies through matrix decomposition algorithms.',
    keywords: ['SERA Award', 'Non-Negative Matrix Factorization', 'AI Education', 'Unsupervised NLP']
  },
  {
    id: 'pub-aera-2026-organizer',
    title: 'Optimizing Graphic Organizers for L2 Learning: Effects of Timing and Interactivity',
    authors: ['Askarnia, M.', 'et al.'],
    year: 2026,
    venue: 'American Educational Research Association (AERA) Annual Meeting, Los Angeles, CA',
    category: 'conference_presentation',
    status: 'accepted',
    abstract: 'Investigates experimental outcomes regarding how interactive vs. static graphic organizers positioned before or after instructional units affect bilingual acquisition.',
    keywords: ['AERA 2026', 'Cognitive Load', 'Second Language Acquisition', 'Interactivity']
  },
  {
    id: 'pub-site-2026-assistive',
    title: 'AI-Enhanced Assistive Technologies for Students with Disabilities: A Systematic Review of Types, Barriers, and Design Principles',
    authors: ['Askarnia, M.', 'et al.'],
    year: 2026,
    venue: 'Society for Information Technology & Teacher Education (SITE) International Conference, Philadelphia, PA',
    category: 'conference_presentation',
    status: 'accepted',
    abstract: 'A comprehensive systematic review classifying emerging generative and adaptive assistive technologies, identifying implementation barriers and universal design principles.',
    keywords: ['SITE 2026', 'Assistive Technology', 'Accessibility', 'Systematic Review']
  },
  {
    id: 'pub-site-2026-chatbot',
    title: 'Chatbot-Supported Scaffolding in Block-Based Programming: Usage Patterns, Perceived Support, and Learning Performance',
    authors: ['Askarnia, M.'],
    year: 2026,
    venue: 'Society for Information Technology & Teacher Education (SITE) International Conference, Philadelphia, PA',
    category: 'conference_presentation',
    status: 'accepted',
    abstract: 'Evaluates learner interaction frequencies with embedded chatbot assistants and calculates correlation metrics with assignment scoring.',
    keywords: ['SITE 2026', 'Chatbot Scaffolding', 'Block-Based Programming', 'Novice Learners']
  },
  {
    id: 'pub-aect-2025-debug',
    title: 'The Impact of Debugging Strategies on Student Learning Performance in Block-Based Programming',
    authors: ['Askarnia, M.'],
    year: 2025,
    venue: 'Association for Educational Communications and Technology (AECT) International Convention, Las Vegas, NV',
    category: 'conference_presentation',
    status: 'published',
    abstract: 'Initial presentation of empirical data exploring cognitive stumbling blocks and troubleshooting habits among university students learning visual programming.',
    keywords: ['AECT 2025', 'Computational Thinking', 'Debugging', 'Visual Programming']
  },
  {
    id: 'pub-iafor-2027-art',
    title: 'Redefining the Role of Art Educators in the Age of Generative AI: Toward an Integrated Conceptual Framework',
    authors: ['Ramezani, M.', 'Askarnia, M.'],
    year: 2027,
    venue: 'IAFOR International Conference on Arts & Humanities (IICAH2027), Hawaii, USA',
    category: 'conference_presentation',
    status: 'accepted',
    abstract: 'Proposes a theoretical model for fine arts and design pedagogies adapting to text-to-image and multimodal foundation models.',
    keywords: ['Generative AI in Arts', 'Creative Pedagogy', 'IICAH 2027']
  }
];

// ----------------------------------------------------
// HONORS, AWARDS & GRANTS
// ----------------------------------------------------
export const HONORS_AWARDS: Award[] = [
  {
    id: 'award-aect-design-2026',
    title: 'Top 3 Finalist, AECT Design and Development Competition',
    organization: 'Association for Educational Communications and Technology (AECT)',
    year: 2026,
    category: 'honor',
    description: 'Selected as one of the top three finalists nationwide in the premier international design and development competition in the instructional technology discipline.',
    highlight: true
  },
  {
    id: 'award-aect-cochran-2026',
    title: 'Cochran Leadership Intern',
    organization: 'AECT Leadership Internship Program & AECT Foundation',
    year: 2026,
    category: 'fellowship',
    description: 'Selected for the prestigious, highly competitive AECT Cochran Leadership Internship Program, providing intensive executive leadership development and strategic governance engagement alongside international association leadership.',
    highlight: true
  },
  {
    id: 'award-aect-delt-2026',
    title: 'AECT Emerging Learning Technology Award (Graduate Student Category)',
    organization: 'Division of Emerging Learning Technologies (DELT), AECT',
    year: 2026,
    category: 'honor',
    description: 'Recognizes outstanding graduate student research and innovative design contributions that advance the field of emerging learning technologies.',
    highlight: true
  },
  {
    id: 'award-sera-paper-2026',
    title: 'SERA Outstanding Graduate Student Paper Award',
    organization: 'Southwest Educational Research Association (SERA)',
    year: 2026,
    category: 'honor',
    description: 'Awarded top graduate student paper honors and $750 cash award at the SERA Annual Meeting in New Orleans, LA for topic modeling and matrix factorization research.',
    amount: '$750',
    highlight: true
  },
  {
    id: 'award-aera-sig-it-2026',
    title: 'AERA Graduate Student Top-Ranked Proposal Recognition',
    organization: 'American Educational Research Association (AERA) SIG Instructional Technology',
    year: 2026,
    category: 'honor',
    description: 'Awarded to one of the top graduate student proposals accepted through competitive double-blind peer review for the AERA Annual Meeting, including scholarship recognition.',
    amount: '$200',
    highlight: true
  },
  {
    id: 'award-phi-kappa-phi-2026',
    title: 'Inductee, The Honor Society of Phi Kappa Phi',
    organization: 'Texas Tech University Chapter',
    year: 2026,
    category: 'honor',
    description: 'Invitation-only induction recognizing superior academic standing and academic excellence across all disciplines.',
    highlight: false
  },
  {
    id: 'award-helen-hodges-2026',
    title: 'Helen Hodges Educational Charitable Trust Graduate Award',
    organization: 'Texas Tech University College of Education',
    year: 2026,
    category: 'fellowship',
    description: 'Competitive graduate scholarship awarded for distinguished academic record and impactful educational research trajectory.',
    amount: '$2,000',
    highlight: false
  },
  {
    id: 'award-oer-grant-2026',
    title: 'Open Educational Resources (OER) Adoption Incentive Grant',
    organization: 'Texas Tech University Libraries',
    year: 2026,
    category: 'grant',
    description: 'Competitive grant awarded to lead a two-year instructional redesign project integrating zero-cost Open Educational Resources, AI literacy modules, and student engagement analytics in undergraduate computing.',
    amount: '$2,000',
    highlight: true
  },
  {
    id: 'award-gsrs-grant-2026',
    title: 'Graduate Student Research Support Award (GSRS)',
    organization: 'Texas Tech University Graduate School',
    year: 2026,
    category: 'grant',
    description: 'Competitive institutional research award providing direct funding support for doctoral dissertation research and experimental data collection.',
    amount: '$1,500',
    highlight: false
  },
  {
    id: 'award-teaching-fellow-2026',
    title: 'Teaching Effectiveness and Career Enhancement (TEACH) Fellow',
    organization: 'Texas Tech University Teaching, Learning, and Professional Development Center (TLPDC)',
    year: 2026,
    category: 'fellowship',
    description: 'Selected for a rigorous year-long teaching fellowship involving instructional video analysis, consultative peer observations, student feedback synthesis, and evidence-based pedagogical reform.',
    highlight: true
  },
  {
    id: 'award-teaching-nominee-2026',
    title: 'Nominee, Helen Devitt Jones Excellence in Graduate Teaching Award',
    organization: 'Texas Tech University',
    year: 2026,
    category: 'honor',
    description: 'University-level nomination recognizing graduate instructors demonstrating sustained instructional impact, classroom rapport, and pedagogical innovation.',
    highlight: false
  },
  {
    id: 'award-cobb-scholarship-2024',
    title: 'David and Gaylan Cobb Endowed Scholarship',
    organization: 'Texas Tech University College of Education',
    year: 2024,
    category: 'fellowship',
    description: 'Endowment recognition awarded for sustained scholarly contributions in educational technology research.',
    highlight: false
  }
];

// ----------------------------------------------------
// LEADERSHIP & SCHOLARLY SERVICE
// ----------------------------------------------------
export const LEADERSHIP_ROLES: LeadershipRole[] = [
  // Professional Association Leadership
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
    description: 'Contributes to strategic national leadership programming, including co-facilitating sessions on "Lead Where You Stand: Empowering Influence at Every Level" and "Guiding Future Leadership".',
    elected: false,
    featured: false
  },

  // Scholarly Peer Review & Conference Service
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
    description: 'Evaluates scholarly submissions for Division C (Learning & Instruction: Engineering, Computer Science, and Digital Literacy) and specialized SIGs in Advanced Technologies for Learning.',
    featured: true
  },
  {
    id: 'serv-egso-coordinator',
    title: 'Conference Organizer & Peer Review Coordinator',
    organization: 'Education Graduate Student Organization (EGSO) Annual Research Conference, TTU',
    period: '2026',
    category: 'editorial',
    description: 'Designed and managed a complete double-blind peer review system across 24 submissions (72 total reviews), recruiting reviewers, monitoring deadlines, and synthesizing final program decisions.',
    featured: true
  },
  {
    id: 'serv-aect-jury',
    title: 'Awards Jury Member, Outstanding Digital Learning Artifact',
    organization: 'AECT Learning and Emerging Technologies Division (LED)',
    period: '2026',
    category: 'editorial',
    description: 'Selected to the formal evaluation jury adjudicating digital learning designs and interactive multimedia artifacts nominated for national recognition.',
    featured: false
  },
  {
    id: 'serv-aect-site-reviewer',
    title: 'Conference Reviewer & Session Facilitator',
    organization: 'AECT International Convention & SITE Conference',
    period: '2023–Present',
    category: 'editorial',
    description: 'Active proposal reviewer and on-site session facilitator for annual conferences in instructional technology and teacher education.',
    featured: false
  },

  // University Leadership
  {
    id: 'univ-egso-president',
    title: 'President (Elected)',
    organization: 'Education Graduate Student Organization (EGSO), Texas Tech University',
    period: '2026–Present',
    category: 'university',
    description: 'Serves as the chief elected representative for graduate students across the College of Education, presiding over executive boards, organizing scholarly conferences, and representing student interests to college deans.',
    elected: true,
    featured: true
  },
  {
    id: 'univ-sga-senator',
    title: 'Graduate Senator',
    organization: 'Student Government Association (SGA), Texas Tech University',
    period: '2025–Present',
    category: 'university',
    description: 'Represents graduate scholars in institutional university governance, authoring resolutions and collaborating with administrative leadership on research funding, student services, and campus accessibility.',
    elected: true,
    featured: true
  },
  {
    id: 'univ-strategic-priority',
    title: 'Strategic Priority 2 Implementation Planning Team Member',
    organization: 'College of Education, Texas Tech University',
    period: '2026',
    category: 'university',
    description: 'Appointed to the strategic planning committee tasked with advancing innovative research infrastructures, interdisciplinary grants, and institutional research impact.',
    featured: false
  },
  {
    id: 'univ-egso-treasurer',
    title: 'Treasurer (Elected)',
    organization: 'Education Graduate Student Organization (EGSO), Texas Tech University',
    period: '2025–2026',
    category: 'university',
    description: 'Managed financial budgets, travel grants, and student activity funding allocations for education graduate students.',
    elected: true,
    featured: false
  },

  // Community Engagement & Outreach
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
    description: 'Evaluates K-12 student robotics engineering notebooks, software logic, team presentations, and live robotic field matches at regional STEM leagues.',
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
    audience: 'Undergraduate pre-service teachers and diverse non-CS majors',
    description: 'Instructor of record for undergraduate coursework focusing on educational computing, computational thinking, emerging learning technologies, and practical digital literacy. Emphasizes experiential problem-solving and accessible design.',
    innovations: [
      'Engineered an interactive chatbot tutor providing graduated scaffolding without directly giving answers',
      'Integrated Open Educational Resources (OER) to replace costly proprietary courseware',
      'Developed diagnostic debugging frameworks in block-based programming (Scratch) that help novices systematically locate syntax and logic errors',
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
    description: 'Collaborates with faculty to design multimedia instructional systems, online learning experiences, and learning analytics pipelines incorporating emerging technologies.',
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
    description: 'Designed interactive e-learning modules, analyzed learner engagement patterns, and developed online course architectures incorporating modern accessibility and multimedia principles.',
    innovations: [
      'Programmed direct data extraction bridges streaming Storyline interaction metrics into analysis dashboards',
      'Curated universal design for learning (UDL) guidelines for distance education courses',
      'Conducted iterative usability evaluations to optimize online instructional interfaces'
    ]
  },
  {
    id: 'teach-stem-higher-ed',
    courseTitle: 'Information Technology, Management Information Systems & Operations Research',
    role: 'Adjunct Professor & Lecturer',
    institution: 'Higher Education Institutions & Technical University of Liberec (TUL)',
    period: '2015–2022',
    audience: 'Over 2,000 undergraduate and graduate students across 10+ institutions',
    description: 'Delivered foundational and advanced STEM coursework including Management Information Systems (MIS), Advanced Programming, Operations Research (Optimization, Shortest Path, Transportation Problems), and E-Commerce.',
    innovations: [
      'Published a published course text and student journals to bridge theoretical models and applied technical implementation',
      'Delivered face-to-face computer science courses specifically designed for deaf and hard-of-hearing students (University of Azad)',
      'Adapted complex mathematical programming problems (Hungarian method, North-West corner algorithm) into visual computational models'
    ]
  }
];

// ----------------------------------------------------
// INSTRUCTIONAL DESIGN ARTIFACTS
// ----------------------------------------------------
export const INSTRUCTIONAL_ARTIFACTS: InstructionalArtifact[] = [
  {
    id: 'art-storyline-js-tracker',
    title: 'Articulate Storyline Granular Interaction Tracker',
    type: 'Learning Analytics Engine',
    technologies: ['Articulate Storyline 360', 'JavaScript API', 'Google Sheets API', 'Webhooks'],
    description: 'A custom-coded tracking module embedded inside e-learning packages that silently logs click paths, time-on-task, hover latencies, branch choices, and formative quiz retries to an external analytics datastore.',
    pedagogicalFocus: 'Reveals latent learning difficulties and navigation bottlenecks in self-paced multimedia modules.',
    evidence: 'Deploys JavaScript trigger logic with millisecond timestamps, generating empirical interaction datasets for research analysis.'
  },
  {
    id: 'art-aims-special-needs',
    title: 'Acquiring Independent Money Skills (AIMS)',
    type: 'Accessible Financial Literacy Course',
    technologies: ['Articulate Rise', 'Storyline', 'Captivate', 'Accessible PDF'],
    description: 'An interactive, accessible online financial literacy curriculum specifically tailored for student populations with special academic and cognitive accommodation needs.',
    pedagogicalFocus: 'Structured micro-learning units with visual scaffolding, step-by-step simulations, and low-cognitive-load real-world scenario challenges.',
    evidence: 'Evaluated for screen-reader compatibility, keyboard navigation, and high-contrast accessibility compliance.'
  },
  {
    id: 'art-ai-tutor-scaffold',
    title: 'Contextual AI Scaffolding Tutor for Novice Programmers',
    type: 'Intelligent Scaffolding Prototype',
    technologies: ['LLM System Prompting', 'Python', 'Block-Based Computing', 'Rubric Guardrails'],
    description: 'A pedagogical conversational agent engineered to answer student programming inquiries with targeted hints, Socratic questions, and debugging checklists rather than pre-written answers.',
    pedagogicalFocus: 'Promotes metacognitive self-regulation, error comprehension, and systematic troubleshooting.',
    evidence: 'Informed empirical studies presented at AECT 2026, SITE 2026, and SSRN working papers.'
  },
  {
    id: 'art-academic-advising',
    title: 'Interactive Academic Advising Modules for Faculty',
    type: 'Professional Development Module',
    technologies: ['Articulate 360', 'Qualtrics', 'Multimedia Simulation'],
    description: 'Case-based simulation modules designed for faculty advisors to practice complex student advising scenarios, degree audit evaluations, and proactive student retention interventions.',
    pedagogicalFocus: 'Branching scenario learning where faculty decisions yield immediate diagnostic feedback and guidance.',
    evidence: 'Implemented within university administrative development units to enhance institutional advising consistency.'
  }
];

// ----------------------------------------------------
// ACADEMIC EDUCATION HISTORY
// ----------------------------------------------------
export const EDUCATION_HISTORY = [
  {
    degree: 'Ph.D. in Instructional Technology (EDIT)',
    institution: 'Texas Tech University, College of Education',
    location: 'Lubbock, TX, USA',
    period: '2023–2027 (Expected)',
    gpa: '3.9 / 4.0',
    notes: 'Recipient, D&G Cobb Scholarship Endowment (Feb 2024)',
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
    gpa: '4.0 / 4.0 (First-Class Honours)',
    coursework: [
      'Fuzzy Logic and Artificial Intelligence',
      'Management Information Systems (MIS)',
      'Enterprise Resource Planning (ERP)',
      'Knowledge Management',
      'Systems Analysis & Statistical Analysis',
      'Architectural & Strategic Data Systems',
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
// ACADEMIC CONTACT & PROFILE
// ----------------------------------------------------
export const PROFILE = {
  name: 'Masoud Askarnia',
  title: 'Doctoral Researcher | Graduate Instructor (GPTI)',
  department: 'Department of Curriculum and Instruction (Instructional Technology)',
  college: 'College of Education',
  university: 'Texas Tech University',
  location: 'Lubbock, Texas, USA',
  email: 'M.Askarnia@ttu.edu',
  phone: '(+1) 806 730 5645',
  office: 'College of Education, Texas Tech University',
  tagline: 'Designing AI-Enhanced Learning Experiences That Support Thinking, Problem-Solving, and Independent Learning.',
  bio: 'Masoud Askarnia is a doctoral researcher and Graduate Part-Time Instructor (GPTI) in Instructional Technology at Texas Tech University, with over a decade of teaching and instructional design experience across higher education. His scholarship bridges educational technology, cognitive scaffolding, and artificial intelligence in education. Masoud investigates how emerging AI learning companions can be designed to foster self-regulated learning, metacognition, and computational thinking rather than encouraging passive reliance. A Cochran Leadership Intern with the Association for Educational Communications and Technology (AECT) and President of the Education Graduate Student Organization (EGSO) at TTU, he actively serves national and regional scholarly communities through peer review, program coordination, and student governance advocacy.',
  links: {
    email: 'mailto:M.Askarnia@ttu.edu',
    googleScholar: 'https://scholar.google.com/citations?user=placeholder_masoud_askarnia',
    orcid: 'https://orcid.org/0009-0000-0000-0000',
    linkedIn: 'https://www.linkedin.com/in/masoud-askarnia',
    cvPdf: '/assets/aistudio/Masoud26sep_6a7c8baf.pdf'
  },
  metrics: {
    yearsTeaching: '10+',
    studentsTaught: '2,000+',
    papersAndPresentations: '20+',
    nationalAwards: '6+'
  }
};
