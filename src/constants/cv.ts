export type CvRole = {
  title: string;
  team?: string;
  dates: string;
  bullets: string[];
};

export type CvOrg = {
  org: string;
  location: string;
  roles: CvRole[];
};

export const cvSummary =
  "Product-minded frontend engineering leader with 8 years of experience delivering high-impact growth at global scale, on platforms serving 500M+ daily users. Recognised for technical leadership, cross-functional influence, and sustained contributions beyond core employment that advance the digital technology ecosystem, with a focus on women in tech globally.";

export const growthExperience: CvOrg[] = [
  {
    org: "Reddit",
    location: "London, U.K.",
    roles: [
      {
        title: "Senior Software Engineer",
        team: "Growth",
        dates: "Jul 2025 – Present",
        bullets: [
          "**UI Tech Lead** for SEO and Top-of-Funnel Experiences, piloting 0 to 1 new growth initiatives.",
        ],
      },
    ],
  },
  {
    org: "LinkedIn",
    location: "San Francisco, U.S.",
    roles: [
      {
        title: "Staff Software Engineer",
        team: "Growth",
        dates: "Oct 2023 – Sep 2024",
        bullets: [
          "UI tech lead for LinkedIn's SEO production pages, supporting 500M+ daily user sessions and leading a full-stack team of 10 engineers on one of the company's highest-impact growth platforms.",
          "Owned and evolved a shared UI platform library (200+ components, StorybookJS), powering 50+ server-rendered micro-frontends across SEO, Desktop, Mobile Web, and Email, significantly improving consistency, delivery velocity, and developer experience.",
          "**Interim Engineering Manager** (Dec 2023 – May 2024): Temporarily assumed engineering management responsibilities during senior leadership leave, managing and supporting a full-stack team of 4 engineers. Defined team strategy, scoped and prioritised roadmap initiatives, allocated resources, and ensured consistent delivery while maintaining team health and momentum.",
          "**Tech Lead, Project Impact** (Feb 2019 – Aug 2024): Selected by the VP of Engineering to lead a 20-engineer volunteer team across multiple organisations in a novel social impact initiative. Partnered with product, design, and marketing to define MVP goals, technical architecture, and organisational design across stacks, leading end-to-end delivery of a novel social impact product, [Open to Volunteering](https://news.linkedin.com/2024/November/open-to-volunteer).",
          "**Assistant to Web Owner** (May 2023 – Sep 2024): Selected as a strategic technical liaison for the VP of Engineering, reporting weekly metrics on platform performance and developer experience across all of LinkedIn Web to technical leadership.",
        ],
      },
      {
        title: "Senior Software Engineer",
        team: "Growth",
        dates: "Sep 2020 – Oct 2023",
        bullets: [
          "Engineered a custom TailwindCSS solution. Led the migration of hundreds of UI components, communicating new standards and championing a cohesive design system across the stack, reducing unused CSS bloat >10%.",
          "Oversaw frontend development of Google Auth projects, leading to +9% signups sitewide, and cutting-edge Content SEO initiatives, driving SEO sessions/week +150% YoY.",
          "Led the integration of a 3rd-party marketing solution for SEO pages, opening up a new +$2M revenue stream.",
          "Pioneered a research initiative to build web view infrastructure on Android and iOS platforms. Identified 5% app size reduction opportunities and successfully cut cross-platform development time by two-thirds.",
        ],
      },
      {
        title: "UI Engineer",
        team: "Growth",
        dates: "Oct 2018 – Sep 2020",
        bullets: [
          "Led a team of 2 engineers to migrate the SEO LinkedIn Learning and SEO homepage experiences to a new frontend stack and unified UI. Lifted good visits by +3.3% and led to 75K more job applies each week.",
        ],
      },
    ],
  },
];

export const communityLeadership: CvOrg[] = [
  {
    org: "Women's Alliance for Knowledge Exchange",
    location: "Global",
    roles: [
      {
        title: "Advisory Board Member",
        dates: "Jan 2026 – Present",
        bullets: [
          "Advise executive leadership on organizational strategy, operations, and long-term growth, contributing an external perspective to strengthen sustainability and mission impact.",
        ],
      },
      {
        title: "Project Advisor",
        dates: "Sep 2022 – Present",
        bullets: [
          "Provide hands-on technical coaching to 5 NGOs across 5 distinct international regions (North America, South Asia, Caribbean, East Europe, East Africa) in 3 years. Upskilled grassroots NGO leaders in SEO, web development, and design thinking.",
          "Design and lead workshops on professional development, introductory coding, and digital literacy for high school students, university computer science cohorts, and first-time entrepreneurs.",
        ],
      },
    ],
  },
  {
    org: "Women in Tech U.K.",
    location: "London, U.K.",
    roles: [
      {
        title: "Chief of Staff",
        dates: "Aug 2025 – Present",
        bullets: [
          "Drive national-level strategic initiatives to empower underrepresented communities through partnerships, program development, and large-scale event execution for a global non-profit.",
          "Supported and led 13 community events in 2025, serving a network of 5,000+ members across the U.K.",
          "Secured the largest corporate donation in chapter history through strategic partnership development.",
          "Streamlined operations and volunteer coordination, improving event delivery, internal processes, and sustainability for a fully volunteer-run organization.",
        ],
      },
      {
        title: "Head of Special Operations",
        dates: "Jan 2025 – Aug 2025",
        bullets: [],
      },
    ],
  },
];

export const speakingIntro =
  "Invited speaker, workshop lead, and judge at international conferences, hackathons, universities, and industry events, focused on frontend engineering, growth systems, and career development.";

export type CvTalk = {
  role: string;
  title?: string;
  event: string;
  location?: string;
  date: string;
  links?: { label: string; url: string }[];
  feedback?: { quotes: string[]; note?: string };
};

export const speaking: CvTalk[] = [
  {
    role: "Speaker",
    title: "Mastering LinkedIn",
    event: "i-Earn USA Alumni",
    date: "Dec 2026",
    links: [{ label: "instagram", url: "https://www.instagram.com/p/DgvD9JdIEkj/" }],
  },
  {
    role: "Speaker",
    title: "What AI Can't Do (Yet)",
    event: "SheBytesBack x incident.io",
    location: "London, U.K.",
    date: "Jul 2026",
    links: [
      { label: "event page", url: "https://www.shebytesback.com/events/she-bytes-back-x-incidentio-agentic-workflows-the-parts-they-cant-automate" },
      { label: "linkedin", url: "https://lnkd.in/p/e72sJXh8" },
    ],
  },
  {
    role: "Speaker",
    title: "Lifting as You Climb",
    event: "Women in Tech Conference",
    location: "Virtual",
    date: "May 2026",
    links: [
      { label: "recording", url: "https://www.womentech.net/en-in/video/lifting-you-climb-how-giving-back-can-propel-your-career" },
      { label: "speaker profile", url: "https://www.womentech.net/speaker/all/all/145787" },
      { label: "linkedin", url: "https://www.linkedin.com/pulse/celebrate-mentorship-2-for-1-vip-tickets-wtgc2027-exclusive-ff8of/" },
    ],
  },
  { role: "Hackathon Judge", event: "International Women's Day Power Hack: Give to Gain", location: "London, U.K.", date: "Mar 2026" },
  { role: "Hackathon Judge", event: "HuddleHive WIT Hackathon", location: "London, U.K.", date: "Mar 2026" },
  { role: "Workshop Lead", title: "Behind the Screens", event: "Tech2Empower Day for Girls", location: "Kigali, Rwanda", date: "Oct 2025" },
  { role: "Keynote", title: "Welcome to LinkedIn", event: "Day for Ukrainian Women Entrepreneurs", location: "Vilnius, Lithuania", date: "May 2025" },
  { role: "Hackathon Judge & Speaker", event: "Women in AI Safety Hackathon", location: "Virtual", date: "Mar 2025" },
  { role: "Speaker", title: "Rock Your LinkedIn Profile", event: "Harpswell ASEAN Alumni", location: "Virtual (Malaysia)", date: "Aug 2024" },
  { role: "Keynote Speaker", title: "Rock Your LinkedIn Profile", event: "LinkedIn [In]spire Day", location: "California, U.S.A.", date: "May 2024" },
  { role: "Workshop Lead", title: "Step Into Your Persona's Shoes", event: "WOW! That's Engineering", location: "California, U.S.A.", date: "Apr 2024" },
  { role: "Speaker", title: "ROC Your LinkedIn Profile with Tarin Rickett", event: "University of Rochester", location: "Virtual", date: "Feb 2024", links: [{ label: "event page", url: "https://app.joinhandshake.com/events/1481152/share_preview" }] },
  { role: "Workshop Lead", title: "Coding For Everyone", event: "Tech2Empower Day for Girls", location: "Port of Spain, Trinidad", date: "Mar 2024" },
  { role: "Workshop Lead", title: "Rock Your LinkedIn Profile", event: "University Day for Women", location: "Kathmandu, Nepal", date: "Apr 2023" },
  { role: "Panelist", title: "Student Career Panel", event: "Amherst College Tech Trek @ LinkedIn", date: "Jan 2023" },
  {
    role: "Speaker",
    title: "How to Effectively Use LinkedIn",
    event: "Youth Exchange and Study Program (YES) Alumni",
    location: "Virtual",
    date: "Aug 2021",
    links: [{ label: "post", url: "https://x.com/yesprogramnews/status/1423325441704833041" }],
  },
  {
    role: "Speaker",
    title: "YES LinkedIn Webinar",
    event: "Youth Exchange and Study Program (YES)",
    location: "Virtual",
    date: "May 2021",
    links: [
      { label: "recording", url: "https://youtu.be/ZglKIHMW55Q" },
      { label: "post", url: "https://x.com/yesprogramnews/status/1391129536897617926" },
    ],
    feedback: {
      quotes: [
        "Tarin's presentation was really eye-opening! ;)",
        "Brilliant session, really flawless...Tarin's presentation and responses were on point.",
        "Prior to this, I was very hesitant in using LinkedIn. I found it tough to navigate through it. Today's session was very insightful. I am excited to share what I learnt with my friends as well. And will definitely ask them to do the Rock your Profile course from LinkedIn Learning. Thank you so much for today",
        "Thank you so much for this! I wanted to use LinkedIn for so long but it always seemed like such a scary and faraway platform.this workshop made it seem much simpler and I'm excited to creating my profile now!",
      ],
      note: "95.7% of respondents said they will use the advice and strategies shared during this webinar to update their LinkedIn profile.",
    },
  },
  {
    role: "Panelist",
    title: "Life after graduating from UoR; what it looks like, and how to get there",
    event: "Dandyhacks, University of Rochester",
    location: "Virtual",
    date: "Oct 2020",
    links: [{ label: "instagram", url: "https://www.instagram.com/p/CGvKF0oD7m7/" }],
  },
];

export const education = {
  school: "University of Rochester",
  location: "Rochester, NY",
  degree: "B.A. Computer Science & B.A. Brain and Cognitive Sciences",
  years: "2014 – 2018",
  details: "Minors in French, Psychology. CS Peer Advisor, Teaching Assistant, board member of Women in Computing.",
};

export const coachingPrograms: CvOrg[] = [
  {
    org: "TechWomen",
    location: "U.S. State Department program",
    roles: [
      {
        title: "Professional Advisor",
        dates: "Mar 2021 – Apr 2021",
        bullets: [
          "TechWomen partners women leaders in Silicon Valley with women leaders from Africa, Central Asia and the Middle East in STEM fields.",
          "Closely mentored an Emerging Leader from Palestine to help her grow and thrive professionally. She successfully secured a new job during our mentorship period, raising her income and advancing her opportunities.",
        ],
      },
    ],
  },
  {
    org: "REACH",
    location: "LinkedIn",
    roles: [
      {
        title: "Mentor",
        dates: "Feb 2019 – Feb 2020",
        bullets: [
          "REACH is a technical apprenticeship program at LinkedIn that bridges the opportunity gap for individuals with non-traditional backgrounds.",
          "Mentored a woman returning to the workforce after motherhood as she began a career in tech. She graduated to a full-time engineer at LinkedIn and now works as a founding engineer for a health start-up.",
        ],
      },
    ],
  },
];

export const careerCoachingIntro = "LinkedIn Coaches 1:1 mentoring and profile review sessions:";

export const careerCoaching: { date: string; text: string }[] = [
  { date: "Dec 2022", text: "Kode with Klossy: 1:1 profile review session" },
  { date: "Aug 2022", text: "New Women New Yorkers" },
  { date: "Apr 2022", text: "HBCU + HSI students" },
  { date: "Mar 2022", text: "Year Up: Giving InDay virtual coaches" },
  { date: "Jul 2021", text: "YES students" },
  { date: "Dec 2020", text: "NYU Center for New Immigrant Education" },
  { date: "Nov 2020", text: "Year Up: Community InDay virtual coaches event" },
  { date: "Nov 2020", text: "Upwardly Global: Profile 101" },
  { date: "Sep 2020", text: "MLT CP closing virtual networking" },
  { date: "Sep 2020", text: "Merit America" },
  { date: "Jul 2020", text: "Matriculate" },
  { date: "Mar 2020", text: "Year Up: Giving Back InDay networking and coaches" },
  { date: "Jan 2020", text: "10,000 Degrees: mentor and meet first-gen college students" },
];
