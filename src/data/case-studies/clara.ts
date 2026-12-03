import type { CaseStudy } from './types';

/*
 * Clara. Copy from the owner's case study (Samsung Innovation Campus 2026
 * capstone) and the demo video. The code is private. Clara uses Samsung
 * India's public support data and is not an official Samsung service.
 * Internal thresholds and session mechanics are left out.
 */
const clara: CaseStudy = {
  seoTitle: 'Clara - AI Voice Support Agent Case Study',
  seoDescription:
    'Clara is an AI voice and chat support agent for Samsung customers in India. She speaks Hindi, English and Hinglish and answers only from official support data.',
  keywords: [
    'AI voice agent',
    'AI customer support',
    'voice and chat support agent',
    'Hindi Hinglish voice AI',
    'grounded RAG',
    'hybrid search',
    'pgvector',
    'Claude tool use',
    'Gemini Live',
    'ElevenLabs',
    'barge-in',
    'echo cancellation',
    'FastAPI',
    'React',
    'Samsung Innovation Campus',
  ],
  year: '2026',
  accent: '#7ddc9f',
  tagline: 'A support agent you can call or text, in the language you actually speak.',
  summary:
    'Clara is an AI support agent for Samsung customers in India. You can call her or text her, and she speaks Hindi, English and Hinglish, replying in whichever you use. Her answers come only from official data: Samsung’s own manuals and help articles, spare-part prices, service charges and service-center listings. So she can estimate a repair, find the nearest authorised center or walk you through an error code without making anything up.',
  facts: [
    { label: 'Type', value: 'Voice and chat AI agent' },
    { label: 'Year', value: '2026' },
    { label: 'Built for', value: 'Samsung Innovation Campus capstone' },
    { label: 'Languages', value: 'Hindi, English, Hinglish' },
  ],
  sourceNote: 'Source code is private',
  video: {
    heading: 'One call, from a cracked screen to a Hindi recap.',
    title: 'Clara demo: a real support call in English and Hindi',
    caption:
      'Amit calls about a cracked Galaxy S24 Ultra screen. Clara finds his model, works out an official repair estimate, sends the nearest authorised service centers to his chat, then switches to Hindi to help with a 4E error on his washing machine. After he hangs up, a short Hindi recap of the call arrives in the chat.',
    length: '3:57',
    isoDuration: 'PT3M57S',
    uploadDate: '2026-11-22',
    chapters: [
      { at: 0, label: 'Meet Clara' },
      { at: 84, label: 'Calling Clara' },
      { at: 100, label: 'A cracked Galaxy S24 Ultra screen' },
      { at: 108, label: 'An official repair estimate' },
      { at: 132, label: 'Nearest service centers by PIN code' },
      { at: 164, label: 'Switching to Hindi: the 4E error' },
      { at: 212, label: 'Ending the call' },
      { at: 228, label: 'The Hindi recap in chat' },
    ],
  },
  sections: [
    {
      id: 'story',
      nav: 'The story',
      eyebrow: 'The story',
      title: 'Can an AI agent feel like a good human agent, and never make things up?',
      paragraphs: [
        'Clara was built as a capstone project for the Samsung Innovation Campus in 2026. It started from a simple observation: the answers customers need already exist. Samsung publishes thousands of manuals, help articles in English and Hindi, official spare-part prices and service charges, and a locator for authorised service centers. But a customer with a "4E" error on a washing machine has to dig through all of it alone, usually in English, while the support line means queues and menus.',
        'The project set out to answer one question: can a voice-first AI agent feel like talking to a good human agent, natural, fast and in the customer’s own language, while staying strictly grounded in official data? Most of the work went into the two halves of that question at once: making the conversation feel human, and making every fact traceable to a source.',
      ],
    },
    {
      id: 'problem',
      nav: 'The problem',
      eyebrow: 'The problem',
      title: 'Support in India is multilingual, voice-first and easy to get wrong.',
      paragraphs: [
        'Many customers would rather call than read a help article, and many switch between Hindi and English in the same sentence. Phone menus handle that badly. Generic chatbots are fluent, but they can invent prices and steps and don’t know the customer’s exact model. And in support, wrong information is worse than none: a bot that invents a repair price or a technician visit damages trust faster than a slow human agent.',
      ],
      diagram: {
        type: 'grid',
        caption: 'Where existing support approaches fall short.',
        columns: 4,
        items: [
          { icon: 'Phone', title: 'Phone menus', text: 'Rigid trees, English or Hindi but not a mix, and no grasp of the actual problem.' },
          { icon: 'Search', title: 'Help-center search', text: 'The customer has to know the right words and their exact model.' },
          { icon: 'Bot', title: 'Generic chatbots', text: 'Fluent, but they can invent prices and steps for a model they don’t know.' },
          { icon: 'Users', accent: true, title: 'Human agents', text: 'The best experience, but costly, with long queues at peak times.' },
        ],
      },
    },
    {
      id: 'how-it-works',
      nav: 'How it works',
      eyebrow: 'How it works',
      title: 'A typical call, as shown in the demo.',
      diagram: {
        type: 'timeline',
        caption: 'The stages of one support call with Clara, from the demo video.',
        steps: [
          { icon: 'Phone', phase: 'Call', title: 'Press call and talk', text: 'No push-to-talk button and no menu. Clara greets the customer and listens, and they can interrupt her at any time.' },
          { icon: 'Smartphone', phase: 'Identify', title: 'Finds the exact model', text: '"My S24" or a model number from a sticker becomes the exact Samsung model, so every answer fits the right product.' },
          { icon: 'Table', phase: 'Estimate', title: 'An official repair estimate', text: 'The official part price plus service charge and GST, calculated in code and sent to the chat as a clear breakdown.' },
          { icon: 'Map', phase: 'Locate', title: 'Nearest service centers', text: 'From a PIN code, city or shared location, with distance, directions and call buttons in the chat.' },
          { icon: 'Languages', phase: 'Switch', title: 'Changes language mid-call', text: 'The customer switches to Hindi to ask about a washing machine error. Clara searches the manuals and answers in Hindi.' },
          { icon: 'MessageSquare', phase: 'Wrap up', title: 'A recap in the chat', text: 'After the call, the chat logs it and Clara posts a short recap: the problem, what was found and the next step.' },
        ],
      },
    },
    {
      id: 'capabilities',
      nav: 'Capabilities',
      eyebrow: 'Capabilities',
      title: 'What Clara can do.',
      diagram: {
        type: 'grid',
        caption: 'Nine things Clara can do.',
        items: [
          { icon: 'AudioLines', accent: true, title: 'Hands-free voice calls', text: 'Natural turn-taking with no button to hold, live captions on the call screen, and a reply that starts in about the time a person takes to think.' },
          { icon: 'Hand', accent: true, title: 'Interrupt any time', text: 'Talk over Clara and she stops at once, drops what she was saying and listens.' },
          { icon: 'Languages', accent: true, title: 'Hindi, English and Hinglish', text: 'In both directions. She replies in your language and keeps up when you switch mid-call.' },
          { icon: 'BookOpen', accent: true, title: 'Answers from the manuals', text: 'Searches manuals and help articles for your exact model, and finds error codes like "4E" directly.' },
          { icon: 'Table', accent: true, title: 'Official repair estimates', text: 'Part price, service charge and GST, clearly labelled as an estimate.' },
          { icon: 'Map', accent: true, title: 'Service-center finder', text: 'Authorised centers by PIN code, city or location, with distance and map links.' },
          { icon: 'MessagesSquare', accent: true, title: 'Call and chat are one conversation', text: 'Typed messages reach her during a call, and what was said on the call is known in chat.' },
          { icon: 'Send', accent: true, title: 'Sends what’s hard to hear', text: 'Addresses, phone numbers and prices go to the chat as cards instead of being read aloud.' },
          { icon: 'ClipboardList', accent: true, title: 'A summary for the counter', text: 'A support summary to show at the service center or paste into Samsung’s booking form.' },
        ],
      },
    },
    {
      id: 'grounding',
      nav: 'Grounded answers',
      eyebrow: 'Grounded answers',
      title: 'Every fact comes from a source, and the arithmetic is done in code.',
      paragraphs: [
        'Telling a model "don’t invent prices" isn’t enough. Clara answers only from tool results: a manual page, an official price list, a real service center. Repair costs are calculated by code, not by the model, and every factual answer cites its source. When the data doesn’t have something, such as stock availability or a technician’s visit time, Clara says so and points to the official channel instead.',
      ],
      diagram: {
        type: 'flow',
        caption: 'How a customer question becomes a grounded answer with its sources.',
        rows: [
          { title: 'The customer’s question', sub: 'By voice or text, in any of the three languages' },
          { title: 'The exact product', sub: 'Matched to the customer’s Samsung model first' },
          {
            label: 'Only official data',
            fan: [
              { title: 'Manuals and articles', sub: 'Searched for that model' },
              { title: 'Prices and charges', sub: 'Official lists, summed in code' },
              { title: 'Service centers', sub: 'Authorised, by location' },
            ],
          },
          { title: 'An answer with its sources', sub: 'Spoken on the call, with the details sent to the chat', tone: 'accent' },
        ],
      },
      points: [
        'Never invents prices, stock availability or technician visit times.',
        'Safety issues such as a gas smell, burning or a swollen battery go straight to safety advice and a human.',
        'The data, the search and the embedding model all run on one machine; only the language and speech models are cloud services.',
      ],
    },
    {
      id: 'conversation',
      nav: 'Feeling human',
      eyebrow: 'Feeling human',
      title: 'In voice, speed is the product.',
      paragraphs: [
        'A correct answer that arrives four seconds late feels broken, so most of the work went into how fast Clara feels. Every stage streams into the next, so she starts speaking while the rest of the reply is still being written, and the greeting is ready before the call connects. When a lookup is genuinely slow, she says a short, natural line such as "Ek second, main check karti hoon" instead of leaving silence, and these lines rotate so they never repeat.',
      ],
      diagram: {
        type: 'loop',
        caption: 'What Clara does on each turn of a call.',
        returnLabel: 'then listening again',
        steps: [
          { icon: 'Ear', title: 'Listen', text: 'Decides for herself when you have finished speaking.' },
          { icon: 'Search', title: 'Look it up', text: 'Calls the right tools for real data.' },
          { icon: 'Sparkles', title: 'Answer', text: 'Writes a reply grounded in what she found.' },
          { icon: 'AudioLines', accent: true, title: 'Speak', text: 'Streams her voice as the reply is written.' },
        ],
        branches: [
          { icon: 'Hand', title: 'Interrupted?', text: 'She stops at once, drops the rest of the reply and listens.' },
          { icon: 'VolumeX', title: 'Hearing herself?', text: 'Echo from laptop speakers is recognised and ignored, in Roman and Devanagari script.' },
        ],
      },
    },
    {
      id: 'data',
      nav: 'The data',
      eyebrow: 'The data',
      title: 'Built on Samsung India’s official support data.',
      paragraphs: [
        'Manuals, help articles in English and Hindi, part prices, service charges, contacts and service centers were collected with resumable, rate-limited scrapers, and every row keeps the address it came from. Manuals were converted to a compact text format with page markers, so answers can cite a page, then indexed for search by meaning and by keywords together.',
        'The source data wasn’t trusted blindly. The official locator returned service centers in Nepal, Sri Lanka, Bangladesh and Bhutan, and some with coordinates in the wrong city. A validator corrects a center’s position only when two independent checks agree it is wrong: it is far from every post office in its own PIN code, and far from the other centers in the same postal area.',
      ],
      stats: [
        { value: '14,452', label: 'Samsung models covered' },
        { value: '8,211', label: 'Manuals and help articles indexed' },
        { value: '362,150', label: 'Searchable passages, all embedded' },
        { value: '1,852', label: 'Authorised service centers' },
      ],
      note: 'Also 2,626 official spare-part prices, 209 service-charge entries and 9 customer-care channels.',
    },
    {
      id: 'design',
      nav: 'Design',
      eyebrow: 'Design',
      title: 'Show the product the way a customer would use it.',
      paragraphs: [
        'A dashboard would not show this experience, so the demo shows two real phones side by side: an Android-style call screen and a messaging chat, with information moving between them as Clara works. On a real phone it becomes one full-screen app, with the call opening over the chat.',
        'Most customers are on Android, so the interface follows Material 3, in light and dark. Because a voice call has nothing to look at, a dithered pixel field gives the voice a shape: it rises with whoever is speaking, warm for Clara and green for the customer, and sweeps side to side while she looks something up, so silence reads as work rather than a frozen screen.',
      ],
    },
    {
      id: 'under-the-hood',
      nav: 'Under the hood',
      eyebrow: 'Under the hood',
      title: 'One conversation, two channels, one grounded agent.',
      paragraphs: [
        'The browser streams microphone audio to a Python FastAPI server over a WebSocket, and the chat talks to the same server. The server decides when the customer has finished speaking, transcribes the speech, and runs a Claude agent with nine tools that look up products, search manuals, price repairs, find service centers and send messages to the chat. The reply is spoken through ElevenLabs as it is written.',
        'Behind the tools sits a local Postgres database with pgvector, holding the products, prices, service centers and the indexed manuals and articles, with embeddings computed on the machine’s own GPU.',
      ],
      diagram: {
        type: 'layers',
        caption: 'The parts of Clara, from the customer’s phone to the data underneath.',
        layers: [
          {
            label: 'The customer',
            parts: [
              { icon: 'Phone', title: 'Call screen', text: 'Hands-free voice with live captions' },
              { icon: 'MessageSquare', title: 'Chat', text: 'Messages, cards and the call recap' },
            ],
          },
          {
            label: 'Clara’s server',
            parts: [
              { icon: 'Ear', title: 'Listening', text: 'End of speech, transcription and echo checks' },
              { icon: 'Bot', accent: true, title: 'Agent with 9 tools', text: 'Grounded answers, estimates, centers and messages' },
              { icon: 'AudioLines', title: 'Voice', text: 'Streamed speech, ready to be interrupted' },
            ],
          },
          {
            label: 'Official data',
            parts: [
              { icon: 'Database', title: 'Products and prices', text: 'Models, parts, charges and contacts' },
              { icon: 'BookOpen', title: 'Manuals and articles', text: 'Searchable by meaning and by keywords' },
              { icon: 'Map', title: 'Service centers', text: 'Validated locations across India' },
            ],
          },
        ],
      },
      stack: [
        { group: 'Agent', items: ['Claude', 'Tool use', 'Prompt caching'] },
        { group: 'Speech', items: ['Gemini Live', 'ElevenLabs Flash v2.5'] },
        { group: 'Backend', items: ['Python', 'FastAPI', 'WebSockets'] },
        { group: 'Data', items: ['Postgres 17', 'pgvector', 'EmbeddingGemma 2'] },
        { group: 'Interface', items: ['React', 'TypeScript', 'Vite', 'Material 3'] },
      ],
    },
    {
      id: 'results',
      nav: 'Results',
      eyebrow: 'Results',
      title: 'Measured on real calls.',
      paragraphs: [
        'An end-to-end test streams synthetic speech into a real call, plays Clara’s replies back with simulated laptop-speaker echo, and checks transcripts, tool use, reply language, interruptions, that service centers go to the chat instead of being read out, that echo creates no phantom turns, the recap, and that the chat remembers the call.',
      ],
      stats: [
        { value: '2.4 to 3 s', label: 'From the customer stopping to Clara’s first audio, including the wait to be sure they have finished' },
        { value: '~1 s', label: 'Time for Clara to stop when a customer talks over her' },
        { value: '91 to 98%', label: 'Prompt-cache hit rate on every turn after the first' },
        { value: '34 / 34', label: 'End-to-end call checks passed in the best runs' },
      ],
      note: 'In the latest runs the end-to-end test passed 30 to 33 of 33 to 34 checks.',
    },
    {
      id: 'status',
      nav: 'What’s next',
      eyebrow: 'Status and what’s next',
      title: 'A working capstone, with a clear path to production.',
      paragraphs: [
        'Clara is a working capstone project built for the Samsung Innovation Campus, using Samsung India’s public support data. It is not an official Samsung service, and its code is private. The next steps would take it from a web demo towards real channels.',
      ],
      points: [
        'A real WhatsApp channel, replacing the demo chat.',
        'Phone-line calling, so customers can dial a number instead of using a web page.',
        'Text recognition for scanned manuals that have no text layer.',
        'A hand-off that turns the support summary into a real service booking, with the customer’s consent.',
        'A larger set of real support questions to measure retrieval and answer accuracy at scale.',
      ],
    },
  ],
};

export default clara;
