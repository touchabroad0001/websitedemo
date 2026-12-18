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
      duration: "3 Months (12 Weeks Total)",
      durationWeeks: 12,
      hoursBreakdown: "8 Weeks Online Theory + 4 Weeks (40 Hours) Unpaid Practicum Placement",
      deliveryMode: "Online Weekend Theory + In-Person Practicum",
      credentialBadge: "Practicum Placement Included",
      tuitionNote:
        "Contact a Touch Abroad admissions advisor for current tuition fees and payment schedule details.",
      overview:
        "A 12-week weekend-friendly program in Mississauga, ON, combining 8 weeks of structured online theory modules with a 4-week (40-hour) unpaid practicum placement.",
      highlights: [
        "8 weeks online theory across 4 modules (2 weeks per module)",
        "4 weeks (40 hours) unpaid practicum placement",
        "10 hours every week (two 5-hour class blocks on weekends)",
        "Mix of synchronous learning and self-study with weekly online tests",
        "Flexible Morning (9:00 AM – 2:00 PM) or Evening (4:00 PM – 9:00 PM) batch options",
      ],
      scheduleOptions: [
        {
          label: "Weekend Morning Block",
          timing: "9:00 AM – 2:00 PM (Weekends)",
          details: [
            "10 hours per week (5 hours per class block)",
            "Mix of synchronous online learning and self-study",
          ],
        },
        {
          label: "Weekend Evening Block",
          timing: "4:00 PM – 9:00 PM (Weekends)",
          details: [
            "10 hours per week (5 hours per class block)",
            "Weekly online assessment every week",
          ],
        },
      ],
      curriculum: [
        {
          title: "Theory Portion (Weeks 1–8)",
          detail: "4 online modules (2 weeks per module) with weekly online assessments.",
        },
        {
          title: "Practicum Placement (Weeks 9–12)",
          detail: "4 weeks (40 hours total) unpaid practicum placement.",
        },
      ],
      eligibility: [
        "Work Permit holders",
        "Permanent Residents",
        "Canadian Citizens",
        "Refugees",
        "Work Permit / Applied Status",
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
      placementDocuments: [
        "VSC: Vulnerable Sector Check",
        "CPR: CPR Level C Certificate",
        "Mask Fit: Mask Fit Certificate",
      ],
      placementDeadline:
        "Mandatory: All placement documents must be submitted within 30–40 days of enrolment.",
      assessmentRules: [
        "Weekly online assessments across all 4 theory modules.",
        "Mandatory completion of 40-hour unpaid practicum placement and clearance documents.",
      ],
      careerOpportunities: [
        "Early Childhood Education Assistant (verify provincial/employer requirements)",
        "Childcare & Early Learning Support Staff",
      ],
      imageUrl: "/images/program-ecea.jpg",
      imagePosition: "object-[50%_42%]",
      brochureUrl: "/brochures/ecea-course-overview.pdf",
      featured: true,
      seoTitle: "ECEA Early Childhood Education Assistant",
      seoDescription:
        "3-month (12-week) ECEA program in Mississauga: 8 weeks weekend online theory + 40-hour practicum. Explore eligibility and apply with Touch Abroad.",
    },
    {
      id: "course-psw",
      slug: "personal-support-worker-psw",
      title: "Personal Support Worker (PSW)",
      shortTitle: "Personal Support Worker (PSW)",
      category: "Healthcare & Community",
      location: "Ontario, Canada",
      duration: "Approx. 5.5 Months",
      durationWeeks: 24,
      hoursBreakdown: "3.5 Months Online Theory + 2 Months Unpaid Co-op Placement",
      deliveryMode: "Live Online Theory (Fri–Sun) + 3 In-Person Visits + Co-op",
      credentialBadge: "NACC Exam Pathway",
      tuitionNote:
        "Contact a Touch Abroad admissions advisor for current tuition fees and payment schedule details.",
      additionalExpenses: [
        "Medical examination",
        "Vulnerable Sector Check (accepted from Ontario only)",
        "N95 mask fit testing",
        "COVID-19 dose/vaccination, if required",
        "First Aid and CPR Level C (Intermediate/Standard)",
        "Estimated total additional cost: $400 (separate from course fees)",
      ],
      overview:
        "Designed for students who want to work in long-term care supporting residents who are mostly 65 years of age or older. Helps prepare for the NACC exam and is recognized in every Canadian province except Quebec.",
      highlights: [
        "3.5-month live online theory classes (no recorded sessions) on Fri, Sat & Sun",
        "Only 3 in-person visits required: 1 orientation + 2 instructor-scheduled lab classes",
        "2 months unpaid co-op placement (5 days/week, morning or afternoon shifts)",
        "Helps prepare for the NACC exam (200 MCQs, 65% pass mark, 3 attempts)",
        "Recognized across every Canadian province except Quebec",
      ],
      scheduleOptions: [
        {
          label: "Morning Theory Batch (Fri, Sat, Sun)",
          timing: "9:00 AM – 12:00 PM",
          details: [
            "Live online attendance required (no recorded sessions)",
            "Plus 3 mandatory in-person visits (orientation + 2 lab classes)",
          ],
        },
        {
          label: "Evening Theory Batch (Fri, Sat, Sun)",
          timing: "5:00 PM – 8:00 PM (approx.)",
          details: [
            "Live online attendance required (no recorded sessions)",
            "Co-op shifts: Morning (7:00 AM – 3:00 PM) or Afternoon (3:00 PM – 11:00 PM), 5 days/week",
          ],
        },
      ],
      curriculum: [
        {
          title: "Online Theory Portion (3.5 Months)",
          detail: "Live Friday–Sunday classes with PDF study material provided; no recorded sessions.",
        },
        {
          title: "In-Person Orientation & Labs (3 Visits)",
          detail: "One orientation visit and two lab class visits as scheduled by the instructor.",
        },
        {
          title: "Unpaid Co-op Placement (2 Months)",
          detail:
            "5 days/week morning or afternoon shifts in long-term care; location may be approx. 1–1.5 hours away by car. Earlier document submission provides more placement options.",
        },
      ],
      eligibility: [
        "Work Permit holders (valid for 1.5+ years for PR purposes; open work permit)",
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
        "Email, Phone number, Address, Batch preference, and Payment screenshots",
      ],
      placementDocuments: [
        "Medical examination",
        "Vulnerable Sector Check (accepted from Ontario only)",
        "N95 mask fit testing",
        "COVID-19 dose/vaccination (if required)",
        "First Aid and CPR Level C (Intermediate/Standard)",
      ],
      placementDeadline:
        "Placement documents should be submitted within 45 days of enrollment. Inform placement team upfront if arranging your own co-op.",
      assessmentRules: [
        "200 multiple-choice questions (PDF study material provided).",
        "Three attempts only.",
        "Minimum passing mark of 65% required.",
        "Note: Previous students may be contacted to help with a work reference, with no commitment or guarantee.",
      ],
      careerOpportunities: [
        "Long-Term Care Personal Support Worker (caring for residents mostly 65+)",
        "NACC-Recognized Support Care Roles (all provinces except Quebec)",
      ],
      imageUrl: "/images/program-psw.jpg",
      imagePosition: "object-[50%_25%]",
      brochureUrl: "/brochures/personal-support-worker-psw.pdf",
      featured: true,
      seoTitle: "Personal Support Worker (PSW) Program | Ontario",
      seoDescription:
        "5.5-month PSW program with 3.5 months weekend online theory, 3 in-person visits, 2-month co-op, and NACC exam prep. Review strict eligibility & apply via Touch Abroad.",
    },
    {
      id: "course-pharmacy",
      slug: "pharmacy-assistant-program",
      title: "Pharmacy Assistant Program",
      shortTitle: "Pharmacy Assistant",
      category: "Healthcare & Community",
      location: "Mississauga, ON, Canada",
      duration: "3 Months (12 Weeks Total)",
      durationWeeks: 12,
      hoursBreakdown: "8 Weeks Online Theory + 4 Weeks (40 Hours) Unpaid Practicum Placement",
      deliveryMode: "Online Weekend Theory + Kroll Software + Practicum",
      credentialBadge: "Kroll / TELUS Health Training",
      tuitionNote:
        "Contact a Touch Abroad admissions advisor for current tuition fees and payment schedule details.",
      overview:
        "A 12-week weekend program in Mississauga, ON, equipping students with foundational pharmacy assistant skills alongside Kroll Pharmacy Management Software resources provided through TELUS Health.",
      highlights: [
        "Kroll Pharmacy Management Software training resources via TELUS Health",
        "8 weeks online theory (4 modules, 2 weeks per module) + weekly online tests",
        "4 weeks (40 hours) unpaid practicum placement",
        "10 hours every week on weekends (5 hours per class block)",
        "Morning (9:00 AM – 2:00 PM) or Evening (4:00 PM – 9:00 PM) timing options",
      ],
      scheduleOptions: [
        {
          label: "Weekend Morning Block",
          timing: "9:00 AM – 2:00 PM (Weekends)",
          details: [
            "10 hours per week (5 hours per class block)",
            "Mix of synchronous learning and self-study",
          ],
        },
        {
          label: "Weekend Evening Block",
          timing: "4:00 PM – 9:00 PM (Weekends)",
          details: [
            "10 hours per week (5 hours per class block)",
            "Weekly online assessments included",
          ],
        },
      ],
      curriculum: [
        {
          title: "Theory & Kroll Software Training (Weeks 1–8)",
          detail:
            "4 modules (2 weeks per module) with Kroll Pharmacy Management Software resources via TELUS Health and weekly online tests.",
        },
        {
          title: "Practicum Placement (Weeks 9–12)",
          detail: "4 weeks (40 hours total) unpaid practicum placement.",
        },
      ],
      eligibility: [
        "Work Permit holders",
        "Permanent Residents",
        "Canadian Citizens",
        "Refugees",
        "Work Permit / Applied Status",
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
      placementDocuments: [
        "VSC: Vulnerable Sector Check",
        "CPR: CPR Level C Certificate",
        "Mask Fit: Mask Fit Certificate",
      ],
      placementDeadline:
        "Mandatory: All placement documents need to be sent within 30–40 days of enrolment.",
      assessmentRules: [
        "Weekly online assessments throughout the 8-week theory portion.",
        "40-hour unpaid practicum placement completion.",
      ],
      careerOpportunities: [
        "Pharmacy Assistant in retail or community pharmacies (verify employer requirements)",
      ],
      imageUrl: "/images/program-pharmacy-assistant.jpg",
      imagePosition: "object-[50%_20%]",
      brochureUrl: "/brochures/pharmacy-assistant-course-overview.pdf",
      featured: true,
      seoTitle: "Pharmacy Assistant Program | Mississauga",
      seoDescription:
        "12-week Pharmacy Assistant program featuring Kroll Pharmacy Management Software training via TELUS Health and a 40-hour practicum.",
    },
    {
      id: "course-gas-g3",
      slug: "gas-technician-g3",
      title: "Gas Technician Program - G3",
      shortTitle: "Gas Technician - G3",
      category: "Skilled Trades & HVAC",
      location: "Mississauga, ON, Canada",
      duration: "3 Months (Weekdays) or 4–4.5 Months (Weekends)",
      durationWeeks: 10,
      hoursBreakdown: "250 Total Hours (230 hrs Theory | 20 hrs Practical) • 9 Modules • 3 Lab Classes",
      deliveryMode: "Online Theory + In-Person Labs & Exams",
      credentialBadge: "G3 — TSSA Approved",
      tuitionNote:
        "Contact a Touch Abroad admissions advisor for current tuition fees and payment schedule details.",
      overview:
        "A G3-TSSA Approved foundational gas technician training program in Mississauga, ON, offering flexible Weekday (10-week) and Weekend (4 to 4.5-month) formats.",
      highlights: [
        "G3-TSSA Approved certification pathway (Technical Standards and Safety Authority)",
        "250 total hours: 230 hours theory + 20 hours practical across 9 modules",
        "Choice of Weekday evenings (3-month course) or Weekends (4–4.5 months)",
        "Gateway credential required before advancing to Gas Technician G2",
      ],
      scheduleOptions: [
        {
          label: "Option 1: Weekdays (3-Month Course / 10 Weeks)",
          timing: "Mon–Fri, 5:00 PM – 10:00 PM (Online)",
          details: [
            "Lab Classes: Wednesdays (In-Person)",
            "In-Person Exam / Assessment: Fridays",
          ],
        },
        {
          label: "Option 2: Weekends (4 to 4.5-Month Course)",
          timing: "Sat & Sun, 8:00 AM – 3:30 PM",
          details: [
            "Every alternate Saturday / Sunday: students attend in-person lab classes and tests",
          ],
        },
      ],
      curriculum: [
        {
          title: "9 Core Theory Modules (230 Hours)",
          detail: "Delivered online via structured weekday evening or weekend blocks.",
        },
        {
          title: "3 Practical Lab Sessions (20 Hours)",
          detail: "Hands-on lab training and in-person assessments.",
        },
      ],
      eligibility: [
        "Work Permit holders",
        "Permanent Residents",
        "Canadian Citizens",
        "Refugees",
        "Work Permit / Applied Status",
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
        "Retake Policy: If the first attempt is unsuccessful, a second attempt is required.",
        "75% attendance is mandatory for course completion — attendance below 75% makes the student ineligible for the TSSA exam.",
      ],
      careerOpportunities: [
        "Entry-level Gas Technician Helper / Apprentice Pathway (with valid G3 TSSA certification)",
        "Prerequisite pathway toward Gas Technician G2 (Advanced)",
      ],
      imageUrl: "/images/program-gas-g3.jpg",
      imagePosition: "object-[50%_40%]",
      brochureUrl: "/brochures/gas-technician-g3-overview.pdf",
      featured: true,
      seoTitle: "Gas Technician G3 (TSSA Approved)",
      seoDescription:
        "250-hour G3 TSSA-approved Gas Technician program in Mississauga with weekday and weekend schedules.",
    },
    {
      id: "course-gas-g2",
      slug: "gas-technician-g2",
      title: "Gas Technician - G2",
      shortTitle: "Gas Technician - G2",
      category: "Skilled Trades & HVAC",
      location: "Mississauga, ON, Canada",
      duration: "5 Months (21 Weeks / 500 Hours)",
      durationWeeks: 21,
      hoursBreakdown: "15 Modules | 20 Lab Classes — 400 hrs Theory | 100 hrs Practical",
      deliveryMode: "Online Theory (Mon–Fri Evenings) + Monday Labs + Friday Exams",
      credentialBadge: "G2 — TSSA Approved (Advanced)",
      tuitionNote:
        "Contact a Touch Abroad admissions advisor for current tuition fees and payment schedule details.",
      overview:
        "An advanced G2 — TSSA Approved program (G2 > G3 Advanced) in Mississauga, ON, spanning 500 hours across 15 modules and 20 hands-on lab classes to prepare graduates for full HVAC and gas service careers.",
      highlights: [
        "G2 — TSSA Approved (Technical Standards and Safety Authority), G2 > G3 Advanced level",
        "500 hours total: 400 hours theory + 100 hours practical across 15 modules",
        "20 hands-on lab classes on Mondays + in-person assessments on Fridays",
        "Requires valid G3 license for enrolment",
      ],
      scheduleOptions: [
        {
          label: "Evening Hybrid Schedule (5 Months / 21 Weeks)",
          timing: "Mon–Fri, 5:00 PM – 10:00 PM (Online Classes)",
          details: [
            "Lab Classes: Mondays (In-Person)",
            "In-Person Exam / Assessment: Fridays",
          ],
        },
      ],
      curriculum: [
        {
          title: "15 Advanced Modules (400 Hours Theory)",
          detail: "Comprehensive evening online instruction covering advanced gas systems and codes.",
        },
        {
          title: "20 Practical Lab Classes (100 Hours)",
          detail: "Monday in-person practical sessions and Friday assessments.",
        },
      ],
      eligibility: [
        "Valid G3 License required",
        "Work Permit holders",
        "Permanent Residents",
        "Canadian Citizens",
        "Refugees",
        "Applied Status",
        "Visitors",
        "Study Permit holders",
      ],
      documentsRequired: [
        "Valid G3 License",
        "Passport",
        "PR Card (if applicable)",
        "Email ID",
        "10th & 12th Grade Documentation",
        "Canadian Study transcripts (if applicable)",
      ],
      assessmentRules: [
        "75% minimum score required (if first attempt is unsuccessful, a second attempt is required).",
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
      brochureUrl: "/brochures/gas-technician-g2-overview.pdf",
      featured: true,
      seoTitle: "Gas Technician G2 (TSSA Approved)",
      seoDescription:
        "500-hour advanced G2 TSSA-approved Gas Technician program in Mississauga. View eligibility, G3 prerequisite, and career roles.",
    },
    {
      id: "course-hydronic",
      slug: "hydronic-heating-system-certificate",
      title: "Hydronic Heating System Certificate",
      shortTitle: "Hydronic Heating System (Heated Driveway)",
      category: "Skilled Trades & HVAC",
      location: "Ontario, Canada",
      duration: "1 Month (4 Weeks Total / 40 Hours)",
      durationWeeks: 4,
      hoursBreakdown: "30 Hours Online Theory + 5 Hours Mid Lab + 5 Hours Final Test",
      deliveryMode: "Weekend Online Theory + 2 Mandatory In-Person Visits",
      credentialBadge: "40-Hour Weekend Certificate",
      tuitionNote:
        "Contact a Touch Abroad admissions advisor for current tuition fees and payment schedule details.",
      overview:
        "Build the practical fundamentals of electric heating and snow-melting systems, including indoor and outdoor heated flooring, driveways, installation, controls, and maintenance in an intensive 4-week weekend certificate.",
      highlights: [
        "Compact 1-month (4 weeks / 40 hours) weekend program",
        "30 hours online theory + 5-hour mid-course lab + 5-hour final in-person test",
        "Only 2 in-person visits required in total",
        "Covers indoor/outdoor heated flooring, heated driveways, controls, and maintenance",
      ],
      scheduleOptions: [
        {
          label: "Weekend Schedule (4 Weeks)",
          timing: "Saturday & Sunday, 8:00 AM – 1:00 PM (5 Hours/Day)",
          details: [
            "30 hours online theory",
            "2 mandatory in-person visits: 5-hour mid-course lab & 5-hour end-of-course test",
          ],
        },
      ],
      curriculum: [
        {
          title: "Theory Portion (30 Hours Online)",
          detail: "Fundamentals of electric heating, snow-melting systems, controls, and maintenance.",
        },
        {
          title: "Mid-Course Practical Lab (5 Hours In-Person)",
          detail: "First mandatory in-person visit for hands-on heated flooring & driveway controls.",
        },
        {
          title: "Final Practical & Written Test (5 Hours In-Person)",
          detail: "Second mandatory in-person visit at the end of the 4-week course.",
        },
      ],
      eligibility: [
        "Work Permit holders",
        "Permanent Residents",
        "Canadian Citizens",
        "Refugees",
        "Work Permit / Applied Status",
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
        "Students must maintain a minimum of 75% attendance across the 40-hour program.",
        "Includes the 2 mandatory in-person visits for the mid-course lab and final test.",
      ],
      careerOpportunities: [
        "Hydronic & Electric Heated Flooring Installation Support",
        "Snow-Melting & Heated Driveway Systems Controls & Maintenance",
      ],
      imageUrl: "/images/program-hydronic.jpg",
      imagePosition: "object-[50%_78%]",
      brochureUrl: "/brochures/hydronic-heating-system-certificate.pdf",
      featured: true,
      seoTitle: "Hydronic Heating System Certificate | Heated Driveway Program",
      seoDescription:
        "1-month (40-hour) Hydronic Heating & Heated Driveway Certificate: 30 hours weekend online theory plus 2 mandatory in-person lab & test visits.",
    },
  ],
  faqs: [
    {
      id: "faq-1",
      category: "Eligibility & Permits",
      sortOrder: 1,
      question: "Who is eligible to enrol in Touch Abroad featured programs?",
      answer:
        "ECEA, Pharmacy Assistant, Gas Technician (G3 & G2), and Hydronic Heating accept Work Permit holders, Permanent Residents, Citizens, Refugees, Work Permit / Applied Status, Visitors, and Study Permit holders (with G2 additionally requiring a valid G3 license). PSW has stricter rules: it accepts open Work Permits with 1.5+ years validity (for PR purposes), PR applicants, Citizens, and Refugees, and does not accept Visitors, closed/dummy/bridging work permits, or permits under 1.5 years.",
    },
    {
      id: "faq-2",
      category: "Programs",
      sortOrder: 2,
      question: "Are classes available on weekends or evenings for working students?",
      answer:
        "Yes. ECEA and Pharmacy Assistant programs run on weekends (Morning 9:00 AM–2:00 PM or Evening 4:00 PM–9:00 PM). PSW theory runs Friday–Sunday (Morning 9:00 AM–12:00 PM or Evening ~5:00 PM–8:00 PM). Gas Technician G3 offers both weekday evening (5:00 PM–10:00 PM) and weekend (8:00 AM–3:30 PM) options, while G2 runs Mon–Fri evenings (5:00 PM–10:00 PM) and Hydronic Heating runs Sat–Sun (8:00 AM–1:00 PM).",
    },
    {
      id: "faq-3",
      category: "Placements & Exams",
      sortOrder: 3,
      question: "What placement clearance documents are required and when are they due?",
      answer:
        "For ECEA and Pharmacy Assistant, you must submit a Vulnerable Sector Check (VSC), CPR Level C Certificate, and Mask Fit Certificate within 30–40 days of enrolment. For PSW, medical exam, Ontario-only VSC, N95 mask fit, COVID-19 dose (if required), and First Aid & CPR Level C (estimated ~$400 additional cost) should be submitted within 45 days of enrolment.",
    },
    {
      id: "faq-4",
      category: "Placements & Exams",
      sortOrder: 4,
      question: "What are the attendance and passing requirements for Gas Technician G3 & G2?",
      answer:
        "Both Gas Technician G3 and G2 require a minimum 75% passing score (with a second attempt required if the first attempt is unsuccessful) and mandatory 75% attendance. Attendance below 75% makes the student ineligible for the TSSA exam.",
    },
    {
      id: "faq-5",
      category: "Programs",
      sortOrder: 5,
      question: "Do I need a G3 license before enrolling in Gas Technician G2?",
      answer:
        "Yes. Enrolment in the advanced Gas Technician - G2 program explicitly requires a valid G3 license alongside standard identification and academic documents.",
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
        "Gas Technician G3 to G2 Pathway in Ontario (250 vs. 500 Hours & TSSA Rules)",
      seoDescription:
        "Complete guide to advancing from Gas Technician G3 to G2 in Ontario: compare hours, weekday vs. weekend schedules, 75% TSSA attendance rules, and HVAC career paths.",
      keywords: [
        "Gas Technician G3 Ontario",
        "Gas Technician G2 Ontario",
        "TSSA approved gas technician",
        "G3 to G2 pathway Mississauga",
        "HVAC technician training Ontario",
      ],
      excerpt:
        "Compare hours, weekday vs. weekend schedules, 75% TSSA attendance benchmarks, and HVAC career roles across G3 and G2 programs.",
      keyTakeaways: [
        "Gas Technician G3 is the 250-hour foundational TSSA-approved entry credential before G2.",
        "Gas Technician G2 spans 500 hours (400 theory + 100 practical) and requires a valid G3 license at enrolment.",
        "Both G3 and G2 enforce a 75% mandatory attendance rule and a 75% minimum passing mark for TSSA exam eligibility.",
      ],
      sections: [
        {
          heading: "Why Ontario Gas Technicians Start with G3 Before Advancing to G2",
          paragraphs: [
            "In Ontario, natural gas and HVAC licensing follows the Technical Standards and Safety Authority (TSSA) progression. Students start by earning their entry-level G3 credential before advancing to the G2 certificate, which unlocks full residential and commercial servicing privileges.",
            "Before enrolling, Touch Abroad advisors walk applicants through schedule intensity, mandatory in-person lab attendance, and licensing exam criteria so working students pick the right pace from day one.",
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
          heading: "G3 vs. G2 Hours, Class Timings, and Lab Commitments",
          paragraphs: [
            "Gas Technician G3 covers 250 total hours across 9 modules (230 hours theory and 20 hours practical across 3 lab sessions). Students in Mississauga can choose either the 3-month Weekday option (Mon–Fri 5:00 PM–10:00 PM online, Wednesday labs, Friday campus assessments) or the 4 to 4.5-month Weekend option (Saturday & Sunday 8:00 AM–3:30 PM, with alternate weekend campus labs).",
            "Once licensed at G3, Gas Technician G2 builds over 5 months (21 weeks / 500 hours across 15 modules: 400 hours theory and 100 hours practical across 20 lab classes), running Monday–Friday evenings from 5:00 PM to 10:00 PM with Monday practical labs and Friday in-person exams.",
          ],
          bullets: [
            "G3 Total Hours: 250 hours (230 theory + 20 practical)",
            "G2 Total Hours: 500 hours (400 theory + 100 practical)",
            "Mandatory Prerequisite for G2: Valid G3 license",
          ],
        },
        {
          heading: "75% TSSA Attendance & Assessment Rules You Must Meet",
          paragraphs: [
            "Both programs apply strict TSSA standards: at least 75% attendance is mandatory, and falling below 75% makes a student ineligible for the TSSA exam. A 75% minimum passing score is also required, with a mandatory second attempt if the first exam attempt is unsuccessful.",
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
          description: "Compare weekday and weekend schedules, modules, and required documents.",
        },
        {
          label: "Gas Technician - G2 Program Overview",
          href: "/courses/gas-technician-g2",
          description: "Review the 500-hour advanced curriculum and G3 prerequisite rules.",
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
      title: "Comparing Weekend Healthcare & Community Programs: ECEA, Pharmacy Assistant & PSW",
      category: "Healthcare & Community",
      readTime: "5 min read",
      publishedAt: "2026-11-28",
      updatedAt: "2026-12-16",
      author: "Touch Abroad Admissions Advisory Team",
      imageUrl: "/images/blog-healthcare-comparison.jpg",
      imagePosition: "object-[50%_45%]",
      imageAlt:
        "Diverse adult learners collaborating with laptops and notebooks during a weekend career pathway study session",
      seoTitle:
        "ECEA vs. Pharmacy Assistant vs. PSW Programs in Ontario | Touch Abroad",
      seoDescription:
        "Side-by-side comparison of ECEA, Pharmacy Assistant, and Personal Support Worker (PSW) programs in Ontario: duration, weekend timings, NACC vs. Kroll, and permit criteria.",
      keywords: [
        "PSW vs ECEA Ontario",
        "Pharmacy Assistant vs PSW Mississauga",
        "NACC PSW program Ontario",
        "Weekend healthcare programs Ontario",
        "ECEA weekend course Mississauga",
      ],
      excerpt:
        "Break down duration, practicum hours, NACC vs. Kroll highlights, and permit eligibility rules before choosing your program.",
      keyTakeaways: [
        "ECEA and Pharmacy Assistant both finish in 12 weeks (8 weeks weekend online theory + 40-hour practicum).",
        "PSW spans approximately 5.5 months (3.5 months Fri–Sun live online theory + 3 in-person visits + 2 months unpaid co-op).",
        "PSW enforces strict open work-permit validity rules (1.5+ years for PR purposes), whereas ECEA and Pharmacy Assistant accept broader permit statuses.",
      ],
      sections: [
        {
          heading: "How Duration and Weekend Timings Compare",
          paragraphs: [
            "Working adults and parents across the Greater Toronto Area frequently compare ECEA, Pharmacy Assistant, and Personal Support Worker (PSW) because all three offer structured online weekend theory schedules.",
            "ECEA and Pharmacy Assistant run 12 weeks total: 8 weeks of weekend online classes (10 hours per week in either Morning 9:00 AM–2:00 PM or Evening 4:00 PM–9:00 PM blocks) followed by a 4-week, 40-hour unpaid practicum.",
            "Personal Support Worker (PSW) spans approximately 5.5 months with live Friday–Sunday online classes (no recorded sessions) for 3.5 months, just 3 total in-person campus visits (1 orientation + 2 lab sessions), and a 2-month full-time unpaid co-op placement.",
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
            "PSW prepares graduates for the NACC examination (200 multiple-choice questions, 65% pass mark, 3 attempts), recognized in every Canadian province except Quebec for long-term care roles supporting seniors mostly 65+.",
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
            "Unlike ECEA and Pharmacy Assistant—which accept Work Permit holders, Permanent Residents, Citizens, Refugees, Applied Status, Visitors, and Study Permit holders—PSW requires an open work permit valid for 1.5+ years (for PR purposes), PR application proof, citizenship, or refugee status, and also includes ~$400 in separate clearance expenses.",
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
          description: "Review Fri–Sun timings, 2-month co-op details, and NACC exam rules.",
        },
        {
          label: "ECEA – Early Childhood Education Assistant",
          href: "/courses/ecea-early-childhood-education-assistant",
          description: "Explore 12-week weekend blocks and 40-hour practicum guidelines.",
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
            "For healthcare, pharmacy, and early childhood pathways, hands-on practicums and co-op placements are mandatory graduation steps. Childcare centres, retail pharmacies, and long-term care homes require verified safety and health clearances before confirming a student's start date.",
            "Missing your clearance window can delay placement scheduling or limit nearby host site options.",
          ],
        },
        {
          heading: "ECEA & Pharmacy Assistant Requirements (30–40 Days)",
          paragraphs: [
            "Both 12-week weekend programs share a straightforward 3-document placement checklist that must be submitted within 30 to 40 days of enrolment:",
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
            "Because PSW involves a 2-month co-op in long-term care (5 days/week, morning 7:00 AM–3:00 PM or afternoon 3:00 PM–11:00 PM, up to 1–1.5 hours away by car), the clearance list is broader and costs an estimated $400 separate from course fees:",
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
          label: "Compare Weekend Healthcare & Community Programs",
          href: "/resources/psw-vs-ecea-vs-pharmacy-assistant-ontario",
          description: "See side-by-side durations and practicum structures.",
        },
      ],
    },
    {
      id: "art-4",
      slug: "hydronic-heating-heated-driveway-certificate-guide",
      title: "Inside the 40-Hour Hydronic Heating & Heated Driveway Certificate",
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
        "40-Hour Hydronic Heating & Heated Driveway Certificate | Ontario Guide",
      seoDescription:
        "Learn what the 1-month (40-hour) Hydronic Heating System Certificate covers: weekend online theory, 2 in-person lab & test visits, and 75% attendance rules.",
      keywords: [
        "Hydronic Heating System Certificate",
        "Heated driveway course Ontario",
        "Snow melting heating system training",
        "Weekend trades certificate Mississauga",
        "Hydronic radiant floor heating course",
      ],
      excerpt:
        "See how 30 hours of weekend online theory and 2 in-person lab visits cover electric heating and snow-melting driveway systems.",
      keyTakeaways: [
        "The Hydronic Heating System Certificate runs for 1 month (4 weeks / 40 hours total).",
        "Students complete 30 hours of Saturday & Sunday online theory (8:00 AM–1:00 PM) plus 2 mandatory 5-hour in-person lab and test visits.",
        "A minimum 75% attendance rate across the 40 hours—including both in-person visits—is required.",
      ],
      sections: [
        {
          heading: "Why Heated Driveways & Radiant Systems Are Growing Across Ontario",
          paragraphs: [
            "Harsh Canadian freeze-thaw cycles have driven strong residential and commercial interest in snow-melting driveways, radiant heated flooring, and hydronic controls.",
            "The Hydronic Heating System Certificate (Heated Driveway Program) equips learners with the practical fundamentals of electric heating and snow-melting installation, controls, and maintenance in just 4 weeks.",
          ],
          links: [
            {
              label: "View Hydronic Heating System Certificate",
              href: "/courses/hydronic-heating-system-certificate",
            },
          ],
        },
        {
          heading: "1-Month Schedule Breakdown: Online Theory + 2 Lab Visits",
          paragraphs: [
            "Designed for working tradespeople and learners balancing full-time schedules, all theory sessions take place online on Saturdays and Sundays from 8:00 AM to 1:00 PM (5 hours per day, 30 hours total).",
            "To validate hands-on proficiency, students attend campus just twice: 5 hours for a mid-course practical lab and 5 hours at the end of the program for the final practical and written test.",
          ],
          bullets: [
            "Online Theory: 30 Hours (Saturdays & Sundays, 8:00 AM–1:00 PM)",
            "Mid-Course In-Person Lab: 5 Hours",
            "Final In-Person Practical & Written Test: 5 Hours",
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
          description: "Check full curriculum hours, documents required, and weekend timings.",
        },
        {
          label: "Gas Technician G3 to G2 Pathway Guide",
          href: "/resources/gas-technician-g3-to-g2-ontario-guide",
          description: "Explore how hydronic skills pair with TSSA Gas Technician licensing.",
        },
        {
          label: "Book a Free Admissions Consultation",
          href: "/contact#consultation",
          description: "Verify your documents and upcoming weekend schedule options.",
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
            "ECEA, Pharmacy Assistant, Gas Technician G3, Gas Technician G2 (with a valid G3 license), and the Hydronic Heating System Certificate accept:",
          ],
          bullets: [
            "Work Permit holders & Work Permit / Applied Status",
            "Permanent Residents, Canadian Citizens & Refugees",
            "Visitors & Study Permit holders",
          ],
        },
        {
          heading: "Strict Eligibility & Medical Exceptions for PSW",
          paragraphs: [
            "Because PSW includes long-term care clinical co-ops and NACC standards, it specifically excludes Visitors, closed work permits, dummy work permits, bridging work permits, and work permits valid for less than 1.5 years (for PR purposes).",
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
      title: "Kroll Software & 40-Hour Practicum: What Pharmacy Assistant Students Should Know",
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
        "Pharmacy Assistant Kroll Software & 40-Hour Practicum | Mississauga",
      seoDescription:
        "Learn how 8 weeks of weekend theory, Kroll Pharmacy Management Software training via TELUS Health, and a 40-hour practicum prepare Pharmacy Assistant students in Mississauga.",
      keywords: [
        "Kroll Pharmacy Management Software training",
        "TELUS Health Kroll course Mississauga",
        "Pharmacy Assistant weekend program",
        "Pharmacy Assistant 40 hour practicum",
        "Touch Abroad Pharmacy Assistant",
      ],
      excerpt:
        "Learn how 8 weeks of weekend theory, TELUS Health Kroll training, and a 40-hour practicum come together in 12 weeks.",
      keyTakeaways: [
        "The 12-week weekend program splits into 8 weeks of online theory and 4 weeks (40 hours) of unpaid practicum placement.",
        "Students gain training resources for Kroll Pharmacy Management Software provided directly through TELUS Health for institutions.",
        "VSC, CPR Level C, and Mask Fit documents must be submitted within 30–40 days of enrolment.",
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
          heading: "Weekend Module Format & Flexible Morning/Evening Blocks",
          paragraphs: [
            "Theory covers 4 structured modules over 8 weeks (2 weeks per module) with weekly online assessments and 10 hours per weekend divided into two 5-hour class blocks.",
            "Working learners can select either the Weekend Morning Block (9:00 AM–2:00 PM) or Weekend Evening Block (4:00 PM–9:00 PM), combining synchronous instruction and self-study.",
          ],
          bullets: [
            "4 Online Modules (2 weeks per module, weekly tests)",
            "Morning Block: 9:00 AM–2:00 PM (Weekends)",
            "Evening Block: 4:00 PM–9:00 PM (Weekends)",
          ],
        },
        {
          heading: "Preparing Early for Your 40-Hour Unpaid Practicum",
          paragraphs: [
            "Weeks 9 through 12 focus on a 40-hour unpaid practicum placement. Submitting your Vulnerable Sector Check, CPR Level C Certificate, and Mask Fit Certificate within 30–40 days ensures a smooth transition into placement.",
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
          description: "Review all modules, eligibility documents, and brochure PDF.",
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
