import type { CaseStudy } from './types';

/*
 * Buddy. Copy rules from the project's sources (README, build guide, code and
 * commit history): it is a free, MIT-licensed Android app, built in April 2026,
 * with no analytics and no servers of its own. No user numbers are stated, so
 * none are given.
 */
const buddy: CaseStudy = {
  seoTitle: 'Buddy - Android AI Text Assistant Case Study',
  seoDescription:
    'Buddy is an Android app that rewrites your text inside any app. Type a trigger like /fix or /formal at the end of a message and AI replaces it instantly.',
  keywords: [
    'Android AI text assistant',
    'Android accessibility service',
    'AI writing assistant',
    'text rewriting app',
    'Gemini API',
    'Groq API',
    'OpenAI compatible API',
    'Kotlin',
    'Jetpack Compose',
    'Chaquopy',
    'Python on Android',
    'AES-256-GCM',
    'Android Keystore',
    'privacy first',
    'open source Android app',
  ],
  year: '2026',
  accent: '#3ddc84',
  tagline: 'Type a trigger at the end of your text, in any app, and AI rewrites it in place.',
  summary:
    'Buddy is an AI text assistant for Android. It runs quietly in the background and works inside any app. Type a trigger such as /fix, /formal or /reply at the end of what you wrote, and Buddy replaces your text with the AI result right in the same text field. There is no copy and paste and no switching apps. You bring your own API key, and your text goes straight from your phone to the AI provider you chose.',
  facts: [
    { label: 'Type', value: 'Android app' },
    { label: 'Year', value: '2026' },
    { label: 'Status', value: 'Released, v1.4' },
    { label: 'Source', value: 'Open source, MIT' },
  ],
  sections: [
    {
      id: 'story',
      nav: 'The story',
      eyebrow: 'The story',
      title: 'From a text field to a keyboard upgrade in two weeks.',
      paragraphs: [
        'Using AI to polish a message usually means leaving the app you are in, opening a chatbot, pasting your text, waiting, copying the answer and pasting it back. Buddy is built around removing that detour. It moves the AI to where the text already is, so that a short word typed after your sentence is all it takes.',
        'The project was built in April 2026. Its first commit is dated 3 April, with a public README, screenshots and an MIT licence in the first few days. Over the next two weeks it grew from a single page of features into four feature releases. Version 1.1 added a history tab, static text replacers, an update reminder and a quick switch for banking apps. Version 1.2 added usage analytics per key and a new commands editor. Version 1.3 added Groq as a first-class provider. Version 1.4, on 18 April, added a creativity slider and redesigned the Keys and Commands screens.',
      ],
      points: [
        '3 April: first commit, screenshots and README.',
        '6 April: custom and built-in commands become editable, language preservation and model defaults improve.',
        '7 to 10 April: history, text replacers, update reminder, banking app toggle and API usage tracking.',
        '14 April: Groq support, with a refreshed Settings and Keys UI.',
        '18 April: AI temperature control, a usage dashboard and a redesigned Commands screen.',
      ],
    },
    {
      id: 'problem',
      nav: 'The problem',
      eyebrow: 'The problem',
      title: 'Good writing help should not cost you a context switch.',
      paragraphs: [
        'Most AI writing tools live in their own app or their own keyboard. To use them you copy your text out, wait, and paste it back. For a quick WhatsApp reply or a rushed email, that is often more effort than just sending it as it is.',
        'Buddy asks what the smallest possible version of an AI writing assistant would look like. The answer is no screen of its own while you work: the assistant should appear only when you ask for it, in whatever app you are already typing in.',
      ],
      points: [
        'Work in every app, not only in one keyboard or one editor.',
        'Be as quick as typing a word, with no copy and paste.',
        'Let people choose their own AI provider and keep their own keys.',
        'Keep private text private: no accounts, no servers in the middle.',
        'Stay out of the way until a trigger is typed.',
      ],
    },
    {
      id: 'how-it-works',
      nav: 'How it works',
      eyebrow: 'How it works',
      title: 'One trigger, five steps.',
      paragraphs: [
        'Buddy runs as an Android Accessibility Service, which lets it see text changes in the focused text field. Everything below happens in a couple of seconds, without leaving the app you are typing in.',
      ],
      diagram: {
        type: 'timeline',
        caption: 'The five steps from typing a trigger to getting the rewritten text back in the same field.',
        steps: [
          { icon: 'Keyboard', phase: 'Type', title: 'Write, then add a trigger', text: 'Write your text in any app and finish it with a trigger such as /fix or /formal.' },
          { icon: 'Eye', phase: 'Detect', title: 'Buddy notices the trigger', text: 'The background service sees that your text ends with a known trigger and takes the text that came before it.' },
          { icon: 'Sparkles', phase: 'Wait', title: 'A spinner in the field', text: 'A small animated spinner appears in the text field itself, so you know something is happening.' },
          { icon: 'Cloud', phase: 'Rewrite', title: 'Your AI provider answers', text: 'The text goes straight to the provider you set up. If one key is busy or invalid, Buddy tries the next one.' },
          { icon: 'Zap', phase: 'Replace', title: 'Text swapped in place', text: 'Your text is replaced with the result and the phone gives a small vibration. If every key fails, your original text is put back and an error message appears.' },
        ],
      },
    },
    {
      id: 'capabilities',
      nav: 'Capabilities',
      eyebrow: 'Capabilities',
      title: 'What Buddy can do.',
      diagram: {
        type: 'grid',
        caption: 'Nine things Buddy can do.',
        items: [
          { icon: 'Zap', accent: true, title: 'Rewrites text in any app', text: 'Works in messaging, email, notes and social apps. Type a trigger at the end and the text is replaced where it stands.' },
          { icon: 'ListChecks', accent: true, title: 'Ten built-in commands', text: 'Fix grammar, formal, casual, improve, shorten, expand, add emoji, write a reply, translate and undo.' },
          { icon: 'Languages', accent: true, title: 'Translates to any language', text: 'Add a language code to /translate to switch language. Typing in a Latin-letter form of a language keeps that form.' },
          { icon: 'PenTool', accent: true, title: 'Custom commands', text: 'Create your own trigger with your own instruction, such as a tweet, a code review comment or a cold email. Built-in ones can be edited too.' },
          { icon: 'StickyNote', title: 'Text replacers', text: 'A trigger can also expand to fixed text, such as an address, with no AI call and no waiting.' },
          { icon: 'Layers', title: 'Three kinds of provider', text: 'Google Gemini, Groq, or any OpenAI-compatible endpoint, including local models.' },
          { icon: 'KeyRound', title: 'Several keys, rotated', text: 'Add more than one key and Buddy rotates through them, skipping busy or invalid ones.' },
          { icon: 'Clock', title: 'History and undo', text: 'A local history lists past results to copy or clear, and /undo restores the text before the last replacement.' },
          { icon: 'ChartLine', title: 'Usage insight', text: 'A dashboard shows seven days of requests, your most used command and a per-key view of requests and errors.' },
        ],
      },
    },
    {
      id: 'commands',
      nav: 'Commands',
      eyebrow: 'Commands',
      title: 'A small set of words, a lot of writing help.',
      paragraphs: [
        'The built-in triggers cover everyday writing: fixing mistakes, changing tone and changing length. The trigger starts with a symbol, a slash by default, and that symbol can be changed in Settings. Custom commands work in the same way, which means anyone can turn a favourite prompt into a short shortcut.',
      ],
      diagram: {
        type: 'grid',
        caption: 'The ten built-in commands.',
        columns: 4,
        items: [
          { icon: 'PenTool', title: '/fix', text: 'Corrects grammar and spelling.' },
          { icon: 'Presentation', title: '/formal', text: 'Rewrites in a professional tone.' },
          { icon: 'MessageSquare', title: '/casual', text: 'Makes it friendly and relaxed.' },
          { icon: 'Sparkles', title: '/improve', text: 'Polishes clarity and readability.' },
          { icon: 'Scissors', title: '/shorten', text: 'Cuts it down to the point.' },
          { icon: 'Plus', title: '/expand', text: 'Adds detail and explanation.' },
          { icon: 'Palette', title: '/emoji', text: 'Adds fitting emojis.' },
          { icon: 'Send', title: '/reply', text: 'Writes a reply to the message.' },
          { icon: 'Languages', title: '/translate', text: 'Translates to the language you name.' },
          { icon: 'Repeat', title: '/undo', text: 'Brings back the text before the last replacement.' },
        ],
      },
    },
    {
      id: 'providers',
      nav: 'AI providers',
      eyebrow: 'Bring your own AI',
      title: 'Your key, your provider, your choice.',
      paragraphs: [
        'Buddy has no AI of its own and no backend. You pick a provider, add a key and choose a model. Gemini is the default, with a free tier available, and Groq and any OpenAI-compatible endpoint are supported. That covers hosted services as well as models running on your own machine.',
        'When several keys are added, requests are spread across them. A key that is rate limited is skipped and tried again after a cooldown, and a key that is invalid is marked so it is not wasted on later calls.',
      ],
      diagram: {
        type: 'flow',
        caption: 'How a request finds a working key, and what happens if none works.',
        rows: [
          { title: 'Your text and trigger', sub: 'Sent with the instruction for that command' },
          { title: 'Next key in rotation', sub: 'Keys are used in turn to spread the load' },
          {
            label: 'Provider',
            fan: [
              { title: 'Gemini', sub: 'The default' },
              { title: 'Groq', sub: 'Open models, fast' },
              { title: 'Custom', sub: 'Any OpenAI-compatible endpoint' },
            ],
          },
          {
            label: 'Result',
            fan: [
              { title: 'Busy or invalid key', sub: 'Skipped, next key is tried' },
              { title: 'Success', sub: 'Text replaced in the field', tone: 'accent' },
            ],
          },
          { title: 'Every key failed', sub: 'Your original text is restored and an error is shown' },
        ],
      },
    },
    {
      id: 'privacy',
      nav: 'Privacy',
      eyebrow: 'Privacy by design',
      title: 'Built so your text stays yours.',
      paragraphs: [
        'An app that can see what you type has to earn trust. Buddy keeps the list of things it does short and states clearly what it does not do.',
      ],
      diagram: {
        type: 'grid',
        caption: 'The privacy choices built into Buddy.',
        columns: 4,
        items: [
          { icon: 'Server', accent: true, title: 'No servers in the middle', text: 'Buddy has no backend. Text goes from your phone straight to the provider you set up.' },
          { icon: 'EyeOff', title: 'No tracking', text: 'No analytics, no telemetry, no ads and no account or sign-up.' },
          { icon: 'KeyRound', accent: true, title: 'Keys stored encrypted', text: 'Your API keys are encrypted on the device with AES-256-GCM, backed by the Android Keystore.' },
          { icon: 'Hand', title: 'Only on a trigger', text: 'The service acts when you type a trigger. It is not a keylogger, and text only leaves the device when you ask for an AI command.' },
          { icon: 'Lock', accent: true, title: 'Password fields blocked', text: 'Buddy never reads or changes a password field.' },
          { icon: 'Clipboard', title: 'Careful with the clipboard', text: 'The clipboard is only a fallback way to insert text, and the original clipboard content is put back.' },
          { icon: 'LogOut', title: 'Quick off switch', text: 'A one-tap shortcut on the dashboard turns Buddy off before you open a banking app.' },
          { icon: 'Github', title: 'Open source', text: 'The full code is public under the MIT licence, so anyone can check it.' },
        ],
      },
      note: 'A request to a provider is still sent to that provider, under that provider’s own rules. Local models are an option for people who want text to stay on their own network.',
    },
    {
      id: 'architecture',
      nav: 'Architecture',
      eyebrow: 'Under the hood',
      title: 'Kotlin on the outside, Python for the AI calls.',
      paragraphs: [
        'Buddy is one app with two languages. Kotlin handles the Android side: the accessibility service, the screens, the key and command storage, history and usage. The AI requests themselves are written in Python, which runs inside the app through Chaquopy, so there is nothing else to install and no separate server.',
        'One build, one install, nothing running anywhere else. That is also why the app is about 20 MB: it carries its own Python runtime.',
      ],
      diagram: {
        type: 'layers',
        caption: 'The layers of Buddy, from what the user sees down to the AI providers it talks to.',
        layers: [
          {
            label: 'What you see',
            parts: [
              { icon: 'AppWindow', title: 'Any app', text: 'The text field you are typing in' },
              { icon: 'LayoutDashboard', title: 'Buddy screens', text: 'Dashboard, Keys, Commands, History and Settings' },
            ],
          },
          {
            label: 'Android side (Kotlin)',
            parts: [
              { icon: 'Eye', accent: true, title: 'Accessibility service', text: 'Spots triggers and swaps in the result' },
              { icon: 'KeyRound', title: 'Key manager', text: 'Encrypted keys and rotation' },
              { icon: 'ListChecks', title: 'Commands, history, usage', text: 'Built-in and custom triggers, past results, request counts' },
            ],
          },
          {
            label: 'AI calls (Python)',
            parts: [
              { icon: 'Cpu', title: 'Embedded Python', text: 'Runs inside the app through Chaquopy' },
              { icon: 'Cloud', accent: true, title: 'Provider clients', text: 'One for Gemini, one for Groq, one for OpenAI-compatible endpoints' },
            ],
          },
        ],
      },
      stack: [
        { group: 'App', items: ['Kotlin', 'Jetpack Compose', 'Material Design 3', 'Coroutines'] },
        { group: 'AI calls', items: ['Python 3.12', 'Chaquopy'] },
        { group: 'Platform', items: ['Android Accessibility Service', 'Android Keystore', 'Encrypted preferences'] },
        { group: 'Security', items: ['AES-256-GCM'] },
        { group: 'AI providers', items: ['Google Gemini', 'Groq', 'OpenAI-compatible endpoints'] },
        { group: 'Build', items: ['Gradle Kotlin DSL'] },
      ],
      note: 'Built as a native Android project, with Android 6.0 (API 23) as the minimum and Android 15 (API 35) as the target.',
    },
    {
      id: 'results',
      nav: 'By the numbers',
      eyebrow: 'By the numbers',
      title: 'Small, quick to set up, widely supported.',
      stats: [
        { value: 'v1.4', label: 'Latest release, after four updates in about two weeks (v1.1 to v1.4)' },
        { value: '~20.4 MB', label: 'APK size, including its own Python runtime' },
        { value: '10', label: 'Built-in commands, plus any custom ones you create' },
        { value: '3', label: 'Kinds of AI provider: Gemini, Groq and OpenAI-compatible' },
      ],
      note: 'Figures come from the project’s README and release notes. They describe the app itself, not its usage.',
    },
    {
      id: 'status',
      nav: 'Status',
      eyebrow: 'Status',
      title: 'Where it stands, and what it cannot do.',
      paragraphs: [
        'Buddy is distributed as an Android APK, with its source public under the MIT licence. It needs Android 6.0 or newer and an internet connection to reach your AI provider, unless you use a local model.',
        'It has known limits, mostly where other apps or Android itself get in the way.',
      ],
      points: [
        'Some text fields, such as a browser address bar or web views, can resist replacement, so Buddy falls back to a paste based method there.',
        'Some apps with their own text engines, such as WeChat, may block replacement completely.',
        'Banking and finance apps block apps that use Accessibility Services, which Buddy cannot get around. Use the quick off switch before opening them.',
        'Aggressive battery management on some phones can stop the background service, so a few makers need a settings change.',
        'Undo goes back one step only, and very long texts may hit a provider’s limits.',
        'The accessibility service may need to be switched on again after an app update on some devices.',
      ],
    },
  ],
};

export default buddy;
