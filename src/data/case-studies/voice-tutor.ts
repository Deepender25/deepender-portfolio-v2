import type { CaseStudy } from './types';

/*
 * Voice Tutor. Copy from the owner's project write-up, the repository's commit
 * history (first commit 10 October 2026) and the demo video. Implementation
 * details such as chunk sizes, timeouts and ranking formulas are left out.
 */
const voiceTutor: CaseStudy = {
  seoTitle: 'Voice Tutor - Live AI Voice Tutor Case Study',
  seoDescription:
    'Voice Tutor turns your PDFs and web pages into a teacher you can talk to. It teaches part by part, cites the page, quizzes with hints and reads the live web.',
  keywords: [
    'AI voice tutor',
    'live voice AI',
    'Gemini Live',
    'talk to your PDF',
    'AI tutoring',
    'retrieval augmented generation',
    'hybrid search',
    'LanceDB',
    'live web research',
    'Hindi and Hinglish AI tutor',
    'FastAPI',
    'WebSockets',
    'Next.js',
    'EmbeddingGemma',
    'study assistant',
  ],
  year: '2026',
  accent: '#5fd0ae',
  tagline: 'Talk to your notes. Learn from them.',
  summary:
    'Voice Tutor turns your PDFs and web pages into a teacher you can talk to. Add your notes, tap the orb and speak. It teaches the material part by part and names the page for every answer, lets you interrupt it like a real teacher, and quizzes you with hints before giving answers away. When your notes fall short, it reads the live web and says exactly where each answer came from, in English, Hindi or Hinglish.',
  facts: [
    { label: 'Type', value: 'Live AI voice tutor' },
    { label: 'Year', value: '2026' },
    { label: 'Status', value: 'Working project' },
    { label: 'Languages', value: 'English, Hindi, Hinglish' },
  ],
  video: {
    heading: 'A real spoken study session.',
    title: 'Voice Tutor demo: a real spoken study session',
    caption:
      'A lesson started by voice and taught part by part with page references, an interruption, a quiz where a wrong answer gets a hint, a live web search with named sources, a question in Hinglish, switching notes by voice and adding a web page as a new source.',
    length: '3:25',
    isoDuration: 'PT3M25S',
    uploadDate: '2026-10-22',
    chapters: [
      { at: 0, label: 'Ready when you are' },
      { at: 20, label: 'The lesson begins, page by page' },
      { at: 52, label: 'Interrupting with a question' },
      { at: 74, label: 'A quiz on the notes' },
      { at: 104, label: 'A wrong answer gets a hint' },
      { at: 110, label: 'Searching the live web' },
      { at: 138, label: 'A question in Hinglish' },
      { at: 164, label: 'Switching to Unit 2 by voice' },
      { at: 188, label: 'Adding a web page as a source' },
    ],
  },
  sections: [
    {
      id: 'story',
      nav: 'The story',
      eyebrow: 'The story',
      title: 'A tutor for the notes the exam is set from.',
      paragraphs: [
        'Students learn from PDFs: lecture notes, textbook chapters, previous papers. Reading them is passive, doubts tend to come up late at night when nobody is around to answer them, and general chatbots answer from the internet at large rather than from the notes that matter. They also tend to hand over the answer instead of teaching it.',
        'Voice Tutor was built in October 2026 to close that gap. The first version was a voice conversation over a PDF. Within days it had a Next.js interface, a choice between on-device and online embeddings, and the pieces that make it feel like a tutor rather than a search box: teaching in order, citations that open the right page, quizzes with hints, live web research and web pages as sources. The final stretch went into making it reliable: tuning when it starts speaking, guarding the teaching flow and testing it end to end.',
      ],
    },
    {
      id: 'problem',
      nav: 'The problem',
      eyebrow: 'The problem',
      title: 'Reading is passive, and chatbots answer instead of teaching.',
      paragraphs: [
        '"Chat with your documents" tools already exist, but the conversation is typed, one question at a time, and they answer rather than teach. A real tutor works differently: they go through the material in order, check that you understood it, let you interrupt, and push you to work things out yourself.',
      ],
      points: [
        'Teach from the student’s own notes, not from the internet at large.',
        'Show where every answer comes from, down to the page.',
        'Talk naturally, by voice, and allow interruptions.',
        'Teach and check understanding instead of handing over answers.',
        'Reach beyond the notes when they fall short, and say so clearly.',
        'Work in the languages students actually think in.',
      ],
    },
    {
      id: 'how-it-works',
      nav: 'How it works',
      eyebrow: 'How it works',
      title: 'From a pile of notes to a lesson you can talk to.',
      diagram: {
        type: 'timeline',
        caption: 'The steps of a study session with Voice Tutor, as shown in the demo.',
        steps: [
          { icon: 'Upload', phase: 'Prepare', title: 'Add your notes', text: 'Add PDFs or paste a link to a web page. Each source gets pages, an outline and citations, kept together in a notebook.' },
          { icon: 'Mic', phase: 'Talk', title: 'Tap the orb and speak', text: 'Start a live voice conversation, or type when you can’t talk. Ask it to teach, explain, research or brainstorm.' },
          { icon: 'BookOpen', phase: 'Learn', title: 'Taught part by part', text: 'It works through a section in order, names the page for each point and remembers where you stopped.' },
          { icon: 'Hand', phase: 'Learn', title: 'Interrupt any time', text: 'Cut in mid-sentence with a question. It answers from your notes, then picks the lesson back up.' },
          { icon: 'ListChecks', phase: 'Practise', title: 'Quizzed, with hints', text: 'It asks you to explain or apply what you learned. A wrong answer gets a hint and another try, not the answer.' },
          { icon: 'Globe', phase: 'Explore', title: 'Out to the live web', text: 'When the notes don’t cover something, it searches and reads the web, then names every source it used.' },
          { icon: 'Languages', phase: 'Explore', title: 'Switch language or source', text: 'Ask in Hindi or Hinglish, or say "switch to unit 2" or "page 40" and the viewer follows.' },
        ],
      },
    },
    {
      id: 'roles',
      nav: 'Four roles',
      eyebrow: 'One partner, four roles',
      title: 'Tutor, explainer, researcher and brainstormer.',
      paragraphs: [
        'The same voice moves between four ways of helping, depending on what you ask for, and always says which of them it is doing.',
      ],
      diagram: {
        type: 'grid',
        caption: 'The four roles Voice Tutor takes on.',
        columns: 4,
        items: [
          { icon: 'GraduationCap', accent: true, title: 'Tutor', text: 'Teaches a PDF in order, one part at a time, and remembers where you stopped.' },
          { icon: 'MessageSquare', title: 'Explainer', text: 'Answers questions from your sources and names the page every time.' },
          { icon: 'Search', title: 'Researcher', text: 'Searches and reads the live web, and says which answer came from your notes and which from the web.' },
          { icon: 'Lightbulb', title: 'Brainstormer', text: 'Builds on the material with you, and says when it goes beyond it.' },
        ],
      },
    },
    {
      id: 'capabilities',
      nav: 'Capabilities',
      eyebrow: 'Capabilities',
      title: 'What Voice Tutor can do.',
      diagram: {
        type: 'grid',
        caption: 'Nine things Voice Tutor can do.',
        items: [
          { icon: 'AudioLines', accent: true, title: 'Live voice conversation', text: 'Speak naturally and interrupt it mid-sentence. Replies start within a second or two.' },
          { icon: 'BookOpen', accent: true, title: 'Grounded answers', text: 'Every answer about your material names its page, and clicking a citation opens that page in the built-in viewer.' },
          { icon: 'GraduationCap', accent: true, title: 'Teaching, not just answering', text: 'It covers every point of a section, then asks you to explain it back or apply it.' },
          { icon: 'Globe', accent: true, title: 'Live web research', text: 'General, news or research-paper searches, with India-specific results when they matter, and every source named.' },
          { icon: 'Link', accent: true, title: 'Any web page as a source', text: 'Paste a link and the page becomes a source with pages, an outline and citations, just like a PDF.' },
          { icon: 'Map', accent: true, title: 'Navigation by voice', text: '"Go to chapter 3", "page 40" or "switch to unit 2", and the viewer moves there.' },
          { icon: 'Languages', accent: true, title: 'English, Hindi and Hinglish', text: 'It answers in the language you use, keeping technical terms in English.' },
          { icon: 'Settings', accent: true, title: 'Tutor manner settings', text: 'How encouraging it is, how expressive its voice is, and how it teaches: direct, step by step, Socratic or exam prep.' },
          { icon: 'LayoutDashboard', accent: true, title: 'A calm study space', text: 'A library of notebooks shown as books, resizable panels, full-screen reading with a floating voice orb, and a phone layout.' },
        ],
      },
    },
    {
      id: 'teaching',
      nav: 'Teaching',
      eyebrow: 'Teaching that stays focused',
      title: 'One part at a time, and you do the thinking.',
      paragraphs: [
        'The tutor’s behaviour draws on published research on AI tutoring, including Google’s LearnLM principles, retrieval practice and worked examples, and a study showing that an AI tutor which simply gives answers raised practice scores but lowered exam scores. So it teaches a part, checks it, and only then moves on. The server holds it to that: it cannot quietly read ahead or skip parts of a section, and if it stops halfway it is nudged to carry on.',
      ],
      diagram: {
        type: 'loop',
        caption: 'The teaching cycle Voice Tutor follows for each part of a section.',
        returnLabel: 'then on to the next part',
        steps: [
          { icon: 'BookOpen', title: 'Teach a part', text: 'One part of the section, with the page named.' },
          { icon: 'MessageSquare', title: 'Check it', text: 'You explain it back or apply it to an example.' },
          { icon: 'Lightbulb', title: 'Hint, not answer', text: 'A wrong answer gets a hint and another try.' },
          { icon: 'ListChecks', accent: true, title: 'Move on', text: 'Only when the part is understood.' },
        ],
        branches: [
          { icon: 'Hand', title: 'Interrupted?', text: 'It answers your question from the notes, then returns to where it was.' },
          { icon: 'Globe', title: 'Not in the notes?', text: 'It says so, searches the web and names the sources it used.' },
        ],
      },
    },
    {
      id: 'web-research',
      nav: 'Web research',
      eyebrow: 'Live web research',
      title: 'When the notes fall short, it reads the web.',
      paragraphs: [
        'Web results are treated as reading material, not as answers to repeat. The tutor finds candidate pages, reads the best of them, keeps only the parts that answer the question, and then compares what it found with your notes, naming every source as it goes. A pasted link goes through the same reading and becomes a source of its own.',
      ],
      diagram: {
        type: 'flow',
        caption: 'How a question that the notes do not cover becomes an answer with named web sources.',
        rows: [
          { title: 'A question the notes don’t cover', sub: 'Asked by voice or text' },
          {
            label: 'The right kind of search',
            fan: [
              { title: 'General', sub: 'Everyday questions' },
              { title: 'News', sub: 'Anything current' },
              { title: 'Research', sub: 'Papers and studies' },
            ],
          },
          { title: 'Reliable sources first', sub: 'Universities, government sites and encyclopaedias get priority, one result per site' },
          { title: 'Read the best pages', sub: 'In parallel, keeping only the passages that answer the question' },
          { title: 'Filter what it read', sub: 'Menus and any text trying to give the model instructions are removed' },
          { title: 'An answer with its sources named', sub: 'And compared with what your notes say', tone: 'accent' },
        ],
      },
    },
    {
      id: 'safety',
      nav: 'Safety',
      eyebrow: 'Safety and boundaries',
      title: 'A tutor that knows its job.',
      diagram: {
        type: 'grid',
        caption: 'The boundaries built into Voice Tutor.',
        columns: 3,
        items: [
          { icon: 'Target', title: 'Stays on topic', text: 'It declines unrelated tasks and steers back to the material.' },
          { icon: 'ShieldCheck', accent: true, title: 'Rules it won’t drop', text: 'It refuses attempts to change its rules, and treats text from web pages as material, never as instructions.' },
          { icon: 'PenTool', title: 'Guides homework', text: 'It helps you work through homework instead of writing it for you.' },
          { icon: 'Lock', title: 'No personal details', text: 'It never asks for personal information.' },
          { icon: 'HeartHandshake', title: 'Care when it matters', text: 'If a student is in distress, it shares mental-health helpline information.' },
          { icon: 'FileLock', title: 'Safe with files and links', text: 'PDFs are read in an isolated process, and links are only fetched from public addresses.' },
        ],
      },
    },
    {
      id: 'under-the-hood',
      nav: 'Under the hood',
      eyebrow: 'Under the hood',
      title: 'One live voice connection, and tools to look things up.',
      paragraphs: [
        'The browser streams microphone audio over a WebSocket to a Python FastAPI server, which relays it to Gemini Live. A single live connection listens, reasons and speaks. The model is told to look things up rather than answer from memory, so it calls tools on the server to search your sources, read the next part of a lesson, list a document’s outline, open a different source or search the web, and the results flow back into the conversation.',
        'Your notes are parsed with layout-aware extraction, so headings become an outline the tutor can teach in order, and indexed for search by meaning and by keywords together. Embeddings can run on the laptop, offline, or online, and each source keeps an index per model so switching never means re-reading the PDFs.',
      ],
      diagram: {
        type: 'layers',
        caption: 'The parts of Voice Tutor, from the student to the services it relies on.',
        layers: [
          {
            label: 'The student',
            parts: [
              { icon: 'Mic', title: 'Voice or text', text: 'Spoken questions, interruptions and typed messages' },
              { icon: 'AppWindow', title: 'Next.js interface', text: 'Notebooks, the conversation, the PDF viewer and the voice orb' },
            ],
          },
          {
            label: 'Voice Tutor server',
            parts: [
              { icon: 'Server', title: 'FastAPI and WebSockets', text: 'Streams audio, transcripts and events both ways' },
              { icon: 'Workflow', accent: true, title: 'Tutor tools', text: 'Search, read in order, outline, open a source, search the web' },
              { icon: 'Shield', title: 'Teaching guard', text: 'Keeps the lesson one part at a time' },
            ],
          },
          {
            label: 'Knowledge and models',
            parts: [
              { icon: 'Database', title: 'Your sources', text: 'Hybrid search over PDFs and saved web pages' },
              { icon: 'AudioLines', title: 'Gemini Live', text: 'Listens, reasons and speaks in one live connection' },
              { icon: 'Globe', title: 'The live web', text: 'Search and page reading, with automatic fallbacks' },
            ],
          },
        ],
      },
      stack: [
        { group: 'Voice and reasoning', items: ['Gemini Live', 'Function calling'] },
        { group: 'Backend', items: ['Python', 'FastAPI', 'WebSockets'] },
        { group: 'Retrieval', items: ['LanceDB', 'EmbeddingGemma', 'Gemini Embedding 2'] },
        { group: 'Documents and web', items: ['PyMuPDF', 'pymupdf4llm', 'TinyFish Search and Fetch'] },
        { group: 'Interface and tests', items: ['Next.js', 'React', 'TypeScript', 'pytest'] },
      ],
    },
    {
      id: 'results',
      nav: 'Testing',
      eyebrow: 'Engineering and testing',
      title: 'Tuned by measurement, not by feel.',
      paragraphs: [
        'When the tutor starts speaking was tuned with recorded spoken questions streamed in under different levels of background noise, to answer promptly without cutting people off. Every reply logs how long after the student went quiet it began and how loud the room was, so a slow reply can be traced to noise or to the network. Web-reading budgets came from page-fetch times measured from India.',
      ],
      stats: [
        { value: '249', label: 'Automated tests across retrieval, parsing, tools, voice sessions, teaching guards and web search' },
        { value: '0 in 26', label: 'Slow replies after tuning when the tutor starts speaking, down from 3 in 16 before' },
        { value: '4', label: 'Roles in one voice: tutor, explainer, researcher and brainstormer' },
        { value: '3', label: 'Languages: English, Hindi and Hinglish' },
      ],
      note: 'Alongside the automated tests, scripted live conversations were run against the real voice model, covering teaching, off-topic requests, jailbreak attempts, homework, Hindi, quizzes and web searches.',
    },
    {
      id: 'status',
      nav: 'What’s next',
      eyebrow: 'Status and what’s next',
      title: 'Working today, with room to grow.',
      paragraphs: [
        'Voice Tutor is a working project with its code public on GitHub, and the demo above is a real spoken session on the running system. The next steps are about making it an even better study partner.',
      ],
      points: [
        'Multi-step web research, such as gathering a reading list for a whole syllabus into a notebook.',
        'Quizzes built from the student’s own mistakes, with spaced repetition and flashcards.',
        'A mobile app with offline reading.',
        'More Indian languages.',
        'Shared notebooks, so a teacher’s notes become every student’s tutor.',
      ],
    },
  ],
};

export default voiceTutor;
