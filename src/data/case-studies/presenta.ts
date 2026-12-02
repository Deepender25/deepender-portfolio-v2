import type { CaseStudy } from './types';

/*
 * Presenta. Copy rules: every fact comes from the public repository (code,
 * README, commit history) and the project's own landing and documentation
 * pages. The sources do not say what prompted the project, so the story is
 * told from the problem it solves and its commit timeline.
 */
const presenta: CaseStudy = {
  seoTitle: 'Presenta - Video Mockup Studio Case Study',
  seoDescription:
    'Presenta is a browser-based studio that wraps screenshots and screen recordings in device frames and exports smooth scrolling videos up to 4K at 60 fps.',
  keywords: [
    'video mockup generator',
    'device mockup',
    'product demo video',
    'scrolling video',
    'screen recording mockup',
    'browser-based video editor',
    'HTML5 Canvas',
    'client-side rendering',
    '4K video export',
    'WebM',
    'MP4',
    'Python',
    'FastAPI',
    'Vanilla JavaScript',
    'Vercel',
  ],
  year: '2026',
  accent: '#e8b15c',
  coverBackground: '#fbfaf6',
  tagline: 'Turn a screenshot or screen recording into a polished product video, right in the browser.',
  summary:
    'Presenta is a web studio for making video mockups. You drop in a screenshot or a screen recording, put it inside a device frame, style the scene and let it scroll like a person reading. Then you export a video up to 4K at 60 frames per second. Everything is composed in your browser, so your files stay on your own device.',
  facts: [
    { label: 'Type', value: 'Creative web tool' },
    { label: 'Year', value: '2026' },
    { label: 'Status', value: 'Live' },
    { label: 'Platform', value: 'Web, desktop and mobile' },
  ],
  sections: [
    {
      id: 'story',
      nav: 'The story',
      eyebrow: 'The story',
      title: 'From a first canvas to a full studio.',
      paragraphs: [
        'The project’s own notes frame it around one problem: showing off a digital product usually means reaching for heavy video software or a generic mockup generator that cannot make a smooth, realistic scroll. Presenta set out to be the light alternative that lives in a browser tab.',
        'The public history starts in January 2026 with a first commit that already held device frames, the drawing code and a set of controls. Over the next week it grew quickly. Automatic smooth scrolling and timeline stops arrived, then shadow settings, then a full interface redesign, and export got fixes so 1080p and 4K came out at the right size.',
        'By the end of January the project was online on Vercel with basic protections for a public site, and the interface had been reworked for phones and tablets with touch controls. In February a landing page was folded in so the tool and its front door shipped together. Video export was made deterministic at 60 frames per second, a crash on high-resolution exports was fixed, and a documentation page and search metadata were added. A demo gallery went into the README, and the latest commit, at the end of March, added web analytics.',
      ],
    },
    {
      id: 'problem',
      nav: 'The problem',
      eyebrow: 'The problem',
      title: 'A good product demo should not need a video suite.',
      paragraphs: [
        'Founders, designers and creators need to show a website or an app in motion: a launch post, a portfolio shot, a short clip for social media. A flat screenshot says little, and a raw screen recording looks unpolished.',
        'The usual fixes are either professional animation software, which is slow to learn and heavy to run, or mockup generators that give a static picture. Neither makes it easy to produce a smooth scrolling video inside a believable device frame.',
      ],
      points: [
        'Put real content inside a convincing device without design software.',
        'Make scrolling look like a person reading, not a robot sliding.',
        'Match the look of a brand: background, shadow, corners.',
        'Export at the sizes and shapes that social platforms expect.',
        'Keep the work private, with nothing uploaded to a server.',
      ],
    },
    {
      id: 'how-it-works',
      nav: 'How it works',
      eyebrow: 'How it works',
      title: 'Four steps from raw file to finished video.',
      paragraphs: [
        'The studio is a single page with a live preview and a sidebar of controls. A first-time user does four things, and the preview updates as they go.',
      ],
      diagram: {
        type: 'timeline',
        caption: 'The four steps from dropping in a file to downloading a video.',
        steps: [
          { icon: 'Upload', phase: 'Content', title: 'Drop in your file', text: 'Drag in a screenshot (PNG or JPG) or a screen recording (MP4 or WebM). It appears in the preview straight away.' },
          { icon: 'Laptop', phase: 'Style', title: 'Choose the frame', text: 'Pick a device, or none: a browser window, a MacBook, an iPad or an iPhone. Set the orientation, size, corner radius and shadow.' },
          { icon: 'Palette', phase: 'Style', title: 'Set the scene', text: 'Choose the canvas shape (16:9, 1:1 or 9:16) and a background colour or your own background image.' },
          { icon: 'Move', phase: 'Motion', title: 'Shape the scroll', text: 'Choose a constant smooth scroll or a human-like step scroll with natural pauses, and place your own stops on a timeline.' },
          { icon: 'Download', phase: 'Export', title: 'Export the video', text: 'Pick 4K or 1080p and a WebM or MP4 file. The video is made on your device and downloads when it is done.' },
        ],
      },
    },
    {
      id: 'capabilities',
      nav: 'Capabilities',
      eyebrow: 'Capabilities',
      title: 'What Presenta can do.',
      diagram: {
        type: 'grid',
        caption: 'Six things Presenta can do.',
        items: [
          { icon: 'Monitor', accent: true, title: 'Device mockups', text: 'A clean browser window, a MacBook, an iPad and an iPhone, plus a screen-only option. Frames can be turned and resized, and can fit the shape of your content.' },
          { icon: 'MousePointer2', accent: true, title: 'Human-like scrolling', text: 'Scrolling that reads: it moves faster over images, slows for text and pauses at focal points, or stays steady if you prefer.' },
          { icon: 'Timer', accent: true, title: 'Timeline control', text: 'Add stops by clicking the timeline and drag them to where you want the scroll to rest. Hover a stop to preview that moment.' },
          { icon: 'Palette', accent: true, title: 'Deep styling', text: 'Shadow size and opacity, corner radius, background colour or image, and a canvas in landscape, square or portrait.' },
          { icon: 'Film', accent: true, title: 'Up to 4K at 60 fps', text: 'Export WebM or MP4 at 4K or 1080p, 60 frames per second, with a preview before you commit.' },
          { icon: 'Smartphone', accent: true, title: 'Works on a phone', text: 'A tabbed layout and touch-friendly controls, so a video can be made without opening a laptop.' },
        ],
      },
    },
    {
      id: 'export',
      nav: 'From file to video',
      eyebrow: 'From file to video',
      title: 'Everything is composed on your device.',
      paragraphs: [
        'Presenta draws the whole scene in the browser: your content, the device frame, the shadow and the background. It plays the scroll live in the preview, and the export renders that same scene frame by frame into a video file.',
        'Because nothing needs a server for this, your screenshots and recordings stay on your device and the studio needs no account.',
      ],
      diagram: {
        type: 'flow',
        caption: 'How a dropped-in file becomes a downloadable video without leaving the browser.',
        rows: [
          { title: 'Your screenshot or recording', sub: 'Dropped into the browser' },
          {
            label: 'Combined into one scene',
            fan: [
              { title: 'Device frame', sub: 'Browser, MacBook, iPad or iPhone' },
              { title: 'Look and feel', sub: 'Background, shadow, corners' },
              { title: 'Scroll motion', sub: 'Smooth, human-like or custom stops' },
            ],
          },
          { title: 'Live preview', sub: 'See the result before exporting' },
          { title: 'Frame-by-frame render', sub: 'Done on your own device at the chosen quality' },
          { title: 'A finished video', sub: 'WebM or MP4, up to 4K at 60 fps, ready to download', tone: 'accent' },
        ],
      },
    },
    {
      id: 'workflow',
      nav: 'Workflow',
      eyebrow: 'In use',
      title: 'Adjust, preview, repeat.',
      paragraphs: [
        'The studio is built so a change is never a commitment. Every setting shows up in the preview at once, and the preview can be played at any time, so a video is tuned by eye before the export.',
      ],
      diagram: {
        type: 'loop',
        caption: 'The tuning loop: change a setting, watch the preview, and export when it looks right.',
        returnLabel: 'until it looks right',
        steps: [
          { icon: 'Settings', title: 'Adjust', text: 'Change the frame, the scene or the scroll.' },
          { icon: 'Eye', title: 'Preview', text: 'The scene updates live, and the animation can be played.' },
          { icon: 'Target', title: 'Check', text: 'Hover a timeline stop to see that exact moment.' },
          { icon: 'Download', accent: true, title: 'Export', text: 'Render the final video once it looks right.' },
        ],
        branches: [
          { icon: 'Scissors', title: 'Too long?', text: 'Set the total duration to suit the platform, for example a short story clip.' },
          { icon: 'Shapes', title: 'Wrong shape?', text: 'Switch the canvas to square or portrait for social formats.' },
        ],
      },
    },
    {
      id: 'audience',
      nav: 'Who it is for',
      eyebrow: 'Who it is for',
      title: 'Built for people who show things.',
      diagram: {
        type: 'grid',
        caption: 'The three groups of people Presenta is made for.',
        columns: 3,
        items: [
          { icon: 'Rocket', accent: true, title: 'SaaS founders', text: 'Launch-day videos for Product Hunt or social posts: a landing page in a browser frame, made in minutes.' },
          { icon: 'PenTool', accent: true, title: 'Designers', text: 'UI work shown in context for Dribbble or Behance, instead of a static mockup, at 4K so it stays sharp.' },
          { icon: 'Video', accent: true, title: 'Content creators', text: 'Blog posts and pages turned into short scrolling clips for TikTok or Reels.' },
        ],
      },
    },
    {
      id: 'under-the-hood',
      nav: 'Under the hood',
      eyebrow: 'Under the hood',
      title: 'A small server and a capable browser.',
      paragraphs: [
        'Presenta is deliberately light. A small Python server delivers the pages and applies basic protections for a public site. All of the real work, drawing the scene and writing the video file, happens in the browser using plain JavaScript and the HTML canvas, with no front-end framework.',
        'The public landing page and documentation are a separate React page that sits in front of the studio.',
      ],
      diagram: {
        type: 'layers',
        caption: 'The parts of Presenta, from the people using it down to the hosting.',
        layers: [
          {
            label: 'What people see',
            parts: [
              { icon: 'PanelTop', title: 'Landing page', text: 'Overview, features, use cases and documentation' },
              { icon: 'LayoutDashboard', accent: true, title: 'Studio', text: 'Live preview and the sidebar of controls' },
            ],
          },
          {
            label: 'In the browser',
            parts: [
              { icon: 'Layers', title: 'Canvas renderer', text: 'Draws the content, frame, shadow and background' },
              { icon: 'Move', title: 'Motion engine', text: 'Scroll behaviour and the timeline of stops' },
              { icon: 'Film', accent: true, title: 'Video exporter', text: 'Writes WebM and MP4 files on the device' },
            ],
          },
          {
            label: 'Hosting',
            parts: [
              { icon: 'Server', title: 'Python server', text: 'Serves the pages with security protections' },
              { icon: 'Cloud', title: 'Vercel', text: 'Serverless hosting with analytics' },
            ],
          },
        ],
      },
      stack: [
        { group: 'Backend', items: ['Python', 'FastAPI', 'Jinja2'] },
        { group: 'Studio', items: ['Vanilla JavaScript', 'HTML5 Canvas', 'WebM and MP4 export'] },
        { group: 'Landing page', items: ['React', 'TypeScript', 'Vite'] },
        { group: 'Hosting', items: ['Vercel'] },
      ],
    },
    {
      id: 'results',
      nav: 'Output',
      eyebrow: 'Output',
      title: 'What it produces.',
      stats: [
        { value: '4K', label: 'Highest export size (3840 by 2160)' },
        { value: '60 fps', label: 'Frame rate of exported videos' },
        { value: '5', label: 'Frame options: screen only, browser, MacBook, iPad and iPhone' },
        { value: '3', label: 'Canvas shapes: 16:9, 1:1 and 9:16' },
      ],
      note: 'These figures describe what the tool offers, taken from its own documentation and interface. No usage or user numbers are claimed.',
    },
    {
      id: 'status',
      nav: 'Status',
      eyebrow: 'Status',
      title: 'Where it stands.',
      paragraphs: [
        'Presenta is live and open to use at presenta-studio.vercel.app, and its source code is public on GitHub. The latest changes in the history are small fixes and analytics rather than new features.',
      ],
      points: [
        'It makes video mockups from one piece of content at a time.',
        'Export speed depends on the device doing the work, since the video is made locally.',
        'The device frames are a fixed set, with no way to add your own.',
      ],
    },
  ],
};

export default presenta;
