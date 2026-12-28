import type { CaseStudy } from './types';

/*
 * RareSites. Facts from the live site, its README and its own blog study.
 * Counts are dated because the library grows almost daily. Some designs are
 * inspired by existing websites and say so on their pages; the showcase video
 * uses only designs with no such credit. The code is private.
 */
const raresites: CaseStudy = {
  seoTitle: 'RareSites - AI Website Prompt Library Story',
  seoDescription:
    'How Deepender Yadav built RareSites (Rare Sites), a free library of animated website designs, each with one long prompt an AI coding agent can build from.',
  keywords: [
    'RareSites',
    'Rare Sites',
    'raresites.app',
    'website prompt library',
    'AI website prompts',
    'website design prompts',
    'vibe coding',
    'Claude Code website prompts',
    'Lovable prompts',
    'animated website design',
    'WebGL',
    'Three.js',
    'Astro',
    'Tailwind CSS',
    'GSAP',
    'Cloudflare Workers',
  ],
  year: '2026',
  accent: '#ff7a45',
  tagline: 'Rare websites, one prompt away.',
  summary:
    'RareSites, also written Rare Sites, is a free library of website designs for people who build with AI. Every design is a finished, animated website with a video preview and one long prompt: the full brief a coding agent needs to build it, from layout, colours and fonts to every animation. Copy the prompt, paste it into an agent such as Claude Code, Cursor, Lovable or Bolt, and it builds the site. There is no account and nothing to pay.',
  facts: [
    { label: 'Type', value: 'Website prompt library' },
    { label: 'Year', value: '2026' },
    { label: 'Status', value: 'Live, growing' },
    { label: 'Price', value: 'Free, no account' },
  ],
  sourceNote: 'Source code is private',
  video: {
    heading: 'The library in under a minute.',
    title: 'RareSites showcase: a library of animated website designs, each with its prompt',
    caption:
      'The live RareSites library: the staircase of designs settles into a grid, a filter narrows it to 3D and interactive work, and one click copies a prompt. Then eight designs from the collection, full screen. The video has no sound.',
    length: '0:57',
    isoDuration: 'PT57S',
    uploadDate: '2026-12-28',
    chapters: [
      { at: 0, label: 'The library' },
      { at: 10, label: 'Filter by category' },
      { at: 14, label: 'Copy a prompt' },
      { at: 19, label: 'Beni House' },
      { at: 23, label: 'Nox' },
      { at: 27, label: 'Orlo' },
      { at: 32, label: 'Glaux' },
      { at: 36, label: 'Volant' },
      { at: 40, label: 'Marmor' },
      { at: 44, label: 'Inner Workings' },
      { at: 48, label: 'Aureus' },
    ],
  },
  sections: [
    {
      id: 'problem',
      nav: 'The problem',
      eyebrow: 'The problem',
      title: 'Ask an AI for a website and you get the same website.',
      paragraphs: [
        'AI coding agents can build almost any web page, but a short request gives them very little to go on. They fall back on what they have seen most: the same fonts, the same gradients, the same centered hero with three cards below it.',
        'The agent is rarely the limit. The brief is. A page that feels designed depends on many exact decisions about type, spacing, colour, timing and movement, and few people can write all of that down. RareSites writes it down for them.',
      ],
      diagram: {
        type: 'grid',
        caption: 'What a short request leaves open, and a RareSites prompt decides.',
        columns: 4,
        items: [
          { icon: 'Type', title: 'Type and colour', text: 'Exact fonts, sizes and colour values, not "modern and clean".' },
          { icon: 'LayoutDashboard', title: 'Layout', text: 'Every section, from large screens down to phones.' },
          { icon: 'Play', accent: true, title: 'Movement', text: 'What animates, when it starts, and how it responds to the scroll and the cursor.' },
          { icon: 'FileText', title: 'The details', text: 'Images, words, versions and the code that is hard to guess.' },
        ],
      },
    },
    {
      id: 'how-it-works',
      nav: 'How it works',
      eyebrow: 'How it works',
      title: 'Watch it, copy it, paste it.',
      diagram: {
        type: 'timeline',
        caption: 'From finding a design to having the website.',
        steps: [
          { icon: 'Search', phase: 'Find', title: 'Browse the library', text: 'Filter by the kind of site, search, or shuffle. The previews play as you go.' },
          { icon: 'Film', phase: 'Watch', title: 'See the whole design move', text: 'Each design has its own page with a full video, a description and what it is built with.' },
          { icon: 'Clipboard', phase: 'Copy', title: 'Copy the prompt', text: 'One button copies all of it, often more than ten thousand words. No account needed.' },
          { icon: 'Bot', phase: 'Paste', title: 'Give it to a coding agent', text: 'Paste it into Claude Code, Cursor, Lovable, Bolt or another agent, and it writes the files.' },
          { icon: 'Pencil', phase: 'Make it yours', title: 'Change what you like', text: 'Swap in your own words, pictures and colours, for personal, client or commercial work.' },
        ],
      },
    },
    {
      id: 'library',
      nav: 'The library',
      eyebrow: 'The library',
      title: 'Designs with an idea behind them.',
      paragraphs: [
        'Each design starts from one idea and carries it through the whole page. Nox is a dark museum lit by a single oil lamp. In Volant, scrolling is the wind that lifts silk kites. Aureus drops Roman coins around its title. They cover landing pages, hero sections, portfolios, shops and 3D stories.',
        'Around the designs there are step-by-step tutorials on how the effects are made, with clips and real code, and articles on designing websites with AI.',
      ],
      stats: [
        { value: '46', label: 'Designs in the library' },
        { value: '44', label: 'Tutorials on how the effects work' },
        { value: '18', label: 'Articles on designing with AI' },
        { value: '9', label: 'Coding agents listed' },
      ],
      note: 'Counted on the live site on 28 December 2026. New designs are added often.',
    },
    {
      id: 'prompt',
      nav: 'The prompt',
      eyebrow: 'The prompt',
      title: 'The prompt is the product.',
      paragraphs: [
        'Every design is first built as a real website. Its prompt is then written from the finished code, so the numbers in it are measured and not guessed. It says what the visitor should see, and it includes the fonts, colour tables, exact versions and the parts of the code an agent could not work out alone.',
        'A prompt is tested by giving it to a fresh Claude agent that has never seen the original, then comparing the two sites. What goes wrong is written back into the prompt.',
      ],
      diagram: {
        type: 'loop',
        caption: 'How a design becomes a prompt.',
        returnLabel: 'until the two sites match',
        steps: [
          { icon: 'Palette', title: 'Design', text: 'Build the finished site.' },
          { icon: 'FileText', title: 'Write', text: 'Turn it into one complete brief.' },
          { icon: 'Bot', title: 'Rebuild', text: 'A fresh agent builds from the prompt alone.' },
          { icon: 'Eye', accent: true, title: 'Compare', text: 'Check the rebuild against the original and fix the prompt.' },
        ],
      },
      stats: [
        { value: '5,734', label: 'Words in the shortest prompt measured' },
        { value: '14,035', label: 'Median prompt length, in words' },
        { value: '59,351', label: 'Words in the longest prompt measured' },
      ],
      note: 'Measured across the 22 designs in the library on 22 December 2026. The recorded tests are with Claude.',
    },
    {
      id: 'design',
      nav: 'Design',
      eyebrow: 'Design',
      title: 'A quiet frame for loud designs.',
      paragraphs: [
        'The library itself is black, with warm white text and one copper accent, so the colour comes from the work on show. On arrival the designs stand as a staircase beside the headline, and scrolling settles them into a grid. The logo is the same idea in three strokes, each a step higher than the last.',
      ],
      points: [
        'Still pictures load first, and only the previews on screen play.',
        'On phones, and for people who prefer less motion, the page stays simple and still.',
        'Likes work without an account.',
      ],
    },
    {
      id: 'under-the-hood',
      nav: 'Under the hood',
      eyebrow: 'Under the hood',
      title: 'A static site that stays fast with a lot of video.',
      paragraphs: [
        'RareSites is built with Astro and TypeScript as static pages, so there is no app to load before the content. GSAP drives the scroll movement. Cloudflare serves the site, and one small Worker with a database handles the likes and serves the videos in parts, which iPhones need.',
        'The designs are separate projects, made with React, TypeScript, Vite and Tailwind CSS, with Three.js or WebGL where a design needs real depth.',
      ],
      diagram: {
        type: 'layers',
        caption: 'The parts of RareSites.',
        layers: [
          {
            label: 'The workshop',
            parts: [
              { icon: 'Palette', title: 'Designs', text: 'Each one a complete website' },
              { icon: 'FileText', accent: true, title: 'Prompts', text: 'One full brief per design' },
              { icon: 'Film', title: 'Previews', text: 'A picture and a video of each' },
            ],
          },
          {
            label: 'The site',
            parts: [
              { icon: 'LayoutDashboard', title: 'Library', text: 'Browse, filter, search and copy' },
              { icon: 'BookOpen', title: 'Tutorials and articles', text: 'How the effects are made' },
            ],
          },
          {
            label: 'Cloudflare',
            parts: [
              { icon: 'Globe', title: 'Static pages', text: 'Served close to the visitor' },
              { icon: 'Server', title: 'One small Worker', text: 'Likes and video streaming' },
            ],
          },
        ],
      },
      stack: [
        { group: 'Site', items: ['Astro', 'TypeScript', 'Tailwind CSS v4', 'GSAP'] },
        { group: 'Designs', items: ['React', 'Vite', 'Three.js', 'WebGL', 'Lenis'] },
        { group: 'Hosting', items: ['Cloudflare Workers', 'Cloudflare D1'] },
      ],
    },
    {
      id: 'credit',
      nav: 'Credit',
      eyebrow: 'Credit where it is due',
      title: 'Clear about where ideas come from.',
      paragraphs: [
        'Some designs are inspired by an existing website or a piece of motion work, and their pages say so. Anyone who made an original can ask for a design to be taken down through a form on the site, and designs have been removed or reworked for that reason.',
      ],
    },
    {
      id: 'status',
      nav: 'What’s next',
      eyebrow: 'Status',
      title: 'Live, and growing every week.',
      paragraphs: [
        'Work began on 4 December 2026, and the library moved to its own address, raresites.app, on 25 December. It is my current project: new designs, prompts and tutorials are still being added.',
      ],
    },
  ],
};

export default raresites;
