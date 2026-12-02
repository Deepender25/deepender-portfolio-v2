import type { CaseStudy } from './types';

/*
 * Attend-Sight. Copy rules from the project's sources (README, code, commit
 * history, live login page): it is a personal attendance tracker for students,
 * the student marks their own classes, and the AI is used to read a timetable
 * picture. No usage numbers, test results or user counts are stated anywhere,
 * so none are given.
 */
const attendSight: CaseStudy = {
  seoTitle: 'Attend-Sight - Attendance Tracker Case Study',
  seoDescription:
    'Attend-Sight is a mobile-first attendance tracker for students. Upload a timetable photo, let AI read it, mark classes in a tap and see your attendance clearly.',
  keywords: [
    'attendance tracker',
    'student attendance app',
    'AI timetable reader',
    'timetable to schedule',
    'Gemini API',
    'mobile-first web app',
    'installable PWA',
    'attendance analytics',
    'class schedule app',
    'React 19',
    'TypeScript',
    'Tailwind CSS',
    'Express.js',
    'Framer Motion',
    'Recharts',
  ],
  year: '2026',
  accent: '#a3e635',
  tagline: 'Photograph your timetable. Track every class in a tap.',
  summary:
    'Attend-Sight is a mobile-first web app that helps students keep track of their own attendance. You upload a picture of your class timetable and AI turns it into a weekly schedule. Each day you mark classes as present, absent or cancelled, and the app shows how you are doing per subject, week by week. It installs on a phone like an app, and it is live on the web.',
  facts: [
    { label: 'Type', value: 'Web app (installable)' },
    { label: 'Year', value: '2026' },
    { label: 'Status', value: 'Live' },
    { label: 'Platform', value: 'Mobile first, desktop too' },
  ],
  sections: [
    {
      id: 'story',
      nav: 'The story',
      eyebrow: 'The story',
      title: 'From a first commit to a phone-first product.',
      paragraphs: [
        'The problem is a familiar one for students: attendance is often counted, and it is easy to lose track of how many classes you have attended in each subject. Typing a whole timetable into a tracker by hand is the kind of chore that makes people give up on it.',
        'The first commit landed in early February 2026. In the first days the project gained a full sign-in system with email codes, a native-feeling dark interface with glass-style panels, and a schedule page. By mid-February it was prepared for deployment on Vercel, redesigned from scratch for touch screens and made installable from a phone’s browser. It started life under the name AttendAI and was renamed Attend Sight on 13 February.',
        'Work continued in bursts after that: a polish pass on the date bar in February, a fix to the email code flow in April, and a larger interface refactor, a new upload menu, a new logo and a desktop layout pass between late May and early June 2026.',
      ],
      points: [
        'Early February 2026: first commit, accounts with email verification and a dark interface.',
        'Mid February 2026: deployed to the web, redesigned for touch, made installable and renamed Attend Sight.',
        'April to June 2026: fixes, a refreshed interface, a new logo and a better desktop view.',
      ],
    },
    {
      id: 'problem',
      nav: 'The problem',
      eyebrow: 'The problem',
      title: 'Tracking attendance should not start with a chore.',
      paragraphs: [
        'A timetable is usually a grid in a picture or a PDF. To track attendance you need every class from that grid inside an app, with the right day, time, subject, room and group. Entering it by hand is slow and easy to get wrong, and a tracker that is annoying on day one does not survive to day thirty.',
        'Attend-Sight aims to remove that first step and keep every later step small. It reads the timetable for you, and then asks for one tap per class.',
      ],
      points: [
        'Turn a timetable picture into a real schedule without typing it in.',
        'Mark each class in a tap, on a phone, in a few seconds.',
        'See attendance per subject, so you know where you stand.',
        'Handle real timetables: lab groups, clashes and cancelled classes.',
        'Keep each semester separate, and keep past ones to look back on.',
      ],
    },
    {
      id: 'how-it-works',
      nav: 'How it works',
      eyebrow: 'How it works',
      title: 'From a picture to a daily habit.',
      paragraphs: [
        'A student does a few simple things: sign up, add the timetable, check what the AI read, and then mark classes as the days go by.',
      ],
      diagram: {
        type: 'timeline',
        caption: 'The journey from signing up to seeing attendance statistics.',
        steps: [
          { icon: 'UserCheck', phase: 'Start', title: 'Create an account', text: 'Register with an email address and confirm it with a one-time code sent by email. Signing in afterwards uses email and password.' },
          { icon: 'Camera', phase: 'Add', title: 'Upload the timetable', text: 'Choose a picture of your class timetable. There is no form to fill in.' },
          { icon: 'Sparkles', phase: 'Add', title: 'AI reads the grid', text: 'AI turns the picture into classes with a day, a time, a subject, and a room and group when they are shown.' },
          { icon: 'ListChecks', phase: 'Check', title: 'Review and resolve', text: 'You look over the result and fix anything that is off. If two groups sit in the same slot, the app asks which one is yours.' },
          { icon: 'CalendarCheck', phase: 'Track', title: 'Mark each class', text: 'Every day shows that day’s classes. Mark each one present, absent or cancelled, and go back to earlier dates when you forgot.' },
          { icon: 'ChartLine', phase: 'Understand', title: 'See how you are doing', text: 'Totals, trends and per-subject figures update as you mark. Weak subjects are easy to spot.' },
        ],
      },
    },
    {
      id: 'capabilities',
      nav: 'Capabilities',
      eyebrow: 'Capabilities',
      title: 'What Attend-Sight can do.',
      diagram: {
        type: 'grid',
        caption: 'Nine things Attend-Sight can do.',
        items: [
          { icon: 'Camera', accent: true, title: 'Reads a timetable picture', text: 'AI extracts classes from an image of your timetable and builds the weekly schedule for you.' },
          { icon: 'Users', accent: true, title: 'Understands groups and clashes', text: 'Lab groups are picked up, and when two options share a slot the app asks you to choose one.' },
          { icon: 'CalendarCheck', accent: true, title: 'One-tap marking', text: 'Mark a class present, absent or cancelled. Past dates can be marked too, so a missed day is easy to fix.' },
          { icon: 'Pencil', title: 'Edit by hand', text: 'Add a class, change one or remove one at any time, without uploading anything again.' },
          { icon: 'ChartLine', accent: true, title: 'Statistics and trends', text: 'Percentages for attended, missed and cancelled classes, a weekly trend and a breakdown by subject.' },
          { icon: 'Gauge', title: 'Subject health', text: 'Each subject is shown as good, warning or critical, with the weakest ones listed first.' },
          { icon: 'GraduationCap', title: 'Semesters', text: 'Archive a finished semester, start a new one and open old ones later to review the details.' },
          { icon: 'Smartphone', title: 'Installs like an app', text: 'Add it to a phone’s home screen from the browser. It is designed for touch first.' },
          { icon: 'Palette', title: 'Dark and light themes', text: 'Switch the look to suit the time of day, and choose a profile avatar.' },
        ],
      },
    },
    {
      id: 'from-photo-to-record',
      nav: 'Photo to record',
      eyebrow: 'From photo to record',
      title: 'How a timetable becomes attendance records.',
      paragraphs: [
        'There are two stages. First, the picture becomes a schedule that you have checked. After that, every class you mark becomes an attendance record for that date, and the statistics are worked out from those records.',
        'The AI step only reads the picture, and a person confirms the result before it is used. Cancelled classes are kept apart from absences, so a class that never happened does not count against you.',
      ],
      diagram: {
        type: 'flow',
        caption: 'How a timetable picture becomes a schedule, then attendance records and statistics.',
        rows: [
          { title: 'A picture of your timetable', sub: 'A photo or screenshot of the class grid' },
          { title: 'AI reads it', sub: 'Days, times, subjects, rooms and groups' },
          {
            label: 'Clean up',
            fan: [
              { title: 'Clashes', sub: 'Pick your group when two share a slot' },
              { title: 'Review', sub: 'Check the list and fix mistakes' },
            ],
          },
          { title: 'Your weekly schedule', sub: 'Saved to your account' },
          { title: 'Each day, mark the classes', sub: 'Present, absent or cancelled' },
          {
            label: 'Worked out from your marks',
            fan: [
              { title: 'Totals', sub: 'Attended, missed, cancelled' },
              { title: 'Weekly trend', sub: 'How each week went' },
              { title: 'Per subject', sub: 'Good, warning or critical' },
            ],
          },
          { title: 'A clear view of your attendance', sub: 'Updated every time you mark a class', tone: 'accent' },
        ],
      },
    },
    {
      id: 'insights',
      nav: 'Insights',
      eyebrow: 'Insights',
      title: 'Know where you stand, subject by subject.',
      paragraphs: [
        'The analysis page turns the marks into pictures you can read at a glance. It shows the share of classes attended, missed and cancelled, how each week went, and a card for every subject.',
        'Subjects are ranked with the weakest first and labelled good, warning or critical, so it is obvious which subject needs attention before it becomes a problem.',
      ],
      points: [
        'Overall totals for attended, missed and cancelled classes.',
        'A weekly trend that shows whether things are improving.',
        'A card for every subject with its own figures, weakest subject first.',
        'The same overview on the dashboard, next to today’s classes.',
      ],
    },
    {
      id: 'semesters',
      nav: 'Semesters',
      eyebrow: 'Semesters',
      title: 'A fresh start each term, with the past kept.',
      paragraphs: [
        'When a semester ends, the student can name it, archive it and begin a new one. The finished semester keeps its schedule and its records, and it can be opened again later to see subject-by-subject details. Archived semesters can be deleted if they are no longer needed.',
      ],
    },
    {
      id: 'privacy',
      nav: 'Privacy',
      eyebrow: 'Your data',
      title: 'Your own attendance, behind your own account.',
      paragraphs: [
        'Attend-Sight stores one student’s own schedule and attendance. It does not track anyone else and does not use cameras or face recognition. Each person has a private account, and the controls below sit in the app’s settings.',
      ],
      diagram: {
        type: 'grid',
        caption: 'The account and data controls in Attend-Sight.',
        columns: 4,
        items: [
          { icon: 'Mail', accent: true, title: 'Email verification', text: 'New accounts are confirmed with a one-time code sent by email. Codes expire after ten minutes.' },
          { icon: 'KeyRound', title: 'Protected passwords', text: 'Passwords are stored hashed, not as plain text.' },
          { icon: 'Lock', title: 'Password reset', text: 'Forgot it? A code sent to your email lets you set a new one. You can also change it in settings.' },
          { icon: 'Settings', title: 'Email changes', text: 'Changing your email address needs a code sent to confirm it.' },
          { icon: 'Archive', title: 'Delete a semester', text: 'Archived semesters can be removed on their own.' },
          { icon: 'UserX', accent: true, title: 'Delete all data', text: 'A clearly marked danger zone in settings clears everything, after a confirmation.' },
        ],
      },
    },
    {
      id: 'under-the-hood',
      nav: 'Under the hood',
      eyebrow: 'Under the hood',
      title: 'Three parts working together.',
      paragraphs: [
        'A React web app is what the student sees: the dashboard, schedule, analysis and settings. A small Express server handles accounts, email codes and saving data. The AI model reads timetable pictures. The app is deployed on Vercel and can be installed from the browser like a native app.',
      ],
      diagram: {
        type: 'layers',
        caption: 'The parts of Attend-Sight, from the student down to the services behind it.',
        layers: [
          {
            label: 'Where students use it',
            parts: [
              { icon: 'Smartphone', title: 'Phone', text: 'Installable from the browser, built for touch' },
              { icon: 'Laptop', title: 'Desktop', text: 'A multi-column layout on larger screens' },
            ],
          },
          {
            label: 'Attend-Sight',
            parts: [
              { icon: 'AppWindow', title: 'Web app', text: 'Dashboard, schedule, analysis and settings' },
              { icon: 'Server', accent: true, title: 'Server', text: 'Accounts, email codes and saving your data' },
              { icon: 'ChartLine', title: 'Statistics', text: 'Totals, trends and per-subject health' },
            ],
          },
          {
            label: 'Services',
            parts: [
              { icon: 'Sparkles', title: 'Gemini AI', text: 'Reads the timetable picture' },
              { icon: 'Mail', title: 'Email', text: 'One-time codes for sign-up and recovery' },
              { icon: 'Cloud', title: 'Vercel', text: 'Hosts the live app' },
            ],
          },
        ],
      },
      stack: [
        { group: 'Web app', items: ['React 19', 'TypeScript', 'React Router', 'Vite'] },
        { group: 'Look and feel', items: ['Tailwind CSS', 'Framer Motion', 'Lucide icons', 'Recharts'] },
        { group: 'Server', items: ['Express.js', 'Nodemailer', 'bcryptjs'] },
        { group: 'AI', items: ['Google Gemini API'] },
        { group: 'Delivery', items: ['Vercel', 'Installable web app (PWA)'] },
      ],
    },
    {
      id: 'status',
      nav: 'Status',
      eyebrow: 'Status',
      title: 'Where it stands.',
      paragraphs: [
        'Attend-Sight is live on the web and the code is public on GitHub. It is a personal project.',
        'Some limits are worth knowing about. The AI reads a picture of a timetable, so a clear image gives the best result, and the review step exists because a reading can still need a fix. Marking attendance is manual: the app does not detect attendance on its own. It is built for one student’s own tracking, not for teachers or whole classes.',
      ],
      points: [
        'Timetables are added from a picture, so image quality matters.',
        'Attendance is marked by the student, not detected automatically.',
        'Built for an individual student, with no teacher or class-wide view.',
      ],
    },
  ],
};

export default attendSight;
