import type { CaseStudy } from './types';

/*
 * Campus Connect AI (listed in the portfolio as "Campus Chatbot"). Copy rules
 * from the project's report and synopsis: a university project at
 * Gurugram University (Jan to May 2026). Every number comes from the final
 * report. The public GitHub repo holds the overview and architecture only,
 * not the code.
 */
const campusConnect: CaseStudy = {
  seoTitle: 'Campus Connect AI - Campus Chatbot Case Study',
  seoDescription:
    'Campus Connect AI is a multilingual campus chatbot that answers student questions only from official university documents, on the web and Telegram.',
  keywords: [
    'campus chatbot',
    'RAG chatbot',
    'multilingual chatbot',
    'Indian languages',
    'university AI assistant',
    'retrieval-augmented generation',
    'Telegram bot',
    'admin dashboard',
    'PDF knowledge base',
    'Next.js',
    'Flask',
    'ChromaDB',
    'Supabase',
    'Gemini',
    'Gurugram University',
  ],
  year: '2026',
  accent: '#3ecf8e',
  tagline: 'A campus assistant that answers in the student’s own language, from official documents only.',
  summary:
    'Campus Connect AI is a campus information chatbot built for Gurugram University. Students ask questions on the web or on Telegram, in English or in an Indian language, and get an answer written in the same script. Every answer comes from the official documents the university has uploaded, and when the documents do not cover a question, it says so instead of guessing. Staff run it through an admin dashboard with no technical skills needed.',
  facts: [
    { label: 'Type', value: 'University project, AI chatbot' },
    { label: 'Year', value: '2026' },
    { label: 'Status', value: 'Working system, pilot ready' },
    { label: 'Channels', value: 'Web and Telegram' },
  ],
  sourceNote: 'Repository has the overview and architecture, not the code',
  sections: [
    {
      id: 'story',
      nav: 'The story',
      eyebrow: 'The story',
      title: 'A university project aimed at a real campus problem.',
      paragraphs: [
        'Campus Connect AI was built as a Bachelor of Technology project in Computer Science and Engineering (Artificial Intelligence) at Gurugram University, over the January to May 2026 term. It began as a synopsis in February 2026 and ended as a full project report in May.',
        'The idea started from how information moves on a campus. Admission steps, fee schedules and exam timetables live in PDF circulars, notice boards, the university website and messaging groups, and the same questions reach staff again and again. The project asked whether one assistant, always available and speaking the student’s language, could take that load.',
        'The first plan was simpler. The synopsis described reading documents with a basic text extractor, splitting them into paragraphs and answering from the closest matches, with questions standardised into English first. By the final report the design had grown: documents are read with layout-aware extraction so tables survive, and the reply is forced into the script the student wrote in. A full admin dashboard and a Telegram bot were added around it.',
      ],
    },
    {
      id: 'problem',
      nav: 'The problem',
      eyebrow: 'The problem',
      title: 'The same questions, in a language many students find hard.',
      paragraphs: [
        'The report names five problems at the university: staff answering the same questions over and over, official information that is almost all in English, no help outside working hours, information scattered across formats, and no way to scale when many students ask at once, such as around admissions or exam results.',
        'It also points to published research. One study it cites found that faculty in Indian universities lose between 15 and 30 percent of their productive time to administrative work such as repetitive queries. Another found that students who get academic information in their native language as well as English understand it 23 percent better. Those are findings from the cited papers, not measurements from this project.',
      ],
      points: [
        'Repetitive questions about deadlines, fees, hostel rules and exam dates take staff time.',
        'Students from Hindi-medium and Punjabi-medium schooling can miss deadlines when the information is only in English.',
        'Help desks and office hours do not cover evenings, weekends or exam periods.',
        'Information is spread over PDFs, notice boards, the website and verbal announcements.',
        'A few staff cannot answer hundreds of students at the same moment.',
      ],
    },
    {
      id: 'how-it-works',
      nav: 'How it works',
      eyebrow: 'How it works',
      title: 'From a PDF on the admin’s desk to an answer on a phone.',
      paragraphs: [
        'The system has two sides. Staff teach it by uploading official documents. Students use it by asking questions. Nothing is typed into the assistant’s head by hand: it knows what the uploaded documents say, and nothing more.',
      ],
      diagram: {
        type: 'timeline',
        caption: 'The six steps from an uploaded document to a student’s answer.',
        steps: [
          { icon: 'Upload', phase: 'Teach', title: 'Staff upload a document', text: 'An administrator or moderator picks a file in the dashboard and clicks upload. No database knowledge is needed.' },
          { icon: 'ScanText', phase: 'Teach', title: 'The document is read', text: 'Tables, headings and paragraphs are read in a way that keeps their structure, so a fee table stays a table.' },
          { icon: 'BookOpen', phase: 'Teach', title: 'It joins the knowledge base', text: 'The document is split into pieces that each make sense on their own, and added to a searchable store.' },
          { icon: 'MessageSquare', phase: 'Ask', title: 'A student asks', text: 'On the website chat or on Telegram, in English or in an Indian language, as a normal sentence.' },
          { icon: 'Search', phase: 'Answer', title: 'The right pieces are found', text: 'The system finds the parts of the official documents closest in meaning to the question.' },
          { icon: 'Languages', phase: 'Answer', title: 'A grounded reply, in their script', text: 'The answer is written from those pieces only, in the same language and script the student used.' },
        ],
      },
    },
    {
      id: 'capabilities',
      nav: 'Capabilities',
      eyebrow: 'Capabilities',
      title: 'What Campus Connect AI can do.',
      diagram: {
        type: 'grid',
        caption: 'Eight things Campus Connect AI can do.',
        items: [
          { icon: 'BookOpen', accent: true, title: 'Answers only from official documents', text: 'Replies are built from what the university uploaded. If the documents do not cover a question, it says the information is not available.' },
          { icon: 'Languages', accent: true, title: 'Replies in the student’s script', text: 'Hindi in Devanagari, Punjabi in Gurmukhi, Tamil, Gujarati or English, matching what the student wrote, without drifting into English.' },
          { icon: 'Smartphone', accent: true, title: 'Web and Telegram', text: 'A chat on the website and a Telegram bot, so students on a basic phone need to install nothing new.' },
          { icon: 'FileText', title: 'Reads real campus documents', text: 'Fee schedules, exam timetables and circulars keep their tables, and a failed read falls back so the upload still succeeds.' },
          { icon: 'MessagesSquare', title: 'Follows the conversation', text: 'Within one session it keeps context, so follow-up questions make sense.' },
          { icon: 'LayoutDashboard', title: 'Admin dashboard', text: 'Staff manage documents, read conversations, see usage charts and manage accounts from one place.' },
          { icon: 'ShieldCheck', title: 'Roles and an audit trail', text: 'Administrator, Moderator and User roles, with sign-ins and uploads recorded in an audit log.' },
          { icon: 'Mic', title: 'Voice transcription groundwork', text: 'Speech-to-text for Indian languages is built at the back end. A microphone button for students is planned, not live.' },
        ],
      },
    },
    {
      id: 'answering',
      nav: 'Answering a question',
      eyebrow: 'Answering a question',
      title: 'One question, checked against the documents.',
      paragraphs: [
        'When a student asks something, the system first works out which language and script they wrote in. It then looks up the most relevant parts of the knowledge base and writes a reply from those parts alone, in that same script. The answer is logged for staff to review and sent back to the chat.',
        'The most important outcome is the quiet one. If nothing in the knowledge base fits, the student gets a polite message that the information is not available, rather than a confident guess.',
      ],
      diagram: {
        type: 'flow',
        caption: 'How a student question becomes either a grounded answer or an honest "not available" reply.',
        rows: [
          { title: 'A student asks a question', sub: 'On the website or on Telegram, in any supported language' },
          { title: 'Language and script recognised', sub: 'So the reply can match what the student wrote' },
          { title: 'Search the knowledge base', sub: 'Find the parts of official documents closest in meaning' },
          {
            label: 'Depends on what is found',
            fan: [
              { title: 'Relevant material found', sub: 'An answer is written from it, in the student’s script' },
              { title: 'Nothing relevant', sub: 'A polite "information not available" message' },
            ],
          },
          { title: 'Conversation logged', sub: 'Staff can review it later in the dashboard' },
          { title: 'Answer shown to the student', sub: 'Grounded in official documents, in their own language', tone: 'accent' },
        ],
      },
    },
    {
      id: 'admin',
      nav: 'For staff',
      eyebrow: 'For staff',
      title: 'Built so non-technical staff can run it.',
      paragraphs: [
        'A chatbot is only useful if the people who own the information can keep it current. The report treats this as a design goal: uploading a document means choosing a file and clicking upload, and the dashboard is meant to be learnable in a short orientation.',
        'The dashboard is a web portal behind a sign-in. New accounts must set their own password on first login, and forgotten passwords are reset by email.',
      ],
      diagram: {
        type: 'grid',
        caption: 'The areas of the admin dashboard.',
        columns: 3,
        items: [
          { icon: 'LayoutDashboard', accent: true, title: 'Overview', text: 'Live counts of conversations, sessions and system health, with shortcuts to common tasks.' },
          { icon: 'MessageSquare', title: 'Conversations', text: 'Every student chat can be searched and read, tagged by language and status.' },
          { icon: 'ChartLine', title: 'Analytics', text: 'Usage over time, language mix, popular questions and response times.' },
          { icon: 'Database', title: 'Knowledge base', text: 'See every indexed document and remove one, which also removes what it taught the assistant.' },
          { icon: 'Upload', title: 'Document upload', text: 'Drag and drop PDF, Word, text or image files, up to 50 MB each, with a live queue.' },
          { icon: 'Users', title: 'User management', text: 'Create, edit, deactivate and re-role accounts, and send password resets.' },
        ],
      },
      points: [
        'Administrators have full access. Moderators can upload documents, review conversations and see analytics but cannot manage users. Students only use the chat.',
        'A deactivated account can no longer sign in, and a session can be ended remotely.',
        'Important actions such as sign-ins and document uploads are logged to an audit trail.',
        'A backup is taken automatically before the system starts and before every upload, so a bad change can be undone.',
      ],
    },
    {
      id: 'architecture',
      nav: 'Architecture',
      eyebrow: 'Architecture',
      title: 'Five layers, so new channels can be added without a rewrite.',
      paragraphs: [
        'The report organises the system into five layers. Students and staff reach it through clients: the Next.js web app and the Telegram bot, with a mobile app planned. Every client talks to a gateway that checks sign-in and limits abuse. Behind it sit the core services, then the data, then a few outside services.',
        'Because clients only ever talk to the gateway, a new channel can be added without touching the logic behind it. The backend is also split into separate modules for sign-in, chat, dashboard and uploads, so each can be tested on its own.',
      ],
      diagram: {
        type: 'layers',
        caption: 'The layers of Campus Connect AI, from the people who use it down to the outside services it relies on.',
        layers: [
          {
            label: 'Clients',
            parts: [
              { icon: 'Globe', title: 'Web app', text: 'Student chat and the admin dashboard' },
              { icon: 'Send', title: 'Telegram bot', text: 'Questions from any smartphone' },
              { icon: 'Smartphone', title: 'Mobile app', text: 'Planned for later' },
            ],
          },
          {
            label: 'Gateway and core services',
            parts: [
              { icon: 'ShieldCheck', title: 'Gateway', text: 'Sign-in checks and rate limiting for every request' },
              { icon: 'Bot', accent: true, title: 'Answer engine', text: 'Finds relevant material and writes grounded replies' },
              { icon: 'Languages', title: 'Language handling', text: 'Recognises the script and keeps replies in it' },
            ],
          },
          {
            label: 'Documents and data',
            parts: [
              { icon: 'FileText', title: 'Document ingestion', text: 'Reads, splits and stores uploaded files' },
              { icon: 'Database', title: 'Knowledge store', text: 'Searchable by meaning, kept on the university’s side' },
              { icon: 'Table', title: 'Accounts and logs', text: 'Users, sessions and the audit trail' },
            ],
          },
          {
            label: 'Outside services',
            parts: [
              { icon: 'Sparkles', title: 'Gemini', text: 'Language model for splitting documents and writing replies' },
              { icon: 'Mic', title: 'Sarvam AI', text: 'Speech-to-text for Indian languages' },
              { icon: 'Mail', title: 'Email', text: 'Password reset messages' },
            ],
          },
        ],
      },
      stack: [
        { group: 'Web app', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Recharts'] },
        { group: 'Backend', items: ['Python', 'Flask', 'WebSockets', 'JWT sign-in'] },
        { group: 'AI and documents', items: ['Google Gemini', 'ChromaDB', 'IBM Docling', 'LangChain', 'Sarvam AI'] },
        { group: 'Data and access', items: ['Supabase PostgreSQL', 'Role-based access control', 'Audit logs'] },
        { group: 'Channels', items: ['Web', 'Telegram bot'] },
      ],
    },
    {
      id: 'results',
      nav: 'Testing',
      eyebrow: 'Testing',
      title: 'What the project report measured.',
      stats: [
        { value: '16 / 16', label: 'Functional test cases passed, from sign-in to document upload, language replies and remote logout' },
        { value: '100%', label: 'Documents ingested successfully, including a simulated failure of the main reader' },
        { value: '100 / 100', label: 'Test queries answered from the knowledge base, with no invented information' },
        { value: '97 to 100%', label: 'Native-script accuracy across English, Hindi and Punjabi queries' },
        { value: '4.1 s', label: 'Average end-to-end response time, against a goal of under 5 seconds' },
      ],
      note: 'All figures are from the final project report: functional tests run during the final validation phase and a set of 100 test queries in three languages. The report does not describe how the queries were chosen or who judged the answers, and it states that this was functional testing, not load testing.',
    },
    {
      id: 'status',
      nav: 'Status',
      eyebrow: 'Status',
      title: 'Where it stands, honestly.',
      paragraphs: [
        'Campus Connect AI is a working system, built as a university project and described in the final report as ready for a pilot at Gurugram University.',
        'The code is not public. The GitHub repository holds the overview, diagrams and architecture only, so this page and the demo clip are the way to see it.',
      ],
      points: [
        'Speed varies. The average was about 4 seconds, but the dashboard sample in the report shows the slowest few percent of replies taking over 20 seconds.',
        'Voice input is built at the back end but not yet offered to students. A native mobile app is also still to come.',
        'Answers are only as good as the uploaded documents. Questions outside them get an honest "not available" reply.',
        'It was tested for function, not for many students at once, and has not been tested at scale.',
        'Planned next steps include voice chat, a mobile app, spotting questions the documents cannot answer, richer analytics, student feedback buttons, personal queries through the university’s student system, and support for several universities.',
      ],
    },
  ],
};

export default campusConnect;
