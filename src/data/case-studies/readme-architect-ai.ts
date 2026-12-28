import type { CaseStudy } from './types';

/*
 * Readme Architect AI. Copy rules from the project's sources (public GitHub
 * repository, README, source code and commit history): it is a deployed web
 * app, the code is public, and the repository states no user numbers or
 * benchmarks, so none are claimed. Marketing figures the author later removed
 * from the site as misleading are deliberately not repeated.
 */
const readmeArchitectAi: CaseStudy = {
  seoTitle: 'Readme Architect AI - GitHub README Generator',
  seoDescription:
    'Readme Architect AI turns a GitHub repository URL into a complete README with Gemini AI, streams it live, and lets you edit, copy, download or save it to GitHub.',
  keywords: [
    'README generator',
    'AI README generator',
    'GitHub README',
    'Gemini API',
    'GitHub OAuth',
    'private repository support',
    'live markdown editor',
    'streaming generation',
    'Next.js',
    'TypeScript',
    'Tailwind CSS',
    'Python serverless',
    'Vercel',
    'developer documentation',
    'SaaS',
  ],
  year: '2025',
  accent: '#34e89e',
  tagline: 'Paste a GitHub link. Get a README that matches the code.',
  summary:
    'Readme Architect AI is a web app that writes a README for any GitHub repository. You paste a repository link, or sign in with GitHub and pick one of your own, public or private. The app reads the project, shows live progress while it works, and lets you edit the finished README side by side with a live preview. You can then copy it, download it or save it straight back to the repository.',
  facts: [
    { label: 'Type', value: 'Web app (SaaS)' },
    { label: 'Year', value: '2025' },
    { label: 'Status', value: 'Live' },
    { label: 'Source', value: 'Public on GitHub' },
  ],
  sections: [
    {
      id: 'story',
      nav: 'The story',
      eyebrow: 'The story',
      title: 'From a simple generator to a full product.',
      paragraphs: [
        'Every project needs a README, and it is usually the last thing written. It takes time, it goes out of date, and a repository without a good one is hard to understand, however good the code is. Readme Architect AI exists to take that chore away: point it at a repository and it writes the first draft for you.',
        'The commit history shows how it grew. The first commit is from 30 June 2025, and July and August were busy from the start: a first working version, a demo option, sign-in with GitHub and a way to pick from your own repositories. In October the work moved to the parts people use daily, a page that lists your own repositories, a history of past READMEs and a layout that works on a phone.',
        'In November the sign-in system was rebuilt around GitHub OAuth, support for private repositories was added, and history saving and the editor were fixed up. A large cleanup removed dozens of unused files, and marketing claims that could not be backed up were taken off the home page. In January 2026 Google Analytics and search engine optimisation were added. The README of the project itself was written in the same spirit: describe only what is really there.',
      ],
    },
    {
      id: 'problem',
      nav: 'The problem',
      eyebrow: 'The problem',
      title: 'A README is important, and nobody wants to write it.',
      paragraphs: [
        'A README is the front door of a project. It tells a visitor what the project is, what it can do and how to run it. Writing a good one means reading your own code again, finding the real dependencies and settings, and putting it all into clear Markdown.',
        'Templates help with the layout but not with the content. A generic template still has to be filled in by hand, and it is easy to leave out something that matters or to describe something the project does not do. Readme Architect AI aims at three things at once.',
      ],
      points: [
        'Write from the actual repository, not from a blank template.',
        'Show live progress while it works, so there is no waiting on a blank screen.',
        'Make it easy to finish: edit it, export it, or put it back into the repository in one step.',
      ],
    },
    {
      id: 'how-it-works',
      nav: 'How it works',
      eyebrow: 'How it works',
      title: 'From a link to a README in five steps.',
      paragraphs: [
        'The whole journey takes place in the browser. You provide a repository and a few options, and the app does the rest while you watch.',
      ],
      diagram: {
        type: 'timeline',
        caption: 'The five steps from choosing a repository to a finished README.',
        steps: [
          { icon: 'Github', phase: 'Choose', title: 'Pick a repository', text: 'Paste a GitHub link, or sign in with GitHub and choose from your own repositories, private ones included.' },
          { icon: 'Settings', phase: 'Choose', title: 'Set the options', text: 'Optionally give the project a name, or leave it empty to have one chosen. Add placeholders for screenshots and videos if you want a demo section.' },
          { icon: 'Search', phase: 'Read', title: 'The project is read', text: 'The app fetches the repository and studies its structure, its dependencies and what the code actually does.' },
          { icon: 'Sparkles', phase: 'Write', title: 'The README is written', text: 'Gemini writes the README, and live progress messages show where it is until the result arrives.' },
          { icon: 'PenTool', phase: 'Finish', title: 'Edit and export', text: 'Refine it with a live preview, then copy it, download README.md or save it back to the repository.' },
        ],
      },
    },
    {
      id: 'capabilities',
      nav: 'Capabilities',
      eyebrow: 'Capabilities',
      title: 'What Readme Architect AI can do.',
      diagram: {
        type: 'grid',
        caption: 'Eight things Readme Architect AI can do.',
        items: [
          { icon: 'Sparkles', accent: true, title: 'Writes a README from your code', text: 'The README is based on what the repository contains, so it describes the real project and not a generic one.' },
          { icon: 'Zap', accent: true, title: 'Live progress', text: 'Status messages stream to your screen while the repository is read and the README is written.' },
          { icon: 'Github', accent: true, title: 'Signs in with GitHub', text: 'One click with GitHub, and the app can list your repositories and work with them for you.' },
          { icon: 'Lock', accent: true, title: 'Works with private repositories', text: 'Once you are signed in, you can generate a README for a private repository you have access to.' },
          { icon: 'PanelTop', title: 'Live editor', text: 'Switch between preview, raw Markdown and a split view with a draggable divider.' },
          { icon: 'Download', title: 'Copy or download', text: 'Copy the Markdown or download it as README.md with one click.' },
          { icon: 'CloudUpload', title: 'Save to GitHub', text: 'Save the finished README back to the repository you generated it from.' },
          { icon: 'Archive', title: 'Keeps a history', text: 'Past READMEs are saved to your account, so you can open one again later or delete it.' },
        ],
        columns: 4,
      },
    },
    {
      id: 'the-flow',
      nav: 'The flow',
      eyebrow: 'The flow',
      title: 'What happens when you press Generate.',
      paragraphs: [
        'A generation is a single pass from the repository to the README. A signed-in user can reach private code, and progress is sent back to the browser as a live stream.',
      ],
      diagram: {
        type: 'flow',
        caption: 'How a repository becomes a README, from the input to the finished file.',
        rows: [
          { title: 'A repository link', sub: 'Pasted, or picked from your own list' },
          {
            label: 'Access',
            fan: [
              { title: 'Public repository', sub: 'Works with just the link' },
              { title: 'Private repository', sub: 'Needs you to be signed in with GitHub' },
            ],
          },
          { title: 'Project analysis', sub: 'Structure, dependencies, settings and what the code does' },
          { title: 'README written by Gemini', sub: 'Shaped by your name and demo options' },
          { title: 'Live stream to the browser', sub: 'Progress messages first, then the finished README' },
          {
            label: 'Then you choose',
            fan: [
              { title: 'Edit', sub: 'Preview, raw or split view' },
              { title: 'Export', sub: 'Copy or download README.md' },
              { title: 'Save', sub: 'Put it back on GitHub' },
            ],
          },
          { title: 'A README that is ready to publish', sub: 'And a copy kept in your history', tone: 'accent' },
        ],
      },
    },
    {
      id: 'editor',
      nav: 'The editor',
      eyebrow: 'The editor',
      title: 'A first draft you can finish in the same place.',
      paragraphs: [
        'A generated README is a starting point, so the result opens in an editor and not in a text box. You can read the rendered page, work in raw Markdown, or put the two side by side and drag the divider to give either one more room.',
        'When you are happy with it, you can copy the Markdown, download it as a file, or sign in and save it straight back into the repository it was written for.',
      ],
      points: [
        'Three views: rendered preview, raw Markdown and a split view.',
        'A draggable divider in the split view.',
        'Copy, download and save to GitHub from the same screen.',
        'A dark, responsive interface that works on phones as well as desktops.',
      ],
    },
    {
      id: 'accounts',
      nav: 'Accounts',
      eyebrow: 'Accounts and privacy',
      title: 'Your repositories, your history, your control.',
      paragraphs: [
        'Sign-in is done through GitHub. It is what lets the app list your repositories, reach the private ones and save a README back for you. Signing in is optional for public repositories.',
        'The app keeps a history of the READMEs you have generated. From the settings page you can see how much is stored, delete single items from your history, or delete all of your data permanently. You can sign out at any time and sign back in with GitHub.',
      ],
      diagram: {
        type: 'grid',
        caption: 'What a signed-in user gets.',
        columns: 4,
        items: [
          { icon: 'Github', accent: true, title: 'GitHub sign-in', text: 'No new password to remember. You sign in with the account you already use.' },
          { icon: 'Folder', title: 'Your repositories', text: 'A list of your own repositories, with private ones marked as such.' },
          { icon: 'Clock', title: 'History', text: 'Every README you generate is saved, and you can reopen it later.' },
          { icon: 'Shield', title: 'Delete your data', text: 'Remove single history items, or all of your data, from the settings page.' },
        ],
      },
    },
    {
      id: 'under-the-hood',
      nav: 'Under the hood',
      eyebrow: 'Under the hood',
      title: 'A modern front end with Python behind it.',
      paragraphs: [
        'The interface is a Next.js app written in TypeScript. The work of reading a repository and generating the README is done by Python serverless functions, which call the Google Gemini API. Everything is deployed on Vercel.',
        'Sign-in uses GitHub OAuth with signed session tokens, and the app sends progress back to the browser as events so the interface can show live progress.',
      ],
      diagram: {
        type: 'layers',
        caption: 'The parts of the system, from the user down to the services it relies on.',
        layers: [
          {
            label: 'Where people use it',
            parts: [
              { icon: 'Monitor', title: 'The browser', text: 'Home, generator, editor, history and settings pages' },
              { icon: 'Github', title: 'GitHub', text: 'Sign-in, repository lists and saving READMEs' },
            ],
          },
          {
            label: 'The app',
            parts: [
              { icon: 'AppWindow', title: 'Next.js front end', text: 'Pages, animations, the live editor and the account screens' },
              { icon: 'Server', accent: true, title: 'Python functions', text: 'Repository analysis, README generation, history and sign-in' },
            ],
          },
          {
            label: 'Services',
            parts: [
              { icon: 'Brain', title: 'Google Gemini', text: 'Writes the README text' },
              { icon: 'Database', title: 'Saved history', text: 'Keeps past READMEs per user' },
              { icon: 'Cloud', title: 'Vercel', text: 'Hosts the app and the functions' },
            ],
          },
        ],
      },
      stack: [
        { group: 'Front end', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Radix UI'] },
        { group: 'Back end', items: ['Python', 'Serverless functions', 'Next.js API routes'] },
        { group: 'AI', items: ['Google Gemini API'] },
        { group: 'Auth and data', items: ['GitHub OAuth', 'JWT sessions', 'Saved user history'] },
        { group: 'Content', items: ['Markdown', 'react-markdown', 'highlight.js'] },
        { group: 'Hosting and insight', items: ['Vercel', 'Google Analytics', 'Dynamic sitemap'] },
      ],
    },
    {
      id: 'building',
      nav: 'Building it',
      eyebrow: 'Building it',
      title: 'What the commit history shows.',
      paragraphs: [
        'The repository holds 421 commits between June 2025 and January 2026. A lot of that work was not about adding features at all but about making the product feel right and honest.',
      ],
      points: [
        'A sign-in system rebuilt around GitHub OAuth, with fixes so that signing in works on more than one device.',
        'Private repository support, including the streaming path.',
        'Fixes to history saving, so that a README is no longer saved twice and old entries open correctly.',
        'A clear error message instead of a made-up fallback README when something goes wrong.',
        'Work on mobile layouts, the navigation bar animation and the profile menu.',
        'A cleanup that removed dozens of unused files and unfinished components.',
        'Per-page metadata, structured data, a dynamic sitemap and Google Analytics.',
        'Removal of claims on the site that could not be backed up, replaced with honest wording.',
      ],
      stats: [
        { value: '421', label: 'Commits in the public repository' },
        { value: '7', label: 'Months of visible work, June 2025 to January 2026' },
      ],
      note: 'Both figures come from the project’s public commit history.',
    },
    {
      id: 'status',
      nav: 'Status',
      eyebrow: 'Status',
      title: 'Where it stands.',
      paragraphs: [
        'Readme Architect AI is live at readmearchitect.vercel.app, and the code is public on GitHub.',
        'The quality of a generated README depends on the repository: a project with clear code and a clean structure gives the app more to work with. Treat the result as a strong first draft that you read and edit, not as a final document.',
      ],
      points: [
        'Sign-in and saving to a repository work through GitHub only.',
        'The README text is written by an AI model, so it should always be read before publishing.',
      ],
    },
  ],
};

export default readmeArchitectAi;
