import type { CaseStudy } from './types';

/*
 * Edge Drop. Copy rules from the project's own sources (README, privacy
 * policy, changelog data, git history and the maker's launch copy): it is a
 * free, open-source Windows app, so every number here is a stated feature
 * limit or a count from the repository. No download, rating or user counts
 * are quoted because the sources do not give stable figures for them.
 */
const edgeDrop: CaseStudy = {
  seoTitle: 'Edge Drop - Windows Clipboard App Case Study',
  seoDescription:
    'Edge Drop is a free Windows clipboard shelf that waits on the edge of your screen. Point at the edge, then click or drag anything you copied into any app.',
  keywords: [
    'clipboard manager',
    'Windows clipboard history',
    'desktop app',
    'Electron app',
    'React',
    'TypeScript',
    'Zustand',
    'Framer Motion',
    'drag and drop',
    'Microsoft Store app',
    'open source',
    'Windows 11 productivity',
    'screen edge shelf',
    'local first',
    'multi-language app',
    'Edge Drop',
  ],
  year: '2026',
  accent: '#6f8dff',
  tagline: 'A clipboard shelf that waits on the edge of your screen.',
  summary:
    'Edge Drop is a free Windows app that keeps everything you copy on a shelf at the edge of your screen. Move the pointer to the edge and the shelf springs open. Click a card to paste it into the app you are in, or drag it into any window. It holds text, links, images, files, colours and more, keeps your history on your own PC, and is open source.',
  facts: [
    { label: 'Type', value: 'Desktop app' },
    { label: 'Year', value: '2026' },
    { label: 'Status', value: 'Released, in active development' },
    { label: 'Platform', value: 'Windows 10 and 11' },
  ],
  video: {
    heading: 'The whole app in one minute.',
    title: 'Edge Drop tour: the whole app in one minute',
    caption:
      'A guided tour of Edge Drop 0.4.0: the shelf on the screen edge, clipboard history, dragging in and out, stacks, full-size previews, notes and search, and choosing which edge it lives on.',
    length: '1:00',
    isoDuration: 'PT1M',
    uploadDate: '2026-10-31',
    chapters: [
      { at: 4, label: 'Welcome to Edge Drop' },
      { at: 10, label: 'Clipboard history' },
      { at: 18, label: 'Drag onto the shelf' },
      { at: 28, label: 'Drag out of the shelf' },
      { at: 32, label: 'Stacks' },
      { at: 38, label: 'Full-size preview' },
      { at: 44, label: 'Notes and search' },
      { at: 52, label: 'Choose your edge' },
    ],
  },
  sections: [
    {
      id: 'story',
      nav: 'The story',
      eyebrow: 'The story',
      title: 'It began with a clipboard that kept getting in the way.',
      paragraphs: [
        'Getting back something you copied earlier usually means stopping what you are doing. You open the Windows clipboard history, arrow through a list, or dig into a tray menu, and then you do it again for the next item. Edge Drop starts from one question: what if the clipboard history sat on the edge of the screen instead, out of the way until you reach for it?',
        'The reason is simple: a dislike of modal clipboards, the kind you have to open, search and close every time.',
        'The first commit is dated 30 June 2026, and the first tagged release, v0.1.0, followed on 10 July. Within weeks it could paste with a click, drag items out to other apps, work across several monitors and keep its history encrypted. It got a Microsoft Store edition, a welcome tutorial and a translation into 30 languages by early August. A top dock arrived in September, and version 0.4.0 in late October added a redesigned drag and drop, right-click menus and notes, a welcome tour, and a 31st language.',
      ],
      diagram: {
        type: 'timeline',
        caption: 'Edge Drop from the first commit in June 2026 to the work on the main branch in November.',
        steps: [
          { icon: 'Rocket', phase: 'June and July', title: 'A first working shelf', text: 'First commit on 30 June. By v0.1.0 on 10 July the shelf opened from the edge, and soon after you could paste with a click and pick which screen edge and monitor to use.' },
          { icon: 'Languages', phase: 'July and August', title: 'Drag out, encrypt, translate', text: 'Native drag-out to other apps, encrypted history, a Microsoft Store build next to the GitHub installer, and a full translation into 30 languages.' },
          { icon: 'PanelTop', phase: 'September', title: 'The top dock and search', text: 'The shelf could now also open from the top of the screen as a horizontal bar. Search, a Colors filter and a redesigned settings screen followed.' },
          { icon: 'Sparkles', phase: 'October', title: 'Version 0.4.0', text: 'A welcome tour played by the real app, a right-click menu and notes, a redesigned drag and drop, offline link cards, a new sound set and 31 languages.' },
          { icon: 'ListChecks', phase: 'November', title: 'Selecting several cards', text: 'Work on the main branch after 0.4.0 added selecting several text cards and pasting them at once, plus refinements to corners and edge curves.' },
        ],
      },
      note: 'Dates come from the project’s git history and release tags. In total the repository has 17 tagged releases, from v0.1.0 to v0.4.0.',
    },
    {
      id: 'problem',
      nav: 'The problem',
      eyebrow: 'The problem',
      title: 'Copying is quick. Getting it back is not.',
      paragraphs: [
        'People move screenshots, snippets, file paths, links and assets between many windows all day. The built-in options ask you to switch context to retrieve any of it: open a panel, step through a list, paste, then repeat.',
        'Edge Drop is built around the idea that the history should be there when you reach for it and invisible when you do not. That sets a few requirements.',
      ],
      points: [
        'Open from a gesture you already make: moving the pointer to the edge, not a shortcut or a tray click.',
        'Stay out of the way: no stolen keyboard focus, and quiet during games, videos and presentations.',
        'Work with real files and images, not just text, and drop them into other apps the way those apps expect.',
        'Keep your clipboard private: local only, no account and no cloud.',
        'Be quick to open and pleasant to use all day.',
      ],
    },
    {
      id: 'how-it-works',
      nav: 'How it works',
      eyebrow: 'How it works',
      title: 'Copy, point at the edge, click or drag.',
      paragraphs: [
        'There is nothing to learn to start. You copy as usual, and the shelf collects what you copy. The rest is the pointer.',
      ],
      diagram: {
        type: 'timeline',
        caption: 'The steps from copying something to using it again in another app.',
        steps: [
          { icon: 'Clipboard', phase: 'Copy', title: 'Copy anything', text: 'Text, links, images, screenshots and files land on the shelf as you copy them. Copying the same thing again moves it to the top with a count.' },
          { icon: 'MousePointer2', phase: 'Open', title: 'Point at the edge', text: 'Move the pointer to the edge of the screen and the shelf springs open. Leave, and it closes again. Alt + C toggles it too.' },
          { icon: 'Search', phase: 'Find', title: 'Search and filter', text: 'Search across text, file names, link titles and notes, or filter by type, including a tab just for colours.' },
          { icon: 'Hand', phase: 'Use', title: 'Click to paste', text: 'Click a card and it pastes straight into the app you are in. The shelf never takes keyboard focus from it.' },
          { icon: 'Move', phase: 'Use', title: 'Or drag it anywhere', text: 'Drag a card into any window. Files go as the originals, images as image files, and text and links as text files.' },
          { icon: 'Archive', phase: 'Keep', title: 'Pin, note, clean up', text: 'Pin the cards you need, add a short note, and let old items clear themselves on a schedule you choose.' },
        ],
      },
    },
    {
      id: 'experience',
      nav: 'The experience',
      eyebrow: 'The experience',
      title: 'Drag in, drag out.',
      paragraphs: [
        'Dragging works in both directions. Drop a file, folder, link, text or web image onto the screen edge and the shelf opens into a drop zone as your drag arrives. Later, drag any card back out into the app that needs it.',
        'Cards can also be grouped. Drop one card onto another to make a stack, and pull a single item out when you need it alone.',
      ],
      diagram: {
        type: 'loop',
        caption: 'The everyday loop of using Edge Drop: copy, retrieve, use, and back to work.',
        returnLabel: 'and back to what you were doing',
        steps: [
          { icon: 'Clipboard', title: 'Copy', text: 'Copy as you always do. The item appears on the shelf.' },
          { icon: 'MousePointer2', title: 'Reach', text: 'Move to the edge. The shelf opens with a spring.' },
          { icon: 'Hand', accent: true, title: 'Pick', text: 'Click a card to paste, or drag it to where it should go.' },
          { icon: 'Zap', title: 'Close', text: 'Move away and the shelf folds back into the edge.' },
        ],
        branches: [
          { icon: 'Upload', title: 'Dragging something in?', text: 'The shelf opens into a drop zone as your drag reaches the edge.' },
          { icon: 'Layers', title: 'Several files or images?', text: 'Drop cards together to make a stack and pull items out later.' },
        ],
      },
    },
    {
      id: 'capabilities',
      nav: 'Capabilities',
      eyebrow: 'Capabilities',
      title: 'What Edge Drop can do.',
      diagram: {
        type: 'grid',
        caption: 'Nine things Edge Drop can do.',
        items: [
          { icon: 'Clipboard', accent: true, title: 'Keeps what you copy', text: 'Text and rich text, links, images and screenshots, files and folders, colour codes as swatches, spreadsheet cells and code with syntax highlighting.' },
          { icon: 'Folder', accent: true, title: 'Handles any file, any size', text: 'File cards point to the originals, so a very large video is captured as instantly as a line of text.' },
          { icon: 'Move', accent: true, title: 'Drag in and drag out', text: 'Drop files, folders, links, text and web images onto the shelf, and drag any card out into any app.' },
          { icon: 'Layers', accent: true, title: 'Stacks', text: 'Group up to 10 files or images into one card, open it for a full-size preview and split items back out.' },
          { icon: 'Search', accent: true, title: 'Search and filters', text: 'Find items by text, file name, link title or note, and filter by type, including a Colors tab.' },
          { icon: 'StickyNote', accent: true, title: 'Notes and pins', text: 'Add a short note from the right-click menu and pin cards to the top. Cards with notes are never auto-deleted or cleared.' },
          { icon: 'Link', accent: true, title: 'Link cards that work offline', text: 'Links show the site and the kind of page, such as an issue, with a readable title, for over 400 sites, without fetching anything.' },
          { icon: 'Monitor', accent: true, title: 'Left, right or top', text: 'Dock the shelf on any of three edges of any display, and it remembers which display you chose.' },
          { icon: 'Languages', accent: true, title: '31 languages', text: 'Every string is translated, with correct plural forms and right-to-left layouts for Arabic, Hebrew and Persian.' },
        ],
      },
    },
    {
      id: 'design',
      nav: 'Feel and control',
      eyebrow: 'Feel and control',
      title: 'Quiet by default, adjustable when you want.',
      paragraphs: [
        'A tool that lives on the edge of the screen has to feel light. The shelf opens and closes with a spring, content fades in behind the shape, and a small indicator grows out of the edge when something is copied. Interface sounds are soft and can be turned off.',
        'It also stays out of the way. It does not take keyboard focus, so pasting works in the app you are in, and it stays hidden in fullscreen games, videos and presentations. Capture pauses while the PC sleeps or is locked.',
      ],
      diagram: {
        type: 'grid',
        caption: 'Settings and behaviours that let people tune the shelf.',
        columns: 3,
        items: [
          { icon: 'Settings', title: 'Position', text: 'Choose the edge and display, the size and position of the trigger zone, and the height of the shelf.' },
          { icon: 'Timer', title: 'Open delay', text: 'Make the edge wait a moment before opening if instant hover feels too eager. Hover opening can also be turned off.' },
          { icon: 'Keyboard', title: 'A shortcut too', text: 'Alt + C toggles the shelf, and the key combination can be changed in Settings.' },
          { icon: 'Palette', title: 'Appearance', text: 'Three text sizes, four copy indicator styles and subtle sound effects you can switch off.' },
          { icon: 'Archive', title: 'History length', text: 'Keep 100 to 1000 items, with 250 as the default.' },
          { icon: 'BookOpen', title: 'Welcome tour', text: 'Eight short steps, played by the real app in your language, replayable from the tray.' },
        ],
      },
    },
    {
      id: 'privacy',
      nav: 'Privacy',
      eyebrow: 'Privacy by design',
      title: 'Your clipboard stays on your PC.',
      paragraphs: [
        'Edge Drop handles everything you copy, so it is built to keep that on your own computer. There is no account, no cloud sync and no telemetry or analytics.',
      ],
      diagram: {
        type: 'grid',
        caption: 'The privacy controls built into Edge Drop.',
        columns: 4,
        items: [
          { icon: 'HardDrive', accent: true, title: 'Local only', text: 'History is stored on your computer. Nothing is sent to a server.' },
          { icon: 'Lock', title: 'Encrypted at rest', text: 'History is encrypted with Windows’ own data protection and is not rewritten as plain text.' },
          { icon: 'EyeOff', title: 'Respects private copies', text: 'Content that the source app marks as not for clipboard history, like many password managers do, is skipped.' },
          { icon: 'CirclePause', title: 'Incognito', text: 'Pause capture with one click, from Settings or the tray.' },
          { icon: 'Clock', title: 'Auto-delete', text: 'Remove items after 1 hour, 6 hours, 24 hours or 7 days, or never.' },
          { icon: 'Scissors', title: 'Clear what you choose', text: 'Clear the last hour, 6 hours, 24 hours or everything, for just the type or search you are looking at.' },
          { icon: 'ShieldCheck', title: 'Safe saving', text: 'History that cannot be read is set aside and merged back later, never overwritten.' },
          { icon: 'Wifi', title: 'Small network use', text: 'Only update checks in the installer edition, web images you drag in, and links you choose to open.' },
        ],
      },
      note: 'The Microsoft Store edition makes no outbound network requests of its own, according to the project’s privacy policy.',
    },
    {
      id: 'under-the-hood',
      nav: 'Under the hood',
      eyebrow: 'Under the hood',
      title: 'Three layers, one typed bridge.',
      paragraphs: [
        'Edge Drop is an Electron app built in three isolated layers. The part that talks to Windows is kept apart from the interface, and the two meet only through a typed bridge, so each side can only ask for what the other has agreed to give.',
        'The interface uses sandboxed renderers and a content security policy that stops it making network requests. Links open only in your default browser. These choices follow from the privacy goal above.',
      ],
      diagram: {
        type: 'layers',
        caption: 'The three layers of Edge Drop and what each is responsible for.',
        layers: [
          {
            label: 'Interface',
            parts: [
              { icon: 'AppWindow', accent: true, title: 'The shelf', text: 'Cards, stacks, search, filters and the drop zone' },
              { icon: 'Settings', title: 'Settings and preview', text: 'Grouped settings, full-size preview and the card menu' },
              { icon: 'BookOpen', title: 'Welcome tour', text: 'Played by the real app, in your language' },
            ],
          },
          {
            label: 'Typed bridge',
            parts: [
              { icon: 'Link', accent: true, title: 'One typed API', text: 'Every channel and payload is typed and shared by both sides' },
              { icon: 'ShieldCheck', title: 'Isolation', text: 'Sandboxed renderers with no direct access to the system' },
            ],
          },
          {
            label: 'Windows side',
            parts: [
              { icon: 'Clipboard', title: 'Clipboard watcher', text: 'Notices what you copy and reads it natively' },
              { icon: 'Database', title: 'Encrypted history', text: 'Saved on your PC with atomic, safe writes' },
              { icon: 'Monitor', title: 'Edge, tray and updates', text: 'Edge window, native drag-out, tray, launch at login and updates' },
            ],
          },
        ],
      },
      stack: [
        { group: 'App shell', items: ['Electron', 'electron-vite', 'electron-builder'] },
        { group: 'Interface', items: ['React', 'TypeScript', 'Zustand', 'Framer Motion'] },
        { group: 'Windows integration', items: ['Native clipboard access (koffi)', 'DPAPI encryption', 'Typed IPC'] },
        { group: 'Quality', items: ['Vitest', 'TypeScript type-checking'] },
        { group: 'Delivery', items: ['Microsoft Store package', 'Windows installer', 'GitHub releases'] },
      ],
    },
    {
      id: 'release',
      nav: 'Getting it',
      eyebrow: 'Getting it',
      title: 'Two editions of the same app.',
      paragraphs: [
        'Edge Drop runs on 64-bit Windows 10 and 11, and it is free and open source under the Apache 2.0 licence. It comes in two editions that differ only in how they install and update.',
        'The Microsoft Store edition updates through the Store and installs and uninstalls in one click. The Windows installer from GitHub releases installs for your account and has its own update setting: automatic, notify me or off. That installer is not code-signed yet, so Windows SmartScreen may warn the first time it runs.',
      ],
      points: [
        'Optional support through Ko-fi and a UPI page for India, listed in the project README.',
        'Edge Drop is an independent project. It is not affiliated with Microsoft or the Microsoft Edge browser.',
      ],
    },
    {
      id: 'status',
      nav: 'Status',
      eyebrow: 'Status',
      title: 'Where it stands.',
      paragraphs: [
        'Edge Drop is released and still being developed. The latest tagged version is 0.4.0, and the main branch has newer work on selecting several cards at once. The code is public on GitHub, and a welcome tour, a changelog on the website and issue templates are there for people who try it.',
      ],
      points: [
        'Windows 10 and 11 only, 64-bit.',
        'Not code-signed in the GitHub installer edition yet, so SmartScreen may show a warning.',
        'History lives on one PC only: there is no sync between computers, by design.',
        'Content marked private by its source app is skipped, so an item you expected may not appear.',
      ],
    },
  ],
};

export default edgeDrop;
