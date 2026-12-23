import type { SiteData } from "@/types/site";

export const SITE_DATA: SiteData = {
  siteConfig: {
    brandName: "Touch Abroad",
    tagline: "Flight to Your Dreams",
    email: "info@touchabroad.ca",
    phone: "+1 (289) 969-7018",
    whatsappNumber: "12899697018",
    officeAddress: "7560 Airport Rd, Unit 12, Mississauga, ON L4T 4H4, Canada",
    locatedIn: "Airport Business Complex",
    officeHours: "Mon to Friday 10:30 AM to 7 PM",
    weeklyHours: [
      { day: "Monday", hours: "10:30 AM – 7:00 PM" },
      { day: "Tuesday", hours: "10:30 AM – 7:00 PM" },
      { day: "Wednesday", hours: "10:30 AM – 7:00 PM" },
      { day: "Thursday", hours: "10:30 AM – 7:00 PM" },
      { day: "Friday", hours: "10:30 AM – 7:00 PM" },
      { day: "Saturday", hours: "Closed" },
      { day: "Sunday", hours: "Closed" },
    ],
    socialLinks: {
      facebook: "https://www.facebook.com",
      instagram: "https://www.instagram.com",
      linkedin: "https://www.linkedin.com",
      youtube: "https://www.youtube.com",
      tiktok: "https://www.tiktok.com",
    },
    seoDefaults: {
      title: "Touch Abroad Educational Services | Independent Admissions Consulting",
      description:
        "Rated 4.9★ across 384 Google reviews in Mississauga, ON. One-on-one admissions consulting, eligibility screening, and career pathway guidance for Healthcare, Early Childhood Education, Pharmacy, and TSSA Skilled Trades.",
    },
  },
  googleProfile: {
    businessName: "Touch Abroad Educational Services",
    categoryLabel: "Students Support Association • Mississauga, Ontario",
    locatedIn: "Airport Business Complex",
    rating: 4.9,
    totalReviews: 384,
    shareUrl: "https://share.google/qry6WImxMn3hnBNaZ",
    mapsUrl:
      "https://www.google.com/maps/place/Touch+Abroad+Educational+Services/data=!4m2!3m1!1s0x0:0xdf30b29fb9f562ba",
  },
  googleReviews: [
    {
      id: "gr-1",
      reviewerName: "gagandip singh",
      reviewerMeta: "Local Guide · 14 reviews",
      rating: 5,
      relativeTime: "Recent",
      quote:
        "I had an excellent experience with the admission process, thanks to Simar Anand. She was extremely professional, helpful, and supportive throughout the entire process of getting me admitted to the Gas Technician course. Simar patiently guided me through every step, explained all the necessary details, and made the admission process smooth and stress-free.",
    },
    {
      id: "gr-2",
      reviewerName: "Bakshinder Singh",
      reviewerMeta: "Google Review · 3 reviews",
      rating: 5,
      relativeTime: "8 months ago",
      quote:
        "I had a great experience with Touch Abroad Education Services. They supported me throughout my PSW course journey and made the whole process much easier and stress-free. Their team was very helpful, professional, and always available to answer my questions. They guided me step by step, from enrollment to completion.",
    },
    {
      id: "gr-3",
      reviewerName: "Md Zakaria Limon",
      reviewerMeta: "Google Review · 2 reviews",
      rating: 5,
      relativeTime: "8 months ago",
      quote:
        "I had a great experience with Touch Abroad Educational Services. The whole process was smooth, and they were very professional and supportive from start to finish. A special thanks to Jobanpreet Kaur for her amazing help and guidance. I highly recommend Touch Abroad Educational Services to anyone looking for reliable and honest educational consulting.",
    },
    {
      id: "gr-4",
      reviewerName: "Neetika Dhalla",
      reviewerMeta: "Google Review · 3 reviews",
      rating: 5,
      relativeTime: "8 months ago",
      quote:
        "I had a wonderful experience with Touch Abroad Educational Services. From the beginning, they were very professional, supportive, and easy to communicate with. A special thanks to Pawan, who guided me throughout the entire process. I received my offer letter without any delays. The whole process felt smooth and stress-free.",
    },
    {
      id: "gr-5",
      reviewerName: "Dapinder Sailbrah",
      reviewerMeta: "Google Review · 3 reviews",
      rating: 5,
      relativeTime: "8 months ago",
      quote:
        "I had a wonderful experience with Touch Abroad Educational Services. Their team is extremely knowledgeable and guided me step by step throughout my admission process. From selecting the right program to handling all the documentation, everything was managed smoothly and professionally.",
    },
    {
      id: "gr-6",
      reviewerName: "Arshdeep Singh",
      reviewerMeta: "Google Review",
      rating: 5,
      relativeTime: "Recent",
      quote:
        "Excellent service and outstanding support! The team is very helpful, professional, and knowledgeable. They make the entire process easy and stress-free. Highly recommended! I specifically thank Poonam for her cooperation for my filing.",
    },
  ],
  announcementBanner: {
    id: "banner-1",
    text: "Independent Admissions Consulting • Book your free 1-on-1 advisory session in Mississauga, ON.",
    ctaLabel: "Book Free Consultation",
    ctaHref: "/contact#consultation",
    active: true,
  },
  courses: [
    {
      id: "course-ecea",
      slug: "ecea-early-childhood-education-assistant",
      title: "ECEA – Early Childhood Education Assistant",
      shortTitle: "Early Childhood Education Assistant (ECEA)",
      category: "Early Childhood Education",
      location: "Mississauga, ON, Canada",
      duration: "Discussed in Consultation",
      durationWeeks: 0,
      hoursBreakdown: "Online Theory • With or Without Practicum Placement",
      deliveryMode: "Online Theory + Optional Practicum",
      credentialBadge: "With or Without Placement",
      tuitionNote:
        "Contact a Touch Abroad admissions advisor for current tuition fees and payment details.",
      overview:
        "An Early Childhood Education Assistant career pathway based in Mississauga, ON, combining structured online theory modules with the choice to enrol with or without a childcare practicum—making it accessible for learners both inside and outside Ontario.",
      highlights: [
        "Structured online early childhood theory modules",
        "Choose with or without practicum placement",
        "Accessible outside Ontario (no-placement option)",
      ],
      scheduleOptions: [],
      curriculum: [
        {
          title: "Online Theory Portion",
          detail: "4 structured online early childhood modules with weekly online assessments.",
        },
        {
          title: "Practicum Placement (Optional Track)",
          detail:
            "Choose the with-placement track for supervised early learning experience, or the without-placement track if residing outside Ontario.",
        },
      ],
      eligibility: [
        "Work Permit holders",
        "Permanent Residents",
        "Canadian Citizens",
        "Refugees",
        "Work Permit / Applied Status (Authorization Letter)",
        "Visitors",
        "Study Permit holders",
      ],
      documentsRequired: [
        "Passport",
        "PR Card (if applicable)",
        "Email ID",
        "10th & 12th Grade Documentation",
        "Canadian Study Transcripts (if applicable)",
      ],
      assessmentRules: [
        "Weekly online assessments across all 4 theory modules.",
        "If selecting the with-placement track, completion of the practicum placement and clearance documents is required.",
      ],
      careerOpportunities: [
        "Early Childhood Education Assistant (verify provincial/employer requirements)",
        "Childcare & Early Learning Support Staff",
      ],
      imageUrl: "/images/program-ecea.jpg",
      imagePosition: "object-[50%_42%]",
      featured: true,
      seoTitle: "ECEA Early Childhood Education Assistant",
      seoDescription:
        "Early Childhood Education Assistant (ECEA) pathway: structured online theory with or without childcare practicum—accessible across and outside Ontario.",
    },
    {
      id: "course-psw",
      slug: "personal-support-worker-psw",
      title: "Personal Support Worker (PSW)",
      shortTitle: "Personal Support Worker (PSW)",
      category: "Healthcare & Community",
      location: "Ontario, Canada",
      duration: "Discussed in Consultation",
      durationWeeks: 0,
      hoursBreakdown: "Live Online Theory + Practical Training + Care Facility Co-op",
      deliveryMode: "Live Online Theory + Practical Labs + Co-op",
      credentialBadge: "NACC Exam Pathway",
      tuitionNote:
        "Contact a Touch Abroad admissions advisor for current tuition fees and payment schedule details.",
      additionalExpenses: [
        "Medical examination",
        "Vulnerable Sector Check (accepted from Ontario only)",
        "N95 mask fit testing",
        "COVID-19 dose/vaccination, if required",
        "First Aid and CPR Level C (Intermediate/Standard)",
      ],
      overview:
        "Designed for students who want to work in care facilities supporting residents who are mostly 65 years of age or older. Helps prepare for the NACC exam and is recognized in every Canadian province except Quebec.",
      highlights: [
        "Live online instruction with structured PDF study material",
        "Care facility co-op placement & NACC exam pathway",
        "Recognized across every Canadian province except Quebec",
      ],
      scheduleOptions: [],
      curriculum: [
        {
          title: "Live Online Theory Portion",
          detail: "Live online classes with PDF study material provided; no recorded sessions.",
        },
        {
          title: "Practical Training Component",
          detail: "Guided orientation and hands-on skills sessions — details reviewed in consultation.",
        },
        {
          title: "Co-op Placement in Care Facilities",
          detail:
            "Placements are arranged near your postal code (retirement homes or other care facilities; placement in a specific type of facility is not guaranteed). Earlier document submission provides more placement options.",
        },
      ],
      eligibility: [
        "Work Permit holders (valid for 1.5+ years for PR purposes; open work permit)",
        "Work Permit / Applied Status (Authorization Letter)",
        "Proof of PR application",
        "Canadian Citizens",
        "Refugee status",
      ],
      ineligible: [
        "Pregnant women (cannot take required vaccine); breastfeeding applicants may be eligible only after doctor consultation",
        "Applicants whose work permit is valid for less than 1.5 years (for PR purposes)",
        "Closed work permit holders",
        "Applicants with a dummy work permit",
        "Applicants with a bridging work permit",
        "Visitors",
      ],
      documentsRequired: [
        "10th and 12th grade transcripts",
        "Highest educational qualification (college/university transcripts and degree)",
        "Documents for all Canadian studies completed (transcripts, completion letters, degrees)",
        "Passport (front and back pages)",
        "IELTS / PTE / CELPIP results (expired results accepted if not more than 3 years old)",
        "Proof of Status in Canada (Work permit, Proof of PR application, Canadian citizenship, or Refugee status)",
        "Email, Phone number, Address, and Payment screenshots",
      ],
      assessmentRules: [
        "200 multiple-choice questions (PDF study material provided).",
        "Three attempts only.",
        "Minimum passing mark of 65% required.",
        "Note: Previous students may be contacted to help with a work reference, with no commitment or guarantee.",
      ],
      careerOpportunities: [
        "Care Facility Personal Support Worker (caring for residents mostly 65+)",
        "NACC-Recognized Support Care Roles (all provinces except Quebec)",
      ],
      imageUrl: "/images/program-psw.jpg",
      imagePosition: "object-[50%_25%]",
      featured: true,
      seoTitle: "Personal Support Worker (PSW) Program | Ontario",
      seoDescription:
        "PSW career pathway in Ontario with live online theory, clinical co-op placement, and NACC exam prep. Review strict eligibility & apply via Touch Abroad.",
    },
    {
      id: "course-pharmacy",
      slug: "pharmacy-assistant-program",
      title: "Pharmacy Assistant Program",
      shortTitle: "Pharmacy Assistant",
      category: "Healthcare & Community",
      location: "Mississauga, ON, Canada",
      duration: "Discussed in Consultation",
      durationWeeks: 0,
      hoursBreakdown: "Online Theory + Kroll Software • With or Without Placement",
      deliveryMode: "Online Theory + Kroll Software + Optional Practicum",
      credentialBadge: "Kroll / TELUS Health Training",
      tuitionNote:
        "Contact a Touch Abroad admissions advisor for current tuition fees and payment details.",
      overview:
        "A Pharmacy Assistant career pathway equipping students with foundational dispensary skills alongside Kroll Pharmacy Management Software resources provided through TELUS Health—available with or without a supervised practicum placement so students outside Ontario can also enrol.",
      highlights: [
        "Kroll Pharmacy Software training via TELUS Health",
        "Choose with or without practicum placement",
        "Accessible outside Ontario (no-placement option)",
      ],
      scheduleOptions: [],
      curriculum: [
        {
          title: "Theory & Kroll Software Training",
          detail:
            "4 online modules with Kroll Pharmacy Management Software resources via TELUS Health and weekly online tests.",
        },
        {
          title: "Practicum Placement (Optional Track)",
          detail:
            "Choose the with-placement track for supervised retail/community pharmacy experience, or the without-placement track if located outside Ontario.",
        },
      ],
      eligibility: [
        "Work Permit holders",
        "Permanent Residents",
        "Canadian Citizens",
        "Refugees",
        "Work Permit / Applied Status (Authorization Letter)",
        "Visitors",
        "Study Permit holders",
      ],
      documentsRequired: [
        "Passport",
        "PR Card (if applicable)",
        "Email ID",
        "10th & 12th Grade Documentation",
        "Canadian Study Transcripts (if applicable)",
      ],
      assessmentRules: [
        "Weekly online assessments throughout the theory portion.",
        "If choosing the with-placement track, completion of the pharmacy practicum placement is required.",
      ],
      careerOpportunities: [
        "Pharmacy Assistant in retail or community pharmacies (verify employer requirements)",
      ],
      imageUrl: "/images/program-pharmacy-assistant.jpg",
      imagePosition: "object-[50%_20%]",
      featured: true,
      seoTitle: "Pharmacy Assistant Program | Mississauga",
      seoDescription:
        "Pharmacy Assistant program featuring Kroll Pharmacy Management Software training via TELUS Health—available with or without a practicum placement for students inside and outside Ontario.",
    },
    {
      id: "course-gas-g3",
      slug: "gas-technician-g3",
      title: "Gas Technician Program - G3",
      shortTitle: "Gas Technician - G3",
      category: "Skilled Trades & HVAC",
      location: "Mississauga, ON, Canada",
      duration: "Discussed in Consultation",
      durationWeeks: 0,
      hoursBreakdown: "TSSA G3 Theory Modules + Practical Lab Assessment",
      deliveryMode: "Online Theory + Practical Labs & Exams",
      credentialBadge: "G3 — TSSA Approved",
      tuitionNote:
        "Contact a Touch Abroad admissions advisor for current tuition fees and payment schedule details.",
      overview:
        "A G3-TSSA Approved foundational gas technician training program in Mississauga, ON, combining structured online theory with hands-on practical lab training and assessments.",
      highlights: [
        "G3 — TSSA Approved certification pathway",
        "9 foundational theory modules + practical training",
        "Required gateway credential before Gas Technician G2",
      ],
      scheduleOptions: [],
      curriculum: [
        {
          title: "9 Core Theory Modules",
          detail: "Delivered online via structured instructional modules.",
        },
        {
          title: "Practical Lab Component",
          detail: "Hands-on lab training and practical assessments.",
        },
      ],
      eligibility: [
        "Work Permit holders",
        "Permanent Residents",
        "Canadian Citizens",
        "Refugees",
        "Work Permit / Applied Status (Authorization Letter)",
        "Visitors",
        "Study Permit holders",
      ],
      documentsRequired: [
        "Passport",
        "PR Card (if applicable)",
        "Email ID",
        "10th & 12th Grade Documentation",
        "Canadian Study transcripts (if applicable)",
      ],
      assessmentRules: [
        "75% minimum score required to pass assessments.",
        "Retake Policy: If the first attempt is unsuccessful, a second attempt is needed to pass.",
        "75% attendance is mandatory for course completion — attendance below 75% makes the student ineligible for the TSSA exam.",
      ],
      careerOpportunities: [
        "Entry-level Gas Technician Helper / Apprentice Pathway (with valid G3 TSSA certification)",
        "Prerequisite pathway toward Gas Technician G2 (Advanced)",
      ],
      imageUrl: "/images/program-gas-g3.jpg",
      imagePosition: "object-[50%_40%]",
      featured: true,
      seoTitle: "Gas Technician G3 (TSSA Approved)",
      seoDescription:
        "G3 TSSA-approved Gas Technician program in Mississauga. Review eligibility, documents, and TSSA exam rules.",
    },
    {
      id: "course-gas-g2",
      slug: "gas-technician-g2",
      title: "Gas Technician - G2",
      shortTitle: "Gas Technician - G2",
      category: "Skilled Trades & HVAC",
      location: "Mississauga, ON, Canada",
      duration: "Discussed in Consultation",
      durationWeeks: 0,
      hoursBreakdown: "Advanced TSSA G2 Theory Modules + Practical Lab Assessment",
      deliveryMode: "Online Theory + Practical Labs & Exams",
      credentialBadge: "G2 — TSSA Approved (Advanced)",
      tuitionNote:
        "Contact a Touch Abroad admissions advisor for current tuition fees and payment schedule details.",
      overview:
        "An advanced G2 — TSSA Approved program (G2 > G3 Advanced) in Mississauga, ON, spanning 15 advanced modules and hands-on lab training to prepare graduates for full HVAC and gas service careers.",
      highlights: [
        "G2 — TSSA Approved advanced HVAC pathway",
        "15 advanced gas systems modules + practical labs",
        "Prepares graduates for residential & commercial gas service",
      ],
      scheduleOptions: [],
      curriculum: [
        {
          title: "15 Advanced Theory Modules",
          detail: "Comprehensive online instruction covering advanced gas systems and codes.",
        },
        {
          title: "Practical Lab & Assessment Component",
          detail: "Hands-on practical training and licensing exam preparation.",
        },
      ],
      eligibility: [
        "Valid G3 License or G3 course completion letter required",
        "Work Permit holders",
        "Permanent Residents",
        "Canadian Citizens",
        "Refugees",
        "Work Permit / Applied Status (Authorization Letter)",
        "Visitors",
        "Study Permit holders",
      ],
      documentsRequired: [
        "Valid G3 License or G3 course completion letter",
        "Passport",
        "PR Card (if applicable)",
        "Email ID",
        "10th & 12th Grade Documentation",
        "Canadian Study transcripts (if applicable)",
      ],
      assessmentRules: [
        "75% minimum score required to pass assessments (if the first attempt is unsuccessful, a second attempt is needed to pass).",
        "75% attendance is mandatory — attendance below 75% makes the student ineligible for the TSSA exam.",
      ],
      careerOpportunities: [
        "Gas Technician",
        "Heating & Furnace Technician",
        "HVAC Service Technician",
        "Furnace Installation Technician",
        "Gas Appliance Technician",
        "Residential HVAC Technician",
        "Commercial HVAC Technician",
        "Heating Systems Technician",
      ],
      imageUrl: "/images/program-gas-g2.jpg",
      imagePosition: "object-[50%_30%]",
      featured: true,
      seoTitle: "Gas Technician G2 (TSSA Approved)",
      seoDescription:
        "Advanced G2 TSSA-approved Gas Technician program in Mississauga. View eligibility, G3 prerequisite, and career roles.",
    },
    {
      id: "course-hydronic",
      slug: "hydronic-heating-system-certificate",
      title: "Hydronic Heating System Certificate",
      shortTitle: "Hydronic Heating System (Heated Driveway)",
      category: "Skilled Trades & HVAC",
      location: "Ontario, Canada",
      duration: "Discussed in Consultation",
      durationWeeks: 0,
      hoursBreakdown: "Online Theory + Hands-On Practical Lab & Final Assessment",
      deliveryMode: "Online Theory + Practical Lab Assessment",
      credentialBadge: "Skilled Trade Certificate",
      tuitionNote:
        "Contact a Touch Abroad admissions advisor for current tuition fees and payment schedule details.",
      overview:
        "Build the practical fundamentals of electric heating and snow-melting systems, including indoor and outdoor heated flooring, driveways, installation, controls, and maintenance.",
      highlights: [
        "Focused Hydronic & Electric Heating trade certificate",
        "Combines online theory with hands-on practical training",
        "Covers heated flooring, driveways & snow-melt controls",
      ],
      scheduleOptions: [],
      curriculum: [
        {
          title: "Online Theory Portion",
          detail: "Fundamentals of electric heating, snow-melting systems, controls, and maintenance.",
        },
        {
          title: "Mid-Course Practical Lab",
          detail: "Hands-on training on heated flooring and driveway control systems.",
        },
        {
          title: "Final Practical & Written Assessment",
          detail: "Comprehensive final practical and written competency test.",
        },
      ],
      eligibility: [
        "Work Permit holders",
        "Permanent Residents",
        "Canadian Citizens",
        "Refugees",
        "Work Permit / Applied Status (Authorization Letter)",
        "Visitors",
        "Study Permit holders",
      ],
      documentsRequired: [
        "Passport",
        "PR Card (if applicable)",
        "Email ID",
        "10th & 12th Grade Documentation",
        "Canadian Study Documentation (if applicable)",
      ],
      assessmentRules: [
        "Students must maintain a minimum of 75% attendance across the program.",
        "Mandatory completion of practical lab and final written/practical assessments.",
      ],
      careerOpportunities: [
        "Hydronic & Electric Heated Flooring Installation Support",
        "Snow-Melting & Heated Driveway Systems Controls & Maintenance",
      ],
      imageUrl: "/images/program-hydronic.jpg",
      imagePosition: "object-[50%_78%]",
      featured: true,
      seoTitle: "Hydronic Heating System Certificate | Heated Driveway Program",
      seoDescription:
        "Hydronic Heating & Heated Driveway Certificate in Ontario: online theory plus hands-on practical training and final competency assessment.",
    },
  ],
  faqs: [
    {
      id: "faq-1",
      category: "Eligibility & Permits",
      sortOrder: 1,
      question: "Who is eligible to enrol in Touch Abroad featured programs?",
      answer:
        "ECEA, Pharmacy Assistant, Gas Technician (G3 & G2), and Hydronic Heating accept Work Permit holders, Permanent Residents, Citizens, Refugees, Work Permit / Applied Status (Authorization Letter), Visitors, and Study Permit holders (with G2 additionally requiring a valid G3 license or G3 course completion letter).",
    },
    {
      id: "faq-2",
      category: "Programs",
      sortOrder: 2,
      question: "How does Touch Abroad help me select the right program?",
      answer:
        "Book a free 1-on-1 consultation with a Touch Abroad admissions advisor to review your academic transcripts, Canadian permit eligibility, program durations, practical/lab visit requirements, and career goals privately.",
    },
    {
      id: "faq-3",
      category: "Placements & Exams",
      sortOrder: 3,
      question: "What placement clearance documents are required and when are they due?",
      answer:
        "For ECEA and Pharmacy Assistant, you must submit a Vulnerable Sector Check (VSC), CPR Level C Certificate, and Mask Fit Certificate within 30–40 days of enrolment. For PSW, medical exam, Ontario-only VSC, N95 mask fit, COVID-19 dose (if required), and First Aid & CPR Level C clearances should be submitted within 45 days of enrolment.",
    },
    {
      id: "faq-4",
      category: "Placements & Exams",
      sortOrder: 4,
      question: "What are the attendance and passing requirements for Gas Technician G3 & G2?",
      answer:
        "Both Gas Technician G3 and G2 require mandatory 75% attendance and a minimum passing score of 75%. If the first exam attempt is unsuccessful, a second attempt is needed to pass, and attendance below 75% makes a student ineligible for the TSSA exam.",
    },
    {
      id: "faq-5",
      category: "Programs",
      sortOrder: 5,
      question: "Do I need a G3 license before enrolling in Gas Technician G2?",
      answer:
        "Not necessarily. Students who have completed their G3 course but have not yet taken the G3 exam can still enrol in Gas Technician - G2 by submitting a G3 course completion letter issued by their previous college or training institute (or a valid G3 license).",
    },
    {
      id: "faq-6",
      category: "Consultations",
      sortOrder: 6,
      question: "Does Touch Abroad guarantee admission, visas, or employment?",
      answer:
        "No. Touch Abroad provides independent educational counselling, eligibility assessment, and enrolment guidance. Final admissions decisions, academic evaluations, licensing exams (such as TSSA or NACC), and employer hiring decisions remain strictly with the delivering academic providers, regulatory bodies, and employers.",
    },
  ],
  articles: [
    {
      id: "art-1",
      slug: "gas-technician-g3-to-g2-ontario-guide",
      title: "Understanding the Gas Technician G3 to G2 Pathway in Ontario",
      category: "Skilled Trades",
      readTime: "5 min read",
      publishedAt: "2026-11-15",
      updatedAt: "2026-12-16",
      author: "Touch Abroad Admissions Advisory Team",
      imageUrl: "/images/blog-gas-pathway.jpg",
      imagePosition: "object-[50%_55%]",
      imageAlt:
        "HVAC digital dual-port manometer, brass gas pressure regulator, copper and black-iron fittings, and safety glasses over a technical blueprint",
      seoTitle:
        "Gas Technician G3 to G2 Pathway in Ontario (Licensing & TSSA Rules)",
      seoDescription:
        "Complete guide to advancing from Gas Technician G3 to G2 in Ontario: theory vs. practical focus, 75% TSSA attendance rules, and HVAC career paths.",
      keywords: [
        "Gas Technician G3 Ontario",
        "Gas Technician G2 Ontario",
        "TSSA approved gas technician",
        "G3 to G2 pathway Mississauga",
        "HVAC technician training Ontario",
      ],
      excerpt:
        "Compare G3 foundational licensing, G2 advanced scope, 75% TSSA attendance benchmarks, and HVAC career roles across Ontario.",
      keyTakeaways: [
        "Gas Technician G3 is the foundational TSSA-approved entry credential required before G2.",
        "Gas Technician G2 builds across 15 advanced modules and requires a valid G3 license or a G3 course completion letter at enrolment.",
        "Both G3 and G2 enforce a 75% mandatory attendance rule and a 75% minimum passing mark for TSSA exam eligibility.",
      ],
      sections: [
        {
          heading: "Why Ontario Gas Technicians Start with G3 Before Advancing to G2",
          paragraphs: [
            "In Ontario, natural gas and HVAC licensing follows the Technical Standards and Safety Authority (TSSA) progression. Students start by earning their entry-level G3 credential before advancing to the G2 certificate, which unlocks full residential and commercial servicing privileges.",
            "During a 1-on-1 consultation, Touch Abroad advisors walk applicants through exact course durations, practical lab requirements, and licensing exam criteria so every student knows what to expect.",
          ],
          links: [
            {
              label: "Explore Gas Technician Program - G3",
              href: "/courses/gas-technician-g3",
            },
            {
              label: "Explore Gas Technician - G2",
              href: "/courses/gas-technician-g2",
            },
          ],
        },
        {
          heading: "G3 vs. G2 Curriculum Scope & Training Progression",
          paragraphs: [
            "Gas Technician G3 introduces fuel safety fundamentals across 9 core theory modules paired with hands-on practical lab training.",
            "After earning a G3 license—or submitting a G3 course completion letter from their previous college or training institute—students can advance into Gas Technician G2 across 15 gas systems modules and practical assessments. Exact program durations and lab visit details are shared privately with applicants during advising.",
          ],
          bullets: [
            "G3 Scope: 9 Core Theory Modules + Practical Training",
            "G2 Scope: 15 Advanced Modules + Practical Assessments",
            "Prerequisite for G2: Valid G3 license or G3 course completion letter",
          ],
        },
        {
          heading: "75% TSSA Attendance & Assessment Rules You Must Meet",
          paragraphs: [
            "Both programs apply strict TSSA standards: at least 75% attendance is mandatory, and falling below 75% makes a student ineligible for the TSSA exam. A minimum passing score of 75% is also required, with a second attempt needed to pass if the first exam attempt is unsuccessful.",
          ],
          links: [
            {
              label: "Book a Free Trades Eligibility Consultation",
              href: "/contact#consultation",
            },
          ],
        },
      ],
      relatedCourseSlugs: [
        "gas-technician-g3",
        "gas-technician-g2",
        "hydronic-heating-system-certificate",
      ],
      backlinks: [
        {
          label: "Gas Technician Program - G3 Overview",
          href: "/courses/gas-technician-g3",
          description: "Compare modules, eligibility, and required documents.",
        },
        {
          label: "Gas Technician - G2 Program Overview",
          href: "/courses/gas-technician-g2",
          description: "Review the 15-module advanced curriculum and G3 prerequisite rules.",
        },
        {
          label: "Technical Standards and Safety Authority (TSSA)",
          href: "https://www.tssa.org",
          external: true,
          description: "Official Ontario fuel safety and Gas Technician certification regulator.",
        },
        {
          label: "Work Permit, PR & Visitor Eligibility Guide",
          href: "/resources/work-permit-pr-visitor-eligibility-ontario-programs",
          description: "Check which Canadian statuses are eligible across Touch Abroad pathways.",
        },
      ],
    },
    {
      id: "art-2",
      slug: "psw-vs-ecea-vs-pharmacy-assistant-ontario",
      title: "Comparing Healthcare & Community Programs: ECEA, Pharmacy Assistant & PSW",
      category: "Healthcare & Community",
      readTime: "5 min read",
      publishedAt: "2026-11-28",
      updatedAt: "2026-12-16",
      author: "Touch Abroad Admissions Advisory Team",
      imageUrl: "/images/blog-healthcare-comparison.jpg",
      imagePosition: "object-[50%_45%]",
      imageAlt:
        "Diverse adult learners collaborating with laptops and notebooks during an adult career pathway study session",
      seoTitle:
        "ECEA vs. Pharmacy Assistant vs. PSW Programs in Ontario | Touch Abroad",
      seoDescription:
        "Side-by-side comparison of ECEA, Pharmacy Assistant, and Personal Support Worker (PSW) programs in Ontario: NACC vs. Kroll training, placement focus, and permit criteria.",
      keywords: [
        "PSW vs ECEA Ontario",
        "Pharmacy Assistant vs PSW Mississauga",
        "NACC PSW program Ontario",
        "Healthcare career programs Ontario",
        "ECEA course Mississauga",
      ],
      excerpt:
        "Compare practicum focus, NACC vs. Kroll highlights, and permit eligibility rules before choosing your program.",
      keyTakeaways: [
        "ECEA and Pharmacy Assistant offer online theory with a choice of with-placement or without-placement tracks—making them accessible even outside Ontario.",
        "PSW combines live online theory, practical training, and care facility co-op preparation for the NACC exam.",
        "PSW enforces strict open work-permit validity rules (1.5+ years for PR purposes), whereas ECEA and Pharmacy Assistant accept broader permit statuses.",
      ],
      sections: [
        {
          heading: "How Structure and Practical Training Compare",
          paragraphs: [
            "Working adults and newcomers across Canada frequently compare ECEA, Pharmacy Assistant, and Personal Support Worker (PSW) because all three pair structured online theory with hands-on placement pathways.",
            "ECEA focuses on early learning and childcare classroom readiness, while Pharmacy Assistant builds retail dispensary fundamentals alongside Kroll software. For both ECEA and Pharmacy Assistant, students can choose between a with-placement or without-placement track—making both programs accessible to learners outside Ontario who cannot complete an in-person placement.",
            "Personal Support Worker (PSW) blends live online instruction (no recorded sessions) with practical lab preparation and a care facility co-op—our advisors share full duration and visit details directly during your consultation.",
          ],
          links: [
            {
              label: "View ECEA Program Details",
              href: "/courses/ecea-early-childhood-education-assistant",
            },
            {
              label: "View Personal Support Worker (PSW) Details",
              href: "/courses/personal-support-worker-psw",
            },
          ],
        },
        {
          heading: "Career Focus: NACC Recognition vs. Kroll Dispensary Software",
          paragraphs: [
            "PSW prepares graduates for the NACC examination (200 multiple-choice questions, 65% pass mark, 3 attempts), recognized in every Canadian province except Quebec for care facility roles supporting seniors mostly 65+.",
            "Pharmacy Assistant includes training with Kroll Pharmacy Management Software provided directly through TELUS Health for institutions, while ECEA focuses on classroom readiness for early childhood support roles.",
          ],
          links: [
            {
              label: "Explore Pharmacy Assistant Program",
              href: "/courses/pharmacy-assistant-program",
            },
          ],
        },
        {
          heading: "Eligibility Differences That Affect Enrolment",
          paragraphs: [
            "Unlike ECEA and Pharmacy Assistant—which accept Work Permit holders, Permanent Residents, Citizens, Refugees, Applied Status, Visitors, and Study Permit holders—PSW requires an open work permit valid for 1.5+ years (for PR purposes), PR application proof, citizenship, or refugee status, and involves separate clinical clearance expenses.",
          ],
        },
      ],
      relatedCourseSlugs: [
        "ecea-early-childhood-education-assistant",
        "personal-support-worker-psw",
        "pharmacy-assistant-program",
      ],
      backlinks: [
        {
          label: "Personal Support Worker (PSW) Guide",
          href: "/courses/personal-support-worker-psw",
          description: "Review live theory, co-op details, and NACC exam rules.",
        },
        {
          label: "ECEA – Early Childhood Education Assistant",
          href: "/courses/ecea-early-childhood-education-assistant",
          description: "Explore early childhood modules and practicum guidelines.",
        },
        {
          label: "National Association of Career Colleges (NACC)",
          href: "https://www.nacc.ca",
          external: true,
          description: "National association administering the NACC PSW examination.",
        },
        {
          label: "Practicum Clearance Checklist (VSC, CPR & Mask Fit)",
          href: "/resources/practicum-clearance-checklist-vsc-cpr-mask-fit",
          description: "Understand 30–45 day placement clearance deadlines.",
        },
      ],
    },
    {
      id: "art-3",
      slug: "practicum-clearance-checklist-vsc-cpr-mask-fit",
      title: "Practicum Clearance Checklist: VSC, CPR Level C & Mask Fit Deadlines",
      category: "Admissions Tips",
      readTime: "4 min read",
      publishedAt: "2026-12-05",
      updatedAt: "2026-12-16",
      author: "Touch Abroad Admissions Advisory Team",
      imageUrl: "/images/blog-clearance-checklist.jpg",
      imagePosition: "object-[50%_35%]",
      imageAlt:
        "Healthcare student practicing CPR Level C compressions on a training manikin beside an N95 mask fit respirator and instructor",
      seoTitle:
        "Practicum Clearance Checklist: VSC, CPR Level C & Mask Fit (30–45 Days)",
      seoDescription:
        "Stay on track for ECEA, Pharmacy Assistant, and PSW placements: exact deadlines for Vulnerable Sector Checks (VSC), CPR Level C, N95 Mask Fit, and medical forms.",
      keywords: [
        "Vulnerable Sector Check Ontario placement",
        "CPR Level C Mask Fit ECEA PSW",
        "PSW co-op clearance documents",
        "Practicum documents deadline 30 days",
        "Mississauga placement readiness",
      ],
      excerpt:
        "How submitting Vulnerable Sector Checks, CPR Level C, and Mask Fit certificates within 30–45 days protects your placement options.",
      keyTakeaways: [
        "ECEA and Pharmacy Assistant students must submit VSC, CPR Level C, and Mask Fit within 30–40 days of enrolment.",
        "PSW students must submit Ontario-only VSC, medical examination, N95 mask fit, COVID-19 dose (if required), and First Aid & CPR Level C within 45 days.",
        "Submitting placement clearances early maximizes your available practicum and co-op location choices.",
      ],
      sections: [
        {
          heading: "Why Placement Clearances Have Strict 30 to 45 Day Deadlines",
          paragraphs: [
            "For PSW co-op placements—and for ECEA and Pharmacy Assistant learners choosing the with-placement track—childcare centres, retail pharmacies, and care facilities require verified safety and health clearances before confirming a student's start date.",
            "Missing your clearance window can delay placement scheduling or limit nearby host site options.",
          ],
        },
        {
          heading: "ECEA & Pharmacy Assistant Requirements (When Selecting Placement)",
          paragraphs: [
            "For ECEA and Pharmacy Assistant learners who select the with-placement option, a straightforward 3-document placement checklist must be submitted within 30 to 40 days of enrolment (students taking the without-placement track outside Ontario do not need an in-person placement):",
          ],
          bullets: [
            "Vulnerable Sector Check (VSC)",
            "CPR Level C Certificate",
            "Mask Fit Certificate",
          ],
          links: [
            {
              label: "See ECEA Clearance & Practicum Details",
              href: "/courses/ecea-early-childhood-education-assistant",
            },
            {
              label: "See Pharmacy Assistant Clearance Details",
              href: "/courses/pharmacy-assistant-program",
            },
          ],
        },
        {
          heading: "PSW Co-op Clearance Requirements (Within 45 Days)",
          paragraphs: [
            "Because PSW involves a clinical care facility co-op, the clearance list is broader and additional clearance fees vary separately from tuition:",
          ],
          bullets: [
            "Medical examination form",
            "Vulnerable Sector Check (accepted from Ontario only)",
            "N95 mask fit testing certificate",
            "COVID-19 dose/vaccination (if required)",
            "First Aid & CPR Level C (Intermediate/Standard)",
          ],
        },
      ],
      relatedCourseSlugs: [
        "ecea-early-childhood-education-assistant",
        "pharmacy-assistant-program",
        "personal-support-worker-psw",
      ],
      backlinks: [
        {
          label: "Personal Support Worker (PSW) Co-op Rules",
          href: "/courses/personal-support-worker-psw",
          description: "Review all 5 PSW clearance items and co-op shift schedules.",
        },
        {
          label: "Request a Placement Readiness Consultation",
          href: "/contact#consultation",
          description: "Speak with an advisor to plan your 30–45 day clearance timeline.",
        },
        {
          label: "Compare Healthcare & Community Programs",
          href: "/resources/psw-vs-ecea-vs-pharmacy-assistant-ontario",
          description: "See side-by-side career focus and practicum structures.",
        },
      ],
    },
    {
      id: "art-4",
      slug: "hydronic-heating-heated-driveway-certificate-guide",
      title: "Inside the Hydronic Heating & Heated Driveway Certificate",
      category: "Skilled Trades",
      readTime: "4 min read",
      publishedAt: "2026-12-09",
      updatedAt: "2026-12-16",
      author: "Touch Abroad Admissions Advisory Team",
      imageUrl: "/images/blog-hydronic-systems.jpg",
      imagePosition: "object-[50%_45%]",
      imageAlt:
        "Brushed brass radiant hydronic heating manifolds with temperature gauges, zone actuators, and red PEX-A floor heating pipes",
      seoTitle:
        "Hydronic Heating & Heated Driveway Certificate | Ontario Guide",
      seoDescription:
        "Learn what the Hydronic Heating System Certificate covers: online theory, practical hands-on training, controls, and 75% attendance rules.",
      keywords: [
        "Hydronic Heating System Certificate",
        "Heated driveway course Ontario",
        "Snow melting heating system training",
        "Trades certificate Mississauga",
        "Hydronic radiant floor heating course",
      ],
      excerpt:
        "See how online theory and practical lab assessments cover electric heating and snow-melting driveway systems.",
      keyTakeaways: [
        "The Hydronic Heating System Certificate builds practical fundamentals in heated flooring and snow-melting systems.",
        "Curriculum combines structured online theory with hands-on practical lab and written competency testing.",
        "A minimum 75% attendance rate across the program is required.",
      ],
      sections: [
        {
          heading: "Why Heated Driveways & Radiant Systems Are Growing Across Ontario",
          paragraphs: [
            "Harsh Canadian freeze-thaw cycles have driven strong residential and commercial interest in snow-melting driveways, radiant heated flooring, and hydronic controls.",
            "The Hydronic Heating System Certificate (Heated Driveway Program) equips learners with the practical fundamentals of electric heating and snow-melting installation, controls, and maintenance.",
          ],
          links: [
            {
              label: "View Hydronic Heating System Certificate",
              href: "/courses/hydronic-heating-system-certificate",
            },
          ],
        },
        {
          heading: "Core Curriculum: Theory & Practical Training",
          paragraphs: [
            "The program delivers structured online theory covering installation, controls, and maintenance for heated floors and snow-melting driveways.",
            "Hands-on proficiency is evaluated through practical lab and final competency assessments—book a free consultation for full duration and lab scheduling details.",
          ],
          bullets: [
            "Structured Online Theory Modules",
            "Mid-Course Practical Lab Component",
            "Final Practical & Written Competency Test",
          ],
        },
        {
          heading: "Broad Eligibility & 75% Attendance Standard",
          paragraphs: [
            "Work Permit holders, Permanent Residents, Canadian Citizens, Refugees, Work Permit / Applied Status applicants, Visitors, and Study Permit holders are all eligible with standard ID and 10th/12th grade or Canadian study documentation, provided they maintain 75% mandatory attendance.",
          ],
        },
      ],
      relatedCourseSlugs: [
        "hydronic-heating-system-certificate",
        "gas-technician-g3",
        "gas-technician-g2",
      ],
      backlinks: [
        {
          label: "Hydronic Heating System Certificate Overview",
          href: "/courses/hydronic-heating-system-certificate",
          description: "Check full curriculum scope, documents required, and admission steps.",
        },
        {
          label: "Gas Technician G3 to G2 Pathway Guide",
          href: "/resources/gas-technician-g3-to-g2-ontario-guide",
          description: "Explore how hydronic skills pair with TSSA Gas Technician licensing.",
        },
        {
          label: "Book a Free Admissions Consultation",
          href: "/contact#consultation",
          description: "Verify your documents and review upcoming start dates with an advisor.",
        },
      ],
    },
    {
      id: "art-5",
      slug: "work-permit-pr-visitor-eligibility-ontario-programs",
      title: "Work Permit, PR & Visitor Eligibility Rules Across Featured Programs",
      category: "Admissions Tips",
      readTime: "4 min read",
      publishedAt: "2026-12-12",
      updatedAt: "2026-12-16",
      author: "Touch Abroad Admissions Advisory Team",
      imageUrl: "/images/blog-eligibility-documents.jpg",
      imagePosition: "object-[50%_36%]",
      imageAlt:
        "Applicant organizing passport booklet, academic document folders, and laptop by a sunlit window in Ontario",
      seoTitle:
        "Work Permit, PR & Visitor Eligibility for Career Programs | Touch Abroad",
      seoDescription:
        "Clear guide to permit eligibility across ECEA, Pharmacy Assistant, Gas G3/G2, Hydronic Heating, and PSW programs in Ontario—including PSW 1.5-year work permit rules.",
      keywords: [
        "Work permit eligibility career training Ontario",
        "Visitor permit short courses Ontario",
        "PSW 1.5 year work permit rule",
        "Touch Abroad admissions eligibility",
        "PR applicant training programs Mississauga",
      ],
      excerpt:
        "Understand why ECEA, Pharmacy Assistant, and Gas Technician accept broader Canadian statuses while PSW enforces strict work-permit criteria.",
      keyTakeaways: [
        "Five programs (ECEA, Pharmacy Assistant, Gas G3, Gas G2, Hydronic Heating) accept Work Permits, PRs, Citizens, Refugees, Applied Status, Visitors, and Study Permits.",
        "PSW restricts admission to open Work Permits valid for 1.5+ years (for PR purposes), Proof of PR applicants, Citizens, and Refugees.",
        "PSW excludes Visitors, closed work permits, dummy permits, bridging work permits, and permits under 1.5 years.",
      ],
      sections: [
        {
          heading: "Why Upfront Permit Screening Saves Time and Fees",
          paragraphs: [
            "Applicants in Canada often hold varied immigration statuses—open work permits, applied/maintained status, PR applications in process, visitor records, or study permits. Not every program treats those documents the same way.",
            "Touch Abroad screens your passport, permit expiry date, language scores, and academic transcripts before submitting any application.",
          ],
          links: [
            {
              label: "Read About Touch Abroad Advisory Standards",
              href: "/about",
            },
          ],
        },
        {
          heading: "Programs Accepting Broad Canadian Statuses",
          paragraphs: [
            "ECEA, Pharmacy Assistant, Gas Technician G3, Gas Technician G2 (with a valid G3 license or G3 course completion letter), and the Hydronic Heating System Certificate accept:",
          ],
          bullets: [
            "Work Permit holders & Work Permit / Applied Status (Authorization Letter)",
            "Permanent Residents, Canadian Citizens & Refugees",
            "Visitors & Study Permit holders",
          ],
        },
        {
          heading: "Strict Eligibility & Medical Exceptions for PSW",
          paragraphs: [
            "Because PSW includes clinical care facility co-ops and NACC standards, it specifically excludes Visitors, closed work permits, dummy work permits, bridging work permits, and work permits valid for less than 1.5 years (for PR purposes).",
            "Language test results (IELTS / PTE / CELPIP) may be expired, provided they are not more than 3 years old, and pregnant applicants are generally ineligible due to vaccine requirements (with breastfeeding applicants evaluated only after doctor consultation).",
          ],
          links: [
            {
              label: "Review Full PSW Eligibility Checklist",
              href: "/courses/personal-support-worker-psw",
            },
          ],
        },
      ],
      relatedCourseSlugs: [
        "personal-support-worker-psw",
        "ecea-early-childhood-education-assistant",
        "gas-technician-g3",
      ],
      backlinks: [
        {
          label: "Schedule Free Eligibility Screening",
          href: "/contact#consultation",
          description: "Have an advisor check your permit dates and transcripts upfront.",
        },
        {
          label: "Immigration, Refugees and Citizenship Canada (IRCC)",
          href: "https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada.html",
          external: true,
          description: "Official Government of Canada work permit information.",
        },
        {
          label: "Read Verified Student Google Reviews (4.9★)",
          href: "/student-success",
          description: "See feedback from students advised by our Mississauga team.",
        },
      ],
    },
    {
      id: "art-6",
      slug: "telus-health-kroll-software-pharmacy-assistant-guide",
      title: "Kroll Software & Practicum Training: What Pharmacy Assistant Students Should Know",
      category: "Healthcare & Community",
      readTime: "4 min read",
      publishedAt: "2026-12-16",
      updatedAt: "2026-12-16",
      author: "Touch Abroad Admissions Advisory Team",
      imageUrl: "/images/blog-kroll-pharmacy.jpg",
      imagePosition: "object-[50%_55%]",
      imageAlt:
        "Pharmacy assistant hands typing on a keyboard in front of dual dispensary monitors and amber prescription vials",
      seoTitle:
        "Pharmacy Assistant Kroll Software & Practicum Guide | Mississauga",
      seoDescription:
        "Learn how online theory, Kroll Pharmacy Management Software training via TELUS Health, and a supervised practicum prepare Pharmacy Assistant students in Mississauga.",
      keywords: [
        "Kroll Pharmacy Management Software training",
        "TELUS Health Kroll course Mississauga",
        "Pharmacy Assistant program Mississauga",
        "Pharmacy Assistant practicum training",
        "Touch Abroad Pharmacy Assistant",
      ],
      excerpt:
        "Learn how structured theory, TELUS Health Kroll training, and supervised practicum placement prepare Pharmacy Assistant learners.",
      keyTakeaways: [
        "The Pharmacy Assistant program pairs structured online theory and Kroll software training with flexible tracks—available with or without a practicum placement (accessible outside Ontario).",
        "Students gain training resources for Kroll Pharmacy Management Software provided directly through TELUS Health for institutions.",
        "If choosing the with-placement track, VSC, CPR Level C, and Mask Fit documents are required within 30–40 days of enrolment.",
      ],
      sections: [
        {
          heading: "Why Kroll Software Experience Matters in Retail Pharmacies",
          paragraphs: [
            "Retail and community pharmacies across Canada rely daily on prescription workflow and patient-record software. Exposure to Kroll Pharmacy Management Software—with resources provided directly through TELUS Health for institutions—gives students practical familiarity before stepping into placement.",
          ],
          links: [
            {
              label: "Explore Pharmacy Assistant Program",
              href: "/courses/pharmacy-assistant-program",
            },
          ],
        },
        {
          heading: "Structured Theory Modules & Assessments",
          paragraphs: [
            "Theory covers 4 structured modules with weekly online assessments.",
            "The program combines synchronous instruction and structured self-study to build practical dispensary readiness—ask an advisor for complete duration details.",
          ],
          bullets: [
            "4 Online Modules with Weekly Assessments",
            "Kroll Software Training via TELUS Health",
            "Choose With-Placement or Without-Placement Track",
          ],
        },
        {
          heading: "Flexible Tracks: With or Without Pharmacy Practicum",
          paragraphs: [
            "Students in Ontario who want supervised dispensary experience can choose the with-placement track and submit their Vulnerable Sector Check, CPR Level C Certificate, and Mask Fit Certificate within 30–40 days. Learners outside Ontario who cannot attend an in-person placement can select the without-placement track.",
          ],
        },
      ],
      relatedCourseSlugs: [
        "pharmacy-assistant-program",
        "ecea-early-childhood-education-assistant",
        "personal-support-worker-psw",
      ],
      backlinks: [
        {
          label: "Pharmacy Assistant Program Full Overview",
          href: "/courses/pharmacy-assistant-program",
          description: "Review all modules, eligibility criteria, and required documents.",
        },
        {
          label: "TELUS Health Official Website",
          href: "https://www.telus.com/en/health",
          external: true,
          description: "Provider of Kroll Pharmacy Management Software resources for institutions.",
        },
        {
          label: "30–45 Day Practicum Clearance Checklist",
          href: "/resources/practicum-clearance-checklist-vsc-cpr-mask-fit",
          description: "Step-by-step deadlines for VSC, CPR Level C, and Mask Fit.",
        },
      ],
    },
  ],
};
