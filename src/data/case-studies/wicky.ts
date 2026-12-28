import type { CaseStudy } from './types';

/*
 * Wicky. Copy rules from the project's verified context: it is a prototype
 * with no real users, the code is private, and every number comes from
 * developer tests with fictional test members.
 */
const wicky: CaseStudy = {
  seoTitle: 'Wicky - AI Superconnector Case Study',
  seoDescription:
    'Wicky is an AI superconnector prototype that finds the right person for you, introduces you only when both say yes, joins the call by voice and follows up.',
  keywords: [
    'AI superconnector',
    'AI agent',
    'voice AI agent',
    'Google Meet voice bot',
    'people matching',
    'hybrid vector search',
    'double opt-in introductions',
    'LLM tool use',
    'privacy by design',
    'Python',
    'FastAPI',
    'Next.js',
    'PostgreSQL',
    'pgvector',
    'Claude',
    'Gemini',
    'ElevenLabs',
  ],
  year: '2026',
  accent: '#ff8466',
  coverBackground: '#f4efe6',
  tagline: 'An AI that makes the introduction, and then shows up to the call.',
  summary:
    'Wicky is a working prototype of an AI superconnector. You tell it whom you want to meet: customers, investors, a hire or an adviser. It learns about you from your public profile, talks your need through with you and searches its network for the right person. It introduces the two of you only after you both agree privately. Then it books the call, joins it as a voice participant and follows up afterwards on what each of you promised.',
  facts: [
    { label: 'Type', value: 'AI agent system' },
    { label: 'Year', value: '2026' },
    { label: 'Status', value: 'Working prototype' },
    { label: 'Source', value: 'Private' },
  ],
  sourceNote: 'Source code is private',
  video: {
    heading: 'One introduction, start to finish.',
    title: 'Wicky demo: one introduction, start to finish',
    caption:
      'Kavya asks for help with her first US shipments. Wicky finds Arjun, introduces them with both their consent, joins their Google Meet call and follows up on what they promised. Both people are fictional test members; everything Wicky says and sends is produced live by the system. Cards on screen point out each step.',
    length: '8:23',
    isoDuration: 'PT8M23S',
    uploadDate: '2026-12-28',
    chapters: [
      { at: 0, label: 'Kavya signs in' },
      { at: 25, label: 'She tells Wicky what she needs' },
      { at: 70, label: 'Wicky suggests one person' },
      { at: 90, label: 'Both agree to the introduction' },
      { at: 120, label: 'The introduction email arrives' },
      { at: 150, label: 'A time is agreed and booked' },
      { at: 185, label: 'A short note before the call' },
      { at: 200, label: 'Wicky greets Kavya in the call' },
      { at: 235, label: 'Arjun joins, Wicky introduces them' },
      { at: 260, label: 'They talk, Wicky answers when asked' },
      { at: 395, label: 'Next steps agreed, call closed' },
      { at: 410, label: 'Summaries and the notes email' },
      { at: 430, label: 'Days later: the follow-up' },
    ],
  },
  sections: [
    {
      id: 'problem',
      nav: 'The problem',
      eyebrow: 'The problem',
      title: 'Good introductions are slow, and they depend on a few people.',
      paragraphs: [
        'Many opportunities, like a first customer, an investor, a hire or an adviser, arrive through an introduction to the right person. Arranging one takes time, and it usually depends on a handful of well-connected people, often called superconnectors, who know what everyone needs.',
        'Research on social networks points the same way: new opportunities tend to come through acquaintances rather than close friends. Wicky asks what it would take for software to do a superconnector’s job well. That turned out to mean six things at once.',
      ],
      points: [
        'Understand what a person really needs, without long forms.',
        'Find the right person, not just someone with matching keywords.',
        'Never introduce anyone who has not agreed first.',
        'Make the meeting actually happen, across email and time zones.',
        'Be useful in the call itself, without taking it over.',
        'Make sure what was promised in the call is followed through.',
      ],
    },
    {
      id: 'how-it-works',
      nav: 'How it works',
      eyebrow: 'How it works',
      title: 'One introduction, seven stages.',
      paragraphs: [
        'Everything below happens in the demo video, on the running system. A member only ever does three things: say what they need, say yes to a suggestion, and turn up to the call.',
      ],
      diagram: {
        type: 'timeline',
        caption: 'The seven stages of one introduction, from asking to follow-up.',
        steps: [
          { icon: 'MessageSquare', phase: 'Ask', title: 'Tell Wicky the need', text: 'Sign in with a one-time email code and choose whom you want to meet. Wicky finds your public profile and asks if it is you.' },
          { icon: 'Globe', phase: 'Ask', title: 'Research and a short chat', text: 'Wicky reads your public work in the background, then asks a few short questions until your need is clear. Only then is it confirmed.' },
          { icon: 'Search', phase: 'Match', title: 'Search and judge', text: 'It looks for people who fit the need, and for people who are looking for someone like you, then keeps only the strongest few.' },
          { icon: 'ShieldCheck', phase: 'Match', title: 'Double opt-in', text: 'You see one suggestion at a time, with the reason it fits. The other person is asked privately. Nothing is shared until both say yes.' },
          { icon: 'CalendarCheck', phase: 'Meet', title: 'Introduced and booked', text: 'One email to both of you with times that suit both time zones. Agree on one and a Google Meet call is booked, with a reminder on the day.' },
          { icon: 'Mic', phase: 'Meet', title: 'Wicky joins the call', text: 'It greets whoever arrives first, explains why it introduced you and how notes work, then mostly listens and answers when asked.' },
          { icon: 'ListChecks', phase: 'Follow up', title: 'Notes and follow-up', text: 'Notes go out after the call, each promise gets an owner and a date, and Wicky checks in privately later. The introduction then closes.' },
        ],
      },
    },
    {
      id: 'capabilities',
      nav: 'Capabilities',
      eyebrow: 'Capabilities',
      title: 'What Wicky can do.',
      diagram: {
        type: 'grid',
        caption: 'Nine things Wicky can do.',
        items: [
          { icon: 'MessageSquare', accent: true, title: 'Understands a need through conversation', text: 'A short chat instead of a form. Wicky keeps asking until it knows whom you want to meet and what you hope to get from it.' },
          { icon: 'Globe', accent: true, title: 'Researches before it asks', text: 'It reads your public profile, recent posts and relevant pages, so its questions start from what it already knows.' },
          { icon: 'Users', accent: true, title: 'Matches people by meaning', text: 'It understands what a need is about, not only the words used, and checks that the fit works for both sides.' },
          { icon: 'ShieldCheck', accent: true, title: 'Double opt-in, always', text: 'No one is introduced without agreeing first, and a pair where either side says no is never suggested again.' },
          { icon: 'CalendarCheck', accent: true, title: 'Books the meeting', text: 'It offers times that suit both time zones, books a Google Meet call and sends a reminder on the morning of the call.' },
          { icon: 'Mic', accent: true, title: 'Joins the call by voice', text: 'A live voice participant in real Google Meet calls that knows who is speaking and answers when asked.' },
          { icon: 'ListChecks', accent: true, title: 'Keeps track of promises', text: 'After the call, every commitment is written down with an owner and a date, and shared with both people.' },
          { icon: 'HeartHandshake', accent: true, title: 'Follows up without blame', text: 'Friendly, private check-ins on each commitment, at a sensible hour in each person’s own time zone.' },
          { icon: 'Phone', accent: true, title: 'One-to-one check-in calls', text: 'A member can also book a call with Wicky alone. In those, Wicky leads the conversation and answers every turn.' },
        ],
      },
    },
    {
      id: 'matching',
      nav: 'Finding the right person',
      eyebrow: 'Finding the right person',
      title: 'From a need to one good suggestion.',
      paragraphs: [
        'Wicky turns a confirmed need into a short description of the ideal person. It then looks at the network in several ways at once: people who fit the need in meaning, people who match its key terms, and people whose own needs point back at you. Pairs that should never meet are removed, and an AI judge ranks what is left.',
        'Members never see a long list. They get the strongest few, one at a time, each with the reason it fits.',
      ],
      diagram: {
        type: 'flow',
        caption: 'How a confirmed need becomes one suggestion, and an introduction only after both people agree.',
        rows: [
          { title: 'Your confirmed need', sub: 'Whom you want to meet, and what you hope to get from it' },
          { title: 'A picture of the ideal person', sub: 'Written by Wicky from your conversation' },
          {
            label: 'Combined',
            fan: [
              { title: 'By meaning', sub: 'People whose work fits the need' },
              { title: 'By keywords', sub: 'People who match its key terms' },
              { title: 'Looking for you', sub: 'People whose needs point back at you' },
            ],
          },
          { title: 'Fit rules', sub: 'Pairs that should never meet are removed' },
          { title: 'AI judge', sub: 'Ranks the shortlist and keeps only the strongest fits' },
          { title: 'One suggestion at a time', sub: 'Shown to you with the reason it fits' },
          {
            label: 'Both agreed',
            fan: [
              { title: 'You say yes', sub: 'In your chat' },
              { title: 'They say yes', sub: 'Asked privately' },
            ],
          },
          { title: 'Introduced', sub: 'Contact details are shared only now. A no from either side means the pair is never suggested again.', tone: 'accent' },
        ],
      },
    },
    {
      id: 'in-the-call',
      nav: 'In the call',
      eyebrow: 'In the call',
      title: 'A voice agent that knows when to speak.',
      paragraphs: [
        'Wicky joins real Google Meet calls as a voice participant. In an introduction it explains why it brought the two people together, then mostly listens. It speaks when someone addresses it by name or answers a question it asked, and hands the conversation straight back.',
      ],
      diagram: {
        type: 'loop',
        caption: 'What Wicky does on every turn of a call.',
        returnLabel: 'and back to listening',
        steps: [
          { icon: 'Ear', title: 'Listen', text: 'Each person is heard and transcribed separately, live.' },
          { icon: 'Target', title: 'Decide', text: 'Was Wicky named, or was its question just answered?' },
          { icon: 'Sparkles', title: 'Prepare', text: 'A reply takes shape as the speaker finishes.' },
          { icon: 'AudioLines', accent: true, title: 'Speak', text: 'Its voice streams out sentence by sentence.' },
        ],
        branches: [
          { icon: 'VolumeX', title: 'Not addressed?', text: 'Wicky stays quiet and lets the two people talk.' },
          { icon: 'Hand', title: 'Interrupted?', text: 'It stops mid-sentence and goes back to listening.' },
        ],
      },
      points: [
        'Hears each person separately, so two people talking at once are both understood and named correctly.',
        'Starts preparing a reply while you are still talking, but says nothing until you have finished.',
        'Speaks in a natural voice, sentence by sentence, so replies start quickly.',
        'Stops mid-sentence if someone talks over it, and keeps only what was actually heard.',
        'Stays neutral in introductions: it answers what it is asked, then steps back.',
        'Shows a picture on its camera tile for listening, thinking and speaking.',
      ],
    },
    {
      id: 'privacy',
      nav: 'Privacy',
      eyebrow: 'Privacy by design',
      title: 'Built so people stay in control.',
      paragraphs: [
        'An assistant that sits in private conversations has to earn its place. Consent and control are part of the flow itself, not a setting buried somewhere.',
      ],
      diagram: {
        type: 'grid',
        caption: 'The privacy controls built into Wicky.',
        columns: 4,
        items: [
          { icon: 'ShieldCheck', accent: true, title: 'Double opt-in', text: 'No introduction happens unless both people agree, and contact details are shared only after that.' },
          { icon: 'Bell', title: 'Notice up front', text: 'The invitation says a note-taking assistant will attend, and Wicky explains the notes when the call starts.' },
          { icon: 'EyeOff', title: 'Off the record', text: 'Say it and Wicky stops capturing. The notes show only a marked gap.' },
          { icon: 'CirclePause', title: 'Stop taking notes', text: 'One sentence, and nothing more is saved for the rest of the call.' },
          { icon: 'MicOff', title: 'No audio kept', text: 'Wicky transcribes but never records audio, and can delete what was captured on request.' },
          { icon: 'UserX', title: 'Stranger check', text: 'If someone uninvited joins, capture pauses until the others say they are welcome.' },
          { icon: 'LogOut', title: 'Offer to leave', text: 'If the conversation turns private, Wicky offers to leave the call.' },
          { icon: 'FileLock', title: 'Transcripts on request', text: 'Shared only through a private link, deleted after 30 days, or at once by either person.' },
        ],
      },
    },
    {
      id: 'follow-up',
      nav: 'Follow-up',
      eyebrow: 'After the call',
      title: 'Follow-through, without blame.',
      paragraphs: [
        'When the call ends, both people get a short summary in their chat, and a notes email arrives on the introduction thread. Every commitment, something a person promised to do, is written down with an owner and a date.',
        'Later, Wicky checks on each commitment privately with the person who made it, with quick replies like "Sent", "Need more time" or "Not happening". Messages arrive at a sensible hour in each person’s own time zone, are limited each week, and are checked for blaming language before they go out. Unresolved items settle quietly, and nobody is shamed.',
      ],
    },
    {
      id: 'under-the-hood',
      nav: 'Under the hood',
      eyebrow: 'Under the hood',
      title: 'Four parts working together.',
      paragraphs: [
        'A web app where members sign in, chat and answer suggestions. A backend of AI agents and scheduled jobs that research, match, write messages and follow up. A database that holds members, needs and introductions and can search them by meaning as well as by keywords. And a meeting bot that joins Google Meet calls, listens and speaks.',
        'The chat agent decides for itself when to save a need, update a profile or act on an introduction, while the important rules, like double opt-in, are enforced in code rather than left to the model.',
      ],
      diagram: {
        type: 'layers',
        caption: 'The parts of the system and how they relate, from the people who use it down to its foundations.',
        layers: [
          {
            label: 'Where people meet Wicky',
            parts: [
              { icon: 'Users', title: 'Members', text: 'Sign in, chat and answer suggestions' },
              { icon: 'Mail', title: 'Email', text: 'Introductions, notes and follow-ups' },
              { icon: 'Video', title: 'Google Meet', text: 'Introduction and check-in calls' },
            ],
          },
          {
            label: 'Wicky',
            parts: [
              { icon: 'AppWindow', title: 'Web app', text: 'The chat, suggestions and a test console' },
              { icon: 'Bot', accent: true, title: 'Agents and jobs', text: 'Research, matching, messages, reminders and follow-up' },
              { icon: 'Mic', title: 'Meeting bot', text: 'Joins calls, listens, speaks and takes notes' },
            ],
          },
          {
            label: 'Foundations',
            parts: [
              { icon: 'Database', title: 'Database', text: 'Members, needs and introductions, searchable by meaning and keywords' },
              { icon: 'Sparkles', title: 'AI models', text: 'Language, live transcription and a natural voice' },
              { icon: 'CalendarCheck', title: 'Calendar and mail', text: 'Free times, call bookings, sending and receiving email' },
            ],
          },
        ],
      },
      stack: [
        { group: 'Backend', items: ['Python', 'FastAPI', 'SQLAlchemy', 'Alembic'] },
        { group: 'Data', items: ['PostgreSQL', 'pgvector', 'Full-text search'] },
        { group: 'Web app', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'] },
        { group: 'AI and voice', items: ['Claude', 'Gemini live transcription', 'ElevenLabs', 'EmbeddingGemma'] },
        { group: 'Automation', items: ['Playwright', 'Google Meet', 'Google Calendar', 'Email'] },
      ],
      note: 'About 24,800 lines of Python, a web app with 10 pages and a database of 32 tables.',
    },
    {
      id: 'results',
      nav: 'Testing',
      eyebrow: 'Testing',
      title: 'Measured, not assumed.',
      stats: [
        { value: '~1.2 s', label: 'Median time from the end of a speaker’s sentence to Wicky’s first word, in introduction calls' },
        { value: '1,033', label: 'Automated checks across 54 test functions, all passing' },
        { value: '94.6%', label: 'Chat quality across eight fictional introductions, judged by a language model' },
        { value: '88 / 88', label: 'Follow-up messages free of blaming language after one rewrite' },
      ],
      note: 'All figures come from developer tests and test calls with fictional members, re-run on the same scenarios while the system was improved. There is no held-out test set and no testing with real users yet.',
    },
    {
      id: 'status',
      nav: 'Status',
      eyebrow: 'Status',
      title: 'Where it stands.',
      paragraphs: [
        'Wicky is a prototype, built and tested locally with fictional test members. It is not deployed and has no real users yet. The code is private, so the video above is the way to see it: one complete introduction, running on the real system.',
        'Wicky is an independent prototype inspired by the idea behind Boardy, a commercial AI superconnector. It is not affiliated with Boardy.',
      ],
      points: [
        'Works with Google Meet and Google Calendar only.',
        'A booked call cannot be moved to a new time yet.',
        'WhatsApp support is built but has not been run against the live service.',
      ],
    },
  ],
};

export default wicky;
