import { Course } from '../components/CourseContext';

export const mockCourses: Course[] = [
  {
    id: 'cis-4120-001',
    code: 'CIS 4120',
    title: 'Introduction to Human Computer Interaction',
    section: '001',
    instructor: 'J. Shi',
    meetingTime: 'TR 1:45-3:14p',
    credits: 1,
    capacity: {
      current: 45,
      max: 50,
      status: 'open'
    },
    requiresPermission: false,
    description: 'This course introduces the fundamental concepts and techniques of human-computer interaction (HCI). Topics include user-centered design, prototyping, usability evaluation, and interface design principles. Students will learn to design and evaluate interactive systems through hands-on projects.',
    email: 'jshi@cis.upenn.edu',
    review: {
      difficulty: 2.8,
      workload: 8.5,
      rating: 4.2
    }
  },
  {
    id: 'psyc-2737-001',
    code: 'PSYC 2737',
    title: 'Judgment and Decisions',
    section: '001',
    instructor: 'Team',
    meetingTime: 'W 5:15-8:14p',
    credits: 1,
    capacity: {
      current: 72,
      max: 72,
      status: 'full'
    },
    requiresPermission: false,
    description: 'An exploration of how people make judgments and decisions under uncertainty. Topics include heuristics and biases, probability judgment, decision making under risk, and applications to real-world problems in medicine, law, and business.',
    email: 'psyc-dept@psych.upenn.edu',
    review: {
      difficulty: 3.1,
      workload: 10.2,
      rating: 4.5
    }
  },
  {
    id: 'ling-2170-301',
    code: 'LING 2170',
    title: 'Origins and Evolution of Language',
    section: '301',
    instructor: 'G. Roberts',
    meetingTime: 'TR 12-1:29p',
    credits: 1,
    capacity: {
      current: 35,
      max: 40,
      status: 'open'
    },
    requiresPermission: false,
    description: 'This course examines the origins and evolution of human language from biological, cognitive, and cultural perspectives. Topics include language acquisition, animal communication, language universals, and the role of culture in language change.',
    email: 'groberts@ling.upenn.edu',
    review: {
      difficulty: 2.5,
      workload: 7.0,
      rating: 4.0
    }
  },
  {
    id: 'phil-1800-301',
    code: 'PHIL 1800',
    title: 'Philosophy of Science',
    section: '301',
    instructor: 'M. Sidzinska',
    meetingTime: 'MW 1:45-3:14p',
    credits: 1,
    capacity: {
      current: 28,
      max: 30,
      status: 'open'
    },
    requiresPermission: false,
    description: 'An introduction to major philosophical issues in the natural and social sciences, including scientific explanation, confirmation, theory change, realism vs. instrumentalism, and the demarcation between science and pseudoscience.',
    email: 'msidzin@phil.upenn.edu',
    review: {
      difficulty: 3.4,
      workload: 9.5,
      rating: 3.8
    }
  },
  {
    id: 'cis-3200-001',
    code: 'CIS 3200',
    title: 'Introduction to Algorithms',
    section: '001',
    instructor: 'E. Waingarten',
    meetingTime: 'MW 3:30-4:59p',
    credits: 1,
    capacity: {
      current: 120,
      max: 120,
      status: 'full'
    },
    requiresPermission: false,
    description: 'Design and analysis of algorithms: worst-case and average-case analysis, recurrence relations, lower bounds, sorting and selection, dynamic programming, greedy algorithms, graph algorithms, NP-completeness.',
    email: 'ewaingart@cis.upenn.edu',
    review: {
      difficulty: 4.1,
      workload: 12.0,
      rating: 4.3
    }
  },
  {
    id: 'cis-5450-001',
    code: 'CIS 5450',
    title: 'Big Data Analytics',
    section: '001',
    instructor: 'Z. Ives',
    meetingTime: 'MW 5:15-6:44p',
    credits: 1,
    capacity: {
      current: 58,
      max: 60,
      status: 'waitlist'
    },
    requiresPermission: true,
    description: 'Methods and systems for analyzing large-scale data. Topics include MapReduce, Spark, streaming data systems, data mining, machine learning, and visualization. Students will work with real datasets on cloud computing platforms.',
    email: 'zives@cis.upenn.edu',
    review: {
      difficulty: 3.9,
      workload: 14.5,
      rating: 4.6
    }
  },
  {
    id: 'bepp-2500-001',
    code: 'BEPP 2500',
    title: 'Foundations of Data Science',
    section: '001',
    instructor: 'A. Chen',
    meetingTime: 'TR 10:15-11:44a',
    credits: 1,
    capacity: {
      current: 42,
      max: 50,
      status: 'open'
    },
    requiresPermission: false,
    description: 'Introduction to the core concepts and techniques of data science, including data manipulation, visualization, statistical inference, and predictive modeling. Programming in Python required.',
    email: 'achen@wharton.upenn.edu',
    review: {
      difficulty: 2.9,
      workload: 9.0,
      rating: 4.1
    }
  },
  {
    id: 'cis-4230-401',
    code: 'CIS 4230',
    title: 'Ethical Algorithm Design',
    section: '401',
    instructor: 'M. Kearns',
    meetingTime: 'TR 10:15-11:44a',
    credits: 1,
    capacity: {
      current: 35,
      max: 40,
      status: 'open'
    },
    requiresPermission: true,
    description: 'Explores the ethical implications of algorithm design and deployment, including fairness, accountability, transparency, and privacy. Students will analyze case studies and design algorithms that address ethical concerns.',
    email: 'mkearns@cis.upenn.edu',
    review: {
      difficulty: 3.5,
      workload: 10.0,
      rating: 4.7
    }
  }
];
