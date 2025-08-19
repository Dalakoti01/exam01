import { Job } from '../store/jobsStore';
import { NewsItem } from '../store/newsStore';
import { Notification } from '../store/notificationsStore';

// Mock job listings data
export const mockJobs: Job[] = [
  {
    id: '1',
    title: 'UPSC Civil Services Examination 2025',
    organization: 'Union Public Service Commission',
    location: 'All India',
    lastDate: '2025-06-15',
    category: 'Civil Services',
    eligibility: 'Graduate in any discipline, Age: 21-32 years',
    description: 'Applications are invited for Civil Services Examination 2025 for recruitment to various services including IAS, IPS, IFS and other central services.',
    applyLink: 'https://upsc.gov.in',
    postedDate: '2025-01-10',
    isNew: true,
    tags: ['UPSC', 'IAS', 'Civil Services']
  },
  {
    id: '2',
    title: 'SSC Combined Graduate Level Examination 2025',
    organization: 'Staff Selection Commission',
    location: 'All India',
    lastDate: '2025-05-20',
    category: 'Government Jobs',
    eligibility: 'Graduate in any discipline, Age: 18-32 years',
    description: 'Staff Selection Commission invites applications for Combined Graduate Level Examination for various Group B and C posts in different ministries and departments.',
    applyLink: 'https://ssc.nic.in',
    postedDate: '2025-01-15',
    isNew: true,
    tags: ['SSC', 'CGL', 'Group B', 'Group C']
  },
  {
    id: '3',
    title: 'IBPS PO Recruitment 2025',
    organization: 'Institute of Banking Personnel Selection',
    location: 'All India',
    lastDate: '2025-07-10',
    category: 'Banking',
    eligibility: 'Graduate in any discipline, Age: 20-30 years',
    description: 'IBPS invites applications for the recruitment of Probationary Officers in participating public sector banks.',
    applyLink: 'https://ibps.in',
    postedDate: '2025-02-01',
    isNew: false,
    tags: ['IBPS', 'Banking', 'PO', 'Probationary Officer']
  },
  {
    id: '4',
    title: 'Indian Railway Management Service 2025',
    organization: 'Railway Recruitment Board',
    location: 'All India',
    lastDate: '2025-08-15',
    category: 'Railways',
    eligibility: 'Graduate in Engineering/Commerce/Arts, Age: 21-30 years',
    description: 'Applications are invited for various posts in Indian Railway Management Service through UPSC Civil Services Examination.',
    applyLink: 'https://indianrailways.gov.in',
    postedDate: '2025-02-10',
    isNew: false,
    tags: ['Railways', 'IRMS', 'Railway Jobs']
  },
  {
    id: '5',
    title: 'SBI Clerk Recruitment 2025',
    organization: 'State Bank of India',
    location: 'All India',
    lastDate: '2025-04-30',
    category: 'Banking',
    eligibility: 'Graduate in any discipline, Age: 20-28 years',
    description: 'State Bank of India invites applications for the recruitment of Junior Associates (Customer Support & Sales) in clerical cadre.',
    applyLink: 'https://sbi.co.in',
    postedDate: '2025-01-20',
    isNew: true,
    tags: ['SBI', 'Banking', 'Clerk', 'Junior Associate']
  },
  {
    id: '6',
    title: 'NEET 2025 - National Eligibility cum Entrance Test',
    organization: 'National Testing Agency',
    location: 'All India',
    lastDate: '2025-03-15',
    category: 'Medical',
    eligibility: '10+2 with Physics, Chemistry, Biology, Age: No limit',
    description: 'National Eligibility cum Entrance Test for admission to MBBS, BDS, AYUSH and other medical courses in India.',
    applyLink: 'https://nta.ac.in',
    postedDate: '2025-01-05',
    isNew: true,
    tags: ['NEET', 'Medical', 'MBBS', 'Entrance Exam']
  },
  {
    id: '7',
    title: 'IIT-JEE Main 2025',
    organization: 'National Testing Agency',
    location: 'All India',
    lastDate: '2025-03-01',
    category: 'Engineering',
    eligibility: '10+2 with Physics, Chemistry, Mathematics, Age: No limit',
    description: 'Joint Entrance Examination for admission to undergraduate engineering programs at IITs, NITs, and other centrally funded technical institutions.',
    applyLink: 'https://jeemain.nta.nic.in',
    postedDate: '2025-01-02',
    isNew: true,
    tags: ['JEE', 'IIT', 'Engineering', 'Entrance Exam']
  },
  {
    id: '8',
    title: 'Delhi Police Constable Recruitment 2025',
    organization: 'Delhi Police',
    location: 'Delhi',
    lastDate: '2025-05-05',
    category: 'Police',
    eligibility: '10+2 Pass, Age: 18-25 years',
    description: 'Delhi Police invites applications for the recruitment of Constables (Executive) in Delhi Police.',
    applyLink: 'https://delhipolice.nic.in',
    postedDate: '2025-02-15',
    isNew: false,
    tags: ['Delhi Police', 'Constable', 'Police Jobs']
  },
  {
    id: '9',
    title: 'Indian Army Technical Entry Scheme 2025',
    organization: 'Indian Army',
    location: 'All India',
    lastDate: '2025-06-30',
    category: 'Defense',
    eligibility: '10+2 with Physics, Chemistry, Mathematics, Age: 16.5-19.5 years',
    description: 'Applications are invited from unmarried male candidates for 10+2 Technical Entry Scheme Course commencing in January 2026.',
    applyLink: 'https://joinindianarmy.nic.in',
    postedDate: '2025-02-20',
    isNew: false,
    tags: ['Indian Army', 'TES', 'Defense Jobs']
  },
  {
    id: '10',
    title: 'UGC NET June 2025',
    organization: 'National Testing Agency',
    location: 'All India',
    lastDate: '2025-04-10',
    category: 'Education',
    eligibility: 'Masters Degree with 55% marks, No age limit for Assistant Professor',
    description: 'National Eligibility Test for determining eligibility for Assistant Professor and Junior Research Fellowship in Indian universities and colleges.',
    applyLink: 'https://ugcnet.nta.nic.in',
    postedDate: '2025-01-25',
    isNew: true,
    tags: ['UGC NET', 'Assistant Professor', 'JRF', 'Education Jobs']
  }
];

// Mock news data
export const mockNews: NewsItem[] = [
  {
    id: '1',
    title: 'UPSC Announces Changes to Civil Services Examination Pattern',
    summary: 'The Union Public Service Commission has announced significant changes to the Civil Services Examination pattern starting from 2025.',
    content: 'The Union Public Service Commission (UPSC) has announced significant changes to the Civil Services Examination pattern that will be implemented from 2025. The changes include restructuring of the preliminary examination, modifications to the mains examination syllabus, and changes in the interview process. The commission stated that these changes aim to better assess the candidates\' analytical abilities and suitability for civil services. Aspirants are advised to familiarize themselves with the new pattern.',
    category: 'Exam Updates',
    date: '2025-01-15',
    imageUrl: 'https://images.pexels.com/photos/6146931/pexels-photo-6146931.jpeg',
    source: 'UPSC Official Website',
    url: 'https://upsc.gov.in'
  },
  {
    id: '2',
    title: 'SSC Releases Calendar for 2025-26 Recruitment Exams',
    summary: 'Staff Selection Commission has released the annual calendar for various recruitment examinations scheduled for 2025-26.',
    content: 'The Staff Selection Commission (SSC) has released its annual calendar detailing the schedule for various recruitment examinations to be conducted during 2025-26. The calendar includes dates for Combined Graduate Level Examination (CGL), Combined Higher Secondary Level Examination (CHSL), Junior Engineer Examination, and several other recruitments. Candidates planning to appear for these examinations are advised to plan their preparation accordingly.',
    category: 'Exam Schedule',
    date: '2025-01-20',
    imageUrl: 'https://images.pexels.com/photos/3243090/pexels-photo-3243090.jpeg',
    source: 'SSC Official Website',
    url: 'https://ssc.nic.in'
  },
  {
    id: '3',
    title: 'Government to Create 50,000 New Posts in Various Departments',
    summary: 'The central government has announced the creation of 50,000 new posts across various departments to boost employment.',
    content: 'In a major employment initiative, the central government has announced the creation of 50,000 new posts across various departments and ministries. The finance ministry has approved the proposal, which aims to strengthen the administrative framework and provide employment opportunities to the youth. Recruitment for these positions will be conducted through UPSC, SSC, and other recruitment agencies. The government spokesperson mentioned that the process will begin in the next financial year.',
    category: 'Government Jobs',
    date: '2025-02-05',
    imageUrl: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg',
    source: 'Ministry of Personnel',
    url: 'https://persmin.gov.in'
  },
  {
    id: '4',
    title: 'RBI to Conduct Recruitment for 2,000 Officers and Clerks',
    summary: 'Reserve Bank of India has announced a massive recruitment drive for 2,000 officers and clerks positions.',
    content: 'The Reserve Bank of India (RBI) has announced a massive recruitment drive to fill approximately 2,000 vacancies for officers and clerks. The central bank will conduct examinations for these positions in the coming months. This recruitment drive is part of RBI\'s plan to strengthen its workforce across various functions and locations. Detailed notifications with eligibility criteria, examination pattern, and application process will be released soon on the official website.',
    category: 'Banking Jobs',
    date: '2025-02-10',
    imageUrl: 'https://images.pexels.com/photos/936722/pexels-photo-936722.jpeg',
    source: 'RBI Official Website',
    url: 'https://rbi.org.in'
  },
  {
    id: '5',
    title: 'National Education Policy: 4-Year Undergraduate Programs to Be Implemented Across Universities',
    summary: 'Universities across India will implement 4-year undergraduate programs as per the National Education Policy 2020.',
    content: 'As per the National Education Policy 2020, universities across India are set to implement 4-year undergraduate programs from the academic year 2025-26. The University Grants Commission (UGC) has issued guidelines for the implementation of these programs, which will offer multiple exit options with appropriate certifications. Students can exit after one year with a certificate, after two years with a diploma, after three years with a bachelor\'s degree, or complete the full four years for a bachelor\'s degree with research.',
    category: 'Education',
    date: '2025-01-30',
    imageUrl: 'https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg',
    source: 'UGC',
    url: 'https://ugc.ac.in'
  },
  {
    id: '6',
    title: 'UPSC Introduces Digital Admit Cards with QR Code',
    summary: 'UPSC has introduced digital admit cards with QR codes for all its examinations starting from 2025.',
    content: 'The Union Public Service Commission (UPSC) has introduced digital admit cards with QR codes for all its examinations starting from 2025. This initiative aims to prevent forgery and streamline the verification process at examination centers. Candidates will be able to download these digital admit cards from the official website and present them either in digital format on their smartphones or as printed copies at the examination centers. The QR code will contain encrypted information about the candidate and the examination.',
    category: 'Exam Updates',
    date: '2025-02-15',
    imageUrl: 'https://images.pexels.com/photos/7516361/pexels-photo-7516361.jpeg',
    source: 'UPSC Official Website',
    url: 'https://upsc.gov.in'
  }
];

// Mock notifications data
export const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'New Job Alert',
    message: 'UPSC Civil Services Examination 2025 notification has been released. Apply before June 15, 2025.',
    type: 'job',
    date: '2025-01-10',
    isRead: false,
    link: '/jobs/1'
  },
  {
    id: '2',
    title: 'Result Declared',
    message: 'SSC CGL 2024 final results have been declared. Check your result now.',
    type: 'result',
    date: '2025-01-12',
    isRead: false,
    link: '/results'
  },
  {
    id: '3',
    title: 'Admit Card Available',
    message: 'Download your admit card for IBPS PO Preliminary Examination 2025.',
    type: 'admitCard',
    date: '2025-01-15',
    isRead: true,
    link: '/admit-cards'
  },
  {
    id: '4',
    title: 'Application Deadline',
    message: 'Last day to apply for SBI Clerk Recruitment 2025. Don\'t miss this opportunity.',
    type: 'job',
    date: '2025-01-20',
    isRead: false,
    link: '/jobs/5'
  },
  {
    id: '5',
    title: 'Profile Update',
    message: 'Your profile has been successfully updated with your educational qualifications.',
    type: 'system',
    date: '2025-01-22',
    isRead: true
  },
  {
    id: '6',
    title: 'New Job Recommendation',
    message: 'Based on your profile, we recommend checking the Indian Railway Management Service 2025.',
    type: 'job',
    date: '2025-02-10',
    isRead: false,
    link: '/jobs/4'
  }
];

// Mock results data
export const mockResults = [
  {
    id: '1',
    examName: 'SSC CGL 2024',
    resultDate: '2025-01-10',
    resultType: 'Final Result',
    downloadLink: '#'
  },
  {
    id: '2',
    examName: 'IBPS PO 2024',
    resultDate: '2025-01-05',
    resultType: 'Final Result',
    downloadLink: '#'
  },
  {
    id: '3',
    examName: 'UPSC Civil Services 2024',
    resultDate: '2024-12-20',
    resultType: 'Final Result',
    downloadLink: '#'
  },
  {
    id: '4',
    examName: 'RRB NTPC 2024',
    resultDate: '2024-12-15',
    resultType: 'Final Result',
    downloadLink: '#'
  }
];

// Mock admit cards data
export const mockAdmitCards = [
  {
    id: '1',
    examName: 'IBPS PO Preliminary Examination 2025',
    examDate: '2025-02-15',
    downloadLink: '#'
  },
  {
    id: '2',
    examName: 'SSC CHSL 2025',
    examDate: '2025-03-10',
    downloadLink: '#'
  },
  {
    id: '3',
    examName: 'UPSC NDA 2025',
    examDate: '2025-04-20',
    downloadLink: '#'
  }
];

// Mock syllabus data
export const mockSyllabus = [
  {
    id: '1',
    examName: 'UPSC Civil Services Examination',
    subjects: ['General Studies', 'CSAT', 'Optional Subject'],
    downloadLink: '#'
  },
  {
    id: '2',
    examName: 'SSC CGL',
    subjects: ['Quantitative Aptitude', 'English Language', 'General Intelligence', 'General Awareness'],
    downloadLink: '#'
  },
  {
    id: '3',
    examName: 'IBPS PO',
    subjects: ['Reasoning', 'Quantitative Aptitude', 'English Language', 'Computer Knowledge', 'Banking Awareness'],
    downloadLink: '#'
  }
];

// Mock answer keys data
export const mockAnswerKeys = [
  {
    id: '1',
    examName: 'SSC CGL Tier I 2025',
    examDate: '2025-02-05',
    releaseDate: '2025-02-10',
    downloadLink: '#'
  },
  {
    id: '2',
    examName: 'IBPS Clerk Preliminary 2025',
    examDate: '2025-01-25',
    releaseDate: '2025-01-30',
    downloadLink: '#'
  },
  {
    id: '3',
    examName: 'RRB Group D 2025',
    examDate: '2025-01-15',
    releaseDate: '2025-01-20',
    downloadLink: '#'
  }
];