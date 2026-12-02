import type { CaseStudy } from './types';

/*
 * AI-news-Automation. Copy rules from the project's README, code and commit
 * history: a serverless job that runs once a day. Timing figures in the README
 * are design targets, not measurements, so they are described as targets.
 */
const aiNewsAutomation: CaseStudy = {
  seoTitle: 'AI News Automation - Daily Briefing Case Study',
  seoDescription:
    'AI News Automation is a serverless system that gathers AI and tech news every day, ranks and summarises it with Gemini and emails a clean briefing.',
  keywords: [
    'AI news automation',
    'daily news digest',
    'automated email briefing',
    'RSS news aggregator',
    'AI summarization',
    'Google Gemini',
    'serverless functions',
    'Vercel',
    'GitHub Actions',
    'scheduled automation',
    'Python',
    'feedparser',
    'Brevo',
    'news curation',
  ],
  year: '2025',
  accent: '#7dd3a8',
  tagline: 'The day in AI, read for you and waiting in your inbox.',
  summary:
    'AI News Automation is a small serverless system that keeps up with AI and tech news so you do not have to. Once a day it collects fresh articles from trusted news sources, removes repeats, asks Google Gemini which ones matter most and writes a short summary of each. It then emails the result as one clean briefing with a link to every original article.',
  facts: [
    { label: 'Type', value: 'Automation' },
    { label: 'Year', value: '2025' },
    { label: 'Status', value: 'Working, code on GitHub' },
    { label: 'Source', value: 'Public on GitHub' },
  ],
  sections: [
    {
      id: 'story',
      nav: 'The story',
      eyebrow: 'The story',
      title: 'From too many tabs to one email a day.',
      paragraphs: [
        'AI news moves fast. New models, research papers and product launches appear across many sites every day, and following them by hand means opening a lot of tabs and skimming a lot of headlines. The project starts from that problem: what if a short, trustworthy briefing simply arrived each day?',
        'The first commit is from 4 September 2025. In the days that followed it was deployed to Vercel and the email design was reworked many times, from a plain layout to a polished, responsive one. Source names, dates and clean read-more buttons were added to each article.',
        'The hardest part was making a daily job reliable. Slow feeds and long AI calls kept running into time limits, so the pipeline was trimmed and made to fetch in parallel. The scheduling moved too: it went from GitHub Actions, to an outside cron service, and back to GitHub Actions. The model was upgraded to Gemini 2.5 Flash and the news coverage widened. By 7 September 2025, after roughly forty commits in four days, the system had settled into its current shape.',
      ],
      diagram: {
        type: 'timeline',
        caption: 'How the project evolved over its first four days, from first commit to its current shape.',
        steps: [
          { icon: 'Rocket', phase: '4 Sep 2025', title: 'First commit and deploy', text: 'The project starts and is deployed as a serverless function on Vercel.' },
          { icon: 'Mail', phase: '5 Sep 2025', title: 'The email takes shape', text: 'Several redesigns of the briefing, with source names, dates and topic summaries added.' },
          { icon: 'Timer', phase: '5 Sep 2025', title: 'Beating the time limits', text: 'Timeouts push the pipeline to be lighter and to fetch news in parallel.' },
          { icon: 'Calendar', phase: '5 Sep 2025', title: 'Finding a scheduler', text: 'Scheduling moves between GitHub Actions and an outside cron service, with IST timing.' },
          { icon: 'Sparkles', phase: '7 Sep 2025', title: 'Upgrade and polish', text: 'Gemini 2.5 Flash, wider news coverage, better summaries and a final code review.' },
        ],
      },
    },
    {
      id: 'problem',
      nav: 'The problem',
      eyebrow: 'The problem',
      title: 'Staying current is a daily chore.',
      paragraphs: [
        'Reading everything is impossible, and reading nothing means missing what matters. A useful digest has to do more than copy headlines. It has to pick what is worth your time, say it briefly and arrive without you doing anything.',
      ],
      points: [
        'Find the news across several sources, not just one.',
        'Keep only recent articles, so the briefing is fresh.',
        'Skip repeats of the same story from different outlets.',
        'Judge which articles are interesting and worth knowing.',
        'Summarise each one clearly, in a few sentences.',
        'Deliver it on its own, every day, with no one pressing a button.',
      ],
    },
    {
      id: 'how-it-works',
      nav: 'How it works',
      eyebrow: 'How it works',
      title: 'One run, five steps.',
      paragraphs: [
        'Each day the schedule wakes the system up. It does its work in a single run and finishes with an email. Nobody has to do anything in between.',
      ],
      diagram: {
        type: 'timeline',
        caption: 'The five steps of one daily run, from collecting news to sending the email.',
        steps: [
          { icon: 'Rss', phase: 'Collect', title: 'Gather the news', text: 'It reads a set of AI and tech news feeds at the same time and keeps articles from the last three days.' },
          { icon: 'Layers', phase: 'Clean', title: 'Remove repeats', text: 'Articles whose titles are too similar are treated as the same story and only one is kept.' },
          { icon: 'Brain', phase: 'Judge', title: 'Rate and rank', text: 'Gemini rates each article for how interesting and useful it is, and the best ones are chosen.' },
          { icon: 'FileText', phase: 'Write', title: 'Summarise', text: 'Each chosen article gets a short, readable summary. If the AI cannot answer, a basic summary is used instead.' },
          { icon: 'Send', phase: 'Deliver', title: 'Email the briefing', text: 'The summaries are laid out as one responsive email and sent to the subscribers.' },
        ],
      },
    },
    {
      id: 'capabilities',
      nav: 'Capabilities',
      eyebrow: 'Capabilities',
      title: 'What it can do.',
      diagram: {
        type: 'grid',
        caption: 'Eight things AI News Automation can do.',
        items: [
          { icon: 'Newspaper', accent: true, title: 'Reads many sources', text: 'Collects articles from well-known AI and tech news sites, fetching them in parallel to save time.' },
          { icon: 'Clock', title: 'Keeps it fresh', text: 'Only looks at articles from today and the two days before, so the briefing is never stale.' },
          { icon: 'Shapes', title: 'Spots duplicates', text: 'Recognises when several outlets cover the same story and keeps just one.' },
          { icon: 'Brain', accent: true, title: 'Rates what matters', text: 'Gemini scores each article from 1 to 10 for interest and knowledge value, so the best rise to the top.' },
          { icon: 'FileText', accent: true, title: 'Writes real summaries', text: 'Each article gets a clear summary of several sentences that explains why it matters.' },
          { icon: 'ShieldCheck', title: 'Never goes empty', text: 'If the AI is unavailable or fails, a detailed fallback summary is generated so the email still goes out.' },
          { icon: 'Mail', accent: true, title: 'A polished email', text: 'A clean, mobile-friendly layout with the source, date and a link to the full article for every item.' },
          { icon: 'Activity', title: 'Easy to check', text: 'A health-check page confirms the setup is complete, and a manual trigger runs the whole job on demand.' },
        ],
      },
    },
    {
      id: 'pipeline',
      nav: 'The pipeline',
      eyebrow: 'The pipeline',
      title: 'From scattered feeds to one digest.',
      paragraphs: [
        'Seen from above, the system is a funnel. Many articles go in at the top and a short, ranked briefing comes out at the bottom. Every stage makes the pile smaller and the content better.',
      ],
      diagram: {
        type: 'flow',
        caption: 'How news from many sources becomes one emailed digest.',
        rows: [
          {
            label: 'In parallel',
            fan: [
              { title: 'News site feeds', sub: 'AI and tech sources' },
              { title: 'Research blogs', sub: 'Labs and publishers' },
              { title: 'Industry news', sub: 'Launches and analysis' },
            ],
          },
          { title: 'Recent articles only', sub: 'Today and the two days before' },
          { title: 'Duplicates removed', sub: 'One entry per story' },
          { title: 'Gemini rates each article', sub: 'Interest and knowledge value' },
          { title: 'Best articles chosen', sub: 'A short list of top stories' },
          { title: 'Summaries written', sub: 'Gemini, with a fallback if it fails' },
          { title: 'The daily digest', sub: 'One email, a link to every original article', tone: 'accent' },
        ],
      },
    },
    {
      id: 'schedule',
      nav: 'Every day',
      eyebrow: 'Running by itself',
      title: 'It runs on a schedule, without anyone.',
      paragraphs: [
        'A scheduled GitHub Actions workflow starts the run every day at 11:30 PM India time. It calls the serverless function and records how long it took and whether it worked. The workflow can also be started by hand for testing.',
      ],
      diagram: {
        type: 'loop',
        caption: 'The daily cycle: the schedule triggers a run, the digest is sent, and the system waits for the next day.',
        returnLabel: 'and again tomorrow',
        steps: [
          { icon: 'Clock', title: 'Wake up', text: 'The daily schedule fires at the set time.' },
          { icon: 'Cloud', title: 'Run', text: 'The serverless function collects, ranks and summarises.' },
          { icon: 'Mail', accent: true, title: 'Deliver', text: 'The briefing is emailed to its subscribers.' },
          { icon: 'ClipboardList', title: 'Log', text: 'The run is recorded, with its status and timing.' },
        ],
        branches: [
          { icon: 'Timer', title: 'Slow run?', text: 'The workflow allows a long wait, and the email can still arrive even if the web request times out.' },
          { icon: 'Hand', title: 'Want it now?', text: 'Start the workflow, or call the function directly, to send a briefing on demand.' },
        ],
      },
    },
    {
      id: 'under-the-hood',
      nav: 'Under the hood',
      eyebrow: 'Under the hood',
      title: 'Small parts, no servers to look after.',
      paragraphs: [
        'The whole system is a few Python files running as serverless functions on Vercel, so there is no machine to maintain. One function does the daily work. Two small ones exist only to check that the service is up and that it is set up correctly.',
      ],
      diagram: {
        type: 'layers',
        caption: 'The parts of the system, from the people who read the briefing down to the services it relies on.',
        layers: [
          {
            label: 'Where it meets people',
            parts: [
              { icon: 'Inbox', title: 'Readers', text: 'Receive one briefing each day' },
              { icon: 'Mail', title: 'Email', text: 'A responsive layout with source links' },
            ],
          },
          {
            label: 'The system',
            parts: [
              { icon: 'Clock', title: 'Scheduler', text: 'GitHub Actions starts the run each day' },
              { icon: 'Server', accent: true, title: 'Serverless function', text: 'Collects, ranks, summarises and sends' },
              { icon: 'Activity', title: 'Health checks', text: 'Confirm the service and its settings' },
            ],
          },
          {
            label: 'Services it uses',
            parts: [
              { icon: 'Rss', title: 'News feeds', text: 'The source of fresh articles' },
              { icon: 'Sparkles', title: 'Google Gemini', text: 'Rates and summarises articles' },
              { icon: 'Send', title: 'Brevo', text: 'Sends the email' },
            ],
          },
        ],
      },
      stack: [
        { group: 'Language', items: ['Python'] },
        { group: 'AI', items: ['Google Gemini 2.5 Flash'] },
        { group: 'News', items: ['RSS', 'feedparser', 'Web scraping'] },
        { group: 'Email', items: ['Brevo'] },
        { group: 'Hosting and schedule', items: ['Vercel serverless functions', 'GitHub Actions'] },
      ],
    },
    {
      id: 'results',
      nav: 'Targets',
      eyebrow: 'Design targets',
      title: 'Built to be quick and light.',
      stats: [
        { value: '< 200 s', label: 'Target time for a whole run, from collecting news to sending the email' },
        { value: '10-15', label: 'Articles in each daily briefing' },
        { value: '3 days', label: 'How far back it looks for fresh news' },
        { value: '1-10', label: 'The score Gemini gives each article before it is chosen' },
      ],
      note: 'These are the targets stated in the project README, not measured results. The project has no usage numbers and no formal testing record.',
    },
    {
      id: 'status',
      nav: 'Status',
      eyebrow: 'Status',
      title: 'Where it stands.',
      paragraphs: [
        'AI News Automation is a finished, working personal project. The code is public on GitHub, and anyone can fork it, add their own keys and have a daily briefing of their own. It was built over a few days in September 2025 and has not changed much since.',
      ],
      points: [
        'It is one fixed briefing: there are no accounts, topics or settings to choose from.',
        'Choosing and summarising articles depends on the Gemini service, with a basic summary as a fallback.',
        'Daily limits on the free tiers of the services it uses, and the time limit on serverless functions, shaped much of its design.',
      ],
    },
  ],
};

export default aiNewsAutomation;
