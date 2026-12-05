// Portfolio content. Every fact comes from Aseel Ibrahim's CV (the single source of truth).
// Edit this file to update the site; components never hard-code content.
import type {
  Certification,
  Education,
  HeroContent,
  Job,
  Language,
  Profile,
  Project,
  SkillGroup,
  Strength,
} from './types'

export const profile: Profile = {
  name: 'Aseel Ibrahim',
  fullName: 'Aseel Ibrahim Abu Al Salqan',
  title: 'Senior QA Engineer',
  subtitle: 'QA Automation · Software Engineer',
  location: 'Amman, Jordan',
  email: 'aseel.ibrahim1997@gmail.com',
  phone: '+962 79 506 5044',
  phoneHref: 'tel:+962795065044',
  linkedin: 'https://www.linkedin.com/in/aseel-ibrahim-58964518b',
  linkedinLabel: 'linkedin.com/in/aseel-ibrahim-58964518b',
  intro:
    'Software engineer specialised in quality assurance and test automation. I plan, execute and automate testing so teams ship high-quality products, from Drupal CMS platforms to web, mobile and API services.',
  summary:
    'A software engineer specialised in quality assurance procedures and testing methodologies. With a solid base in test planning, execution and automation, my goal is to use my knowledge and expertise to lead the organisation\'s continuous-improvement programmes and guarantee the delivery of high-quality products.',
  availability:
    'Hiring for Senior QA, QA Automation or QA leadership? The fastest way to reach me is email or LinkedIn.',
}

export const education: Education[] = [
  {
    title: "Bachelor's Degree in Software Engineering",
    place: 'Princess Sumaya University for Technology',
    where: 'Amman, Jordan',
    year: '2019',
  },
  {
    title: 'General Secondary Education, Information Technology branch',
    place: 'Al Dur Al Manthur School',
    where: 'Amman, Jordan',
    year: '2015',
  },
]

export const certification: Certification = {
  title: 'Full Stack Angular & Spring Boot',
  issuer: 'Udemy online course · 26 hours',
  year: 'Completed 2025',
  description:
    'Angular front-end architecture, Spring Boot back-end services, REST APIs, authentication and secure communication (HTTPS). Strengthened my understanding of front-end/back-end integration, API testing and end-to-end testing from a QA perspective.',
}

export const languages: Language[] = [
  { name: 'Arabic', level: 'Native' },
  { name: 'English', level: 'Very good command' },
]

export const experience: Job[] = [
  {
    role: 'Senior QA Engineer',
    company: 'Vardot',
    location: 'Amman, Jordan',
    start: 'Dec 2025',
    end: 'Present',
    current: true,
    summary: 'Leading QA and automation strategy for large-scale Drupal / PHP content management systems.',
    points: [
      'Lead comprehensive quality assurance and automation strategies for large-scale CMS platforms built on Drupal and PHP.',
      'Design, develop and maintain robust end-to-end automation suites with Cypress and Playwright.',
      'Run multi-platform, cross-browser and cross-device testing (iPhone, iPad, MacBook, Android, iOS) on BrowserStack to protect responsive performance and UI integrity.',
      'Conduct SEO, web-crawling and site-audit testing with Screaming Frog to improve site health and technical compliance.',
      'Use AI-assisted tools, GitHub Copilot and Gemini, in Visual Studio Code to accelerate test scripting and code efficiency.',
      'Author and maintain project, CMS and QA documentation in GitBook and Atlassian Jira Rovo.',
      'Manage version-control workflows and collaborate across teams with Bitbucket.',
    ],
    tools: ['Cypress', 'Playwright', 'BrowserStack', 'Screaming Frog', 'Drupal', 'PHP', 'GitHub Copilot', 'Gemini', 'GitBook', 'Jira Rovo', 'Bitbucket'],
  },
  {
    role: 'Mid-Level Quality Engineer',
    company: 'Madfoatcom',
    location: 'Amman, Jordan',
    start: 'Nov 2022',
    end: 'Dec 2025',
    summary: 'Test strategy, manual and automated testing for web and mobile applications, and mentoring junior QA engineers.',
    points: [
      'Conducted comprehensive test strategies: functional, regression, performance and user acceptance testing.',
      'Performed manual and automated testing of web and mobile apps for functionality, usability and cross-platform compatibility using Selenium and Appium.',
      'Developed test cases, test scripts and test data sets to validate functionality and performance against requirements.',
      'Logged, tracked and managed defects in JIRA, keeping teams transparent and accountable.',
      'Mentored junior QA engineers on testing best practices, automation techniques and tool usage.',
      'Worked with the Katalon testing tool.',
    ],
    tools: ['Selenium', 'Appium', 'Katalon', 'Jira'],
  },
  {
    role: 'Quality Engineer',
    company: 'KAIT Solutions',
    location: 'New York, USA (remote)',
    start: 'Aug 2021',
    end: 'Nov 2022',
    summary: 'Manual testing across the Agile life cycle plus pure UI automation, performance and security testing.',
    points: [
      'Conducted manual testing through the complete Agile project life cycle with Jira and Confluence.',
      'Built UI automation scenarios with Selenium WebDriver, ChroPath and XPath to identify page selectors.',
      'Applied functional and regression testing strategies.',
      'Tested performance and security vulnerabilities of APIs, web and mobile apps with OWASP ZAP and JMeter.',
      'Applied the Page Object Model, Page Factory and wait strategies in the automation framework.',
    ],
    tools: ['Selenium WebDriver', 'ChroPath', 'XPath', 'JMeter', 'ZAP', 'Page Object Model', 'Jira', 'Confluence'],
  },
  {
    role: 'Quality Engineer & Quality Analyst',
    company: 'Aspire',
    location: 'Amman, Jordan',
    start: 'Oct 2019',
    end: 'Jul 2021',
    summary: 'Java/Groovy Cucumber framework covering APIs, web, mobile and end-to-end flows, plus cloud data verification.',
    points: [
      'Worked on a Java and Groovy framework with Cucumber covering API, web, mobile and end-to-end testing, using Jenkins and GitHub via Sourcetree.',
      'Supported production deployments and ran smoke and regression testing by service priority.',
      'Ran regular checks on the quality of data saved to the database and other services.',
      'Built helper classes to connect to databases, streams and SFTPs.',
      'Verified AWS Kinesis and S3, manually and through automation, and compared data across files, databases and the cloud.',
      'Met local and international clients, virtually and face to face.',
      'Tested platforms and mobile apps with Jira and the Charles debugging proxy for performance and stability.',
    ],
    tools: ['Java', 'Groovy', 'Cucumber', 'Jenkins', 'GitHub', 'Sourcetree', 'AWS Kinesis', 'S3', 'SFTP', 'Charles'],
  },
  {
    role: 'Intern',
    company: 'Royal Scientific Society',
    location: 'Amman, Jordan',
    start: 'Jun 2019',
    end: 'Aug 2019',
    summary: 'First steps in QA.',
    points: ['Practised writing test cases and testing web applications manually.'],
    tools: ['Manual testing', 'Test cases'],
  },
]

export const skillGroups: SkillGroup[] = [
  {
    id: 'automation',
    name: 'Test automation',
    blurb: 'End-to-end, UI and BDD frameworks',
    items: ['Cypress', 'Playwright', 'Selenium WebDriver', 'Appium', 'Katalon', 'Cucumber', 'JUnit', 'behave', 'Page Object Model', 'Page Factory', 'ChroPath / XPath'],
  },
  {
    id: 'api',
    name: 'API, performance & security',
    blurb: 'Services, load and vulnerabilities',
    items: ['Postman', 'Swagger', 'SOAP UI', 'Dredd', 'JMeter', 'OWASP ZAP', 'Charles', 'Fiddler', 'JSON', 'XML'],
  },
  {
    id: 'web',
    name: 'Cross-device & web quality',
    blurb: 'Browsers, devices, SEO and CMS',
    items: ['BrowserStack', 'Screaming Frog', 'Drupal CMS', 'Android Studio', 'iOS / Android devices'],
  },
  {
    id: 'data',
    name: 'Databases & data',
    blurb: 'Validating what gets stored',
    items: ['Microsoft SQL Server', 'Oracle', 'MySQL', 'PostgreSQL', 'BigQuery', 'DBeaver', 'Firebase', 'CSV', 'PGP'],
  },
  {
    id: 'devops',
    name: 'Cloud, CI & version control',
    blurb: 'Pipelines, cloud and file transfer',
    items: ['AWS', 'Kinesis', 'S3', 'Jenkins', 'Maven', 'Git', 'GitHub', 'Bitbucket', 'Sourcetree', 'Grafana', 'WinSCP', 'SFTP', 'Braze'],
  },
  {
    id: 'code',
    name: 'Languages & frameworks',
    blurb: 'What I script and read',
    items: ['Java', 'Groovy', 'JavaScript', 'PHP', 'Python', 'Ruby', 'C / C++ / C#', 'Angular', 'Node.js', 'Spring Boot'],
  },
  {
    id: 'workflow',
    name: 'Workflow, docs & AI',
    blurb: 'Tracking, writing, assisting',
    items: ['Jira', 'Confluence', 'Jira Rovo', 'GitBook', 'GitHub Copilot', 'Gemini', 'Microsoft Office'],
  },
  {
    id: 'env',
    name: 'Environments & IDEs',
    blurb: 'Where the work happens',
    items: ['Visual Studio Code', 'IntelliJ', 'Eclipse', 'STS', 'NetBeans', 'PyCharm', 'Visual Studio', 'Ubuntu (Linux)', 'WSL', 'Windows', 'XAMPP', 'Notepad++'],
  },
]

export const testingTypes = [
  'Functional',
  'Regression',
  'Smoke',
  'Performance',
  'Security vulnerability',
  'User acceptance',
  'End-to-end',
  'API',
  'Cross-browser',
  'Cross-device',
  'Mobile',
  'SEO & site audit',
  'Data integrity',
  'Manual',
]

export const projects: Project[] = [
  {
    title: 'End-to-end automation for enterprise Drupal CMS platforms',
    context: 'Vardot · Senior QA Engineer',
    description:
      'Quality and automation strategy for large-scale content management systems built on Drupal and PHP.',
    highlights: [
      'Cypress and Playwright end-to-end suites',
      'Cross-device runs on BrowserStack',
      'SEO and site audits with Screaming Frog',
      'QA documentation in GitBook and Jira Rovo',
    ],
    stack: ['Cypress', 'Playwright', 'BrowserStack', 'Drupal'],
  },
  {
    title: 'Cucumber framework for APIs, web, mobile and E2E',
    context: 'Aspire · Quality Engineer & Analyst',
    description:
      'A Java and Groovy BDD framework that handled API, web, mobile and end-to-end testing, wired into Jenkins.',
    highlights: [
      'Helper classes for databases, streams and SFTPs',
      'AWS Kinesis and S3 verification',
      'Automated data comparison across files, DBs and cloud',
      'Smoke and regression for production deployments',
    ],
    stack: ['Java', 'Groovy', 'Cucumber', 'Jenkins', 'AWS'],
  },
  {
    title: 'Web and mobile test strategy',
    context: 'Madfoatcom · Mid-Level Quality Engineer',
    description:
      'Functional, regression, performance and UAT strategies for web and mobile applications, with manual and automated coverage.',
    highlights: [
      'Selenium and Appium automation',
      'Test cases, scripts and test data sets',
      'Defect lifecycle in JIRA',
      'Mentoring junior QA engineers',
    ],
    stack: ['Selenium', 'Appium', 'Katalon', 'Jira'],
  },
  {
    title: 'UI automation, performance and security testing',
    context: 'KAIT Solutions · Quality Engineer (remote, USA)',
    description:
      'Pure front-end UI automation and non-functional testing of APIs, web and mobile apps inside an Agile team.',
    highlights: [
      'Page Object Model and Page Factory',
      'Selector strategy with ChroPath and XPath',
      'Performance testing with JMeter',
      'Vulnerability checks with ZAP',
    ],
    stack: ['Selenium WebDriver', 'JMeter', 'ZAP'],
  },
  {
    title: 'Sinnara: phishing awareness platform',
    context: 'Graduation project · with Green Circle Company',
    description:
      'A collaboration with Green Circle Company on phishing awareness, built from three components.',
    highlights: [
      'Phishing detection tool to check email safety',
      'KPI indicator to measure user performance',
      'Learning management system to improve it',
    ],
    stack: ['Security awareness', 'KPI', 'LMS'],
  },
]

export const strengths: Strength[] = [
  {
    title: 'QA strategy',
    text: 'Leading quality and automation strategy for large-scale CMS platforms, and shaping functional, regression, performance and UAT strategies.',
    evidence: 'Vardot · Madfoatcom',
    icon: 'strategy',
  },
  {
    title: 'Automation engineering',
    text: 'Designing and maintaining E2E suites in Cypress and Playwright, with a background in Selenium, Appium, Katalon and Cucumber frameworks.',
    evidence: 'Vardot · Madfoatcom · KAIT · Aspire',
    icon: 'automation',
  },
  {
    title: 'Coverage across every screen',
    text: 'Cross-browser and cross-device testing on iPhone, iPad, MacBook, Android and iOS through BrowserStack, plus SEO and site audits.',
    evidence: 'Vardot',
    icon: 'devices',
  },
  {
    title: 'Problem-solving with data',
    text: 'Building helper classes for databases, streams and SFTPs, and automating data comparison across files, databases and the cloud.',
    evidence: 'Aspire',
    icon: 'data',
  },
  {
    title: 'Collaboration & documentation',
    text: 'Working across teams in Bitbucket, Jira and Confluence, meeting local and international clients, and writing QA documentation in GitBook.',
    evidence: 'Vardot · KAIT · Aspire',
    icon: 'people',
  },
  {
    title: 'Mentoring & leadership',
    text: 'Mentoring junior QA engineers on best practices, automation techniques and tools, and leading QA strategy as a senior engineer.',
    evidence: 'Madfoatcom · Vardot',
    icon: 'lead',
  },
]

export const heroContent: HeroContent = {
  coreTools: ['Cypress', 'Playwright', 'Selenium', 'Appium', 'BrowserStack', 'Jira'],
}
