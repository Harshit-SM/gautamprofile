export const NAV = [['home','Home'],['about','About'],['experience','Experience'],['skills','Skills'],['education','Education'],['awards','Awards'],['projects','Work'],['contact','Contact']]
export const EMAIL = 'gautamg070402@gmail.com'
export const PHONE = { href: 'tel:+919321696803', text: '+91 93216 96803' }
export const LINKS = { linkedin: 'https://www.linkedin.com/in/gautamgupta07' }
export const RESUME = '/Gautam_Gupta_CV.pdf'
export const EXP = [
  { date: 'Current role', role: 'Software Developer – Core Application', org: 'Universal Sompo General Insurance Co. Ltd.', meta: 'Mumbai', points: [
    ['Develop PL/SQL triggers, functions and stored procedures that ', 'eliminated repeat tickets for 10+ recurring issues', ' in the Genisys Configurator (GC) insurance web application.'],
    ['Write complex Oracle SQL queries using ', 'joins, subqueries and views', ' to extract data from multiple tables.'],
    ['Analyse user requirements and ', 'automate 5+ daily and monthly business reports', ' using PL/SQL and Toad.'],
    ['Debug and resolve ', '90+ production issues and user queries per week', ' via Zoho and Unisolve.'],
    ['Deploy code to UAT, Sanity, Pre-Prod and Production; took ownership of server space management, downtime activities and application pool recycling.'],
    ['Build front-end report pages using ', '.NET (Visual Studio)', ' for commonly requested reports.']] },
  { date: 'May 2023 - Nov 2024', role: 'Application Support (Level 1)', org: 'Adecco India Pvt. Ltd. – Wipro Ltd.', meta: 'Mumbai', points: [
    ['Wrote ', 'SQL queries', ' to extract reports as per business requirements.'],
    ['Updated and corrected user records in the database using MySQL / SQL query browser.'],
    ['Supported ', 'Health and Motor insurance', ' products, handling policy claim, renewal and cancellation issues and daily production queries.']] },
  { date: 'Aug 2022 - Mar 2023', role: 'Desktop Support (Trainee)', org: 'Vision India Service Pvt. Ltd. – Teams Computer Pvt. Ltd.', meta: 'Mumbai', points: [
    ['Troubleshot hardware and software issues and installed operating systems (Windows 7, 10, 11) and software such as Microsoft Office and antivirus.']] },
]
export const SKILLS = [['Oracle'],['Oracle SQL'],['PL/SQL'],['MySQL'],['Toad'],['.NET'],['Python'],['Java'],['HTML'],['Excel']]
export const TABS = {
  'Database & Development': ['Oracle','Oracle SQL','PL/SQL','MySQL','DML','Report Automation'],
  'PL/SQL & SQL': ['Triggers','Functions','Stored Procedures','Packages','Cursors','Exception Handling','Views','Joins','Subqueries','Query Tuning'],
  'Programming & Web': ['.NET (Visual Studio)','Python','Java','HTML'],
  'Practices & Environments': ['Debugging','Production Support','Requirement Analysis','Code Deployment','UAT','Pre-Prod','Production'],
  'Tools': ['Toad','Visual Studio','Zoho','Unisolve','Microsoft Excel'],
}
export const EDU = [
  { date: 'April 2022', tag: 'BSc. IT', title: 'BSc. Information Technology', school: 'S.K. Somaiya College of Arts, Science and Commerce, Mumbai | CGPI: 8.65 / 10' },
  { date: 'February 2019', tag: '12th Science', title: '12th (Science)', school: 'I.D.U.B.S. Junior College of Science and Commerce, Bhandup, Mumbai | 66.31%' },
  { date: 'March 2017', tag: '10th', title: '10th', school: 'R.A.U.B.S. English High School, Bhandup, Mumbai | 85.60%' },
]
export const AWARDS = [
  { date: 'Universal Sompo', tag: '1× Award', title: 'Customer Comrade Award', note: 'Recognised for fast issue resolution.', ic: '🏆' },
  { date: 'Universal Sompo', tag: '2× Award', title: 'Stronger Together Award', note: 'Recognised for team collaboration.', ic: '🏆' },
  { date: 'Apr 2025 - Nov 2026', tag: 'NPTEL', title: 'Programming in Java', note: 'NPTEL Online Certification (via Swayam).', ic: '📜' },
]
export const PROJECTS = [
  { c: '#f87171', name: 'Recurring issue fixes', shot: 'db', sub: '(PL/SQL triggers, functions and procedures)',
    text: 'Developed PL/SQL triggers, functions and stored procedures that eliminated repeat tickets for 10+ recurring issues in the Genisys Configurator (GC) insurance web application, built on complex Oracle SQL using joins, subqueries and views.',
    tags: ['oracle','pl-sql','triggers','stored-procedures'] },
  { c: '#34d399', name: 'Report automation', shot: 'report', sub: '(Daily and monthly business reports)',
    text: 'Analysed user requirements and automated 5+ daily and monthly business reports with PL/SQL and Toad, and built .NET (Visual Studio) front-end report pages for the reports requested most often.',
    tags: ['plsql','toad','dotnet','reporting'] },
  { c: '#a78bfa', name: 'Production support and releases', shot: 'deploy', sub: '(UAT to Production)',
    text: 'Resolve 90+ production issues and user queries a week through Zoho and Unisolve, and deploy code across UAT, Sanity, Pre-Prod and Production, including server space management, downtime activities and application pool recycling.',
    tags: ['debugging','deployment','uat','production-support'] },
]
export const EXPERTISE = [
  ['db', 'Oracle & SQL', 'Joins, subqueries, views and query tuning'],
  ['pl', 'PL/SQL', 'Triggers, functions, packages and cursors'],
  ['proc', 'Stored Procedures', 'Exception handling and reusable logic'],
  ['rep', 'Report Automation', 'Business reports built with PL/SQL and Toad'],
  ['wrench', 'Production Support', '90+ queries resolved every week'],
  ['git', 'Code Deployment', 'UAT, Pre-Prod and Production releases'],
  ['net', '.NET Reports', 'Front-end report pages in Visual Studio'],
  ['bolt', 'Requirement Analysis', 'Turning business needs into working code'],
]
