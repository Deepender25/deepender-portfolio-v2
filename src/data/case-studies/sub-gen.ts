import type { CaseStudy } from './types';

/*
 * Sub-Gen. Copy rules from the repository (code, commit history, plan file):
 * it is a local tool with no deployment, no README and no published numbers.
 * The only figures used are counts of options in the editor and dates from the
 * commit history. The Gemini client library is in the front-end dependencies,
 * but nothing in the subtitle pipeline calls it, so it is not claimed here.
 */
const subGen: CaseStudy = {
  seoTitle: 'Sub-Gen - AI Subtitle Editor Case Study',
  seoDescription:
    'Sub-Gen turns a video into word-timed subtitles with speech-to-text, handles Hindi as Hinglish, and lets you style, edit and burn them into the video.',
  keywords: [
    'AI subtitle generator',
    'automatic subtitles',
    'speech to text',
    'Hinglish subtitles',
    'Hindi to Hinglish',
    'word-level timestamps',
    'subtitle editor',
    'burned-in captions',
    'Whisper',
    'FFmpeg',
    'Flask',
    'React',
    'TypeScript',
    'Python',
    'Reels and Shorts captions',
  ],
  year: '2025-2026',
  accent: '#7dd3c0',
  tagline: 'From a raw video to styled, word-timed subtitles you can edit and export.',
  summary:
    'Sub-Gen is a web tool that listens to a video and writes the subtitles for you. It times every word, so captions can pop up word by word or phrase by phrase. Hindi speech comes out as Hinglish, which is Hindi written in English letters. You then style the text, fix any mistakes on a timeline and export the finished video, an SRT file or a video with the subtitles embedded.',
  facts: [
    { label: 'Type', value: 'Web app' },
    { label: 'Year', value: '2025-2026' },
    { label: 'Status', value: 'Working tool' },
    { label: 'Source', value: 'Public' },
  ],
  sections: [
    {
      id: 'story',
      nav: 'Story',
      eyebrow: 'The story',
      title: 'From a first commit to a full subtitle editor.',
      paragraphs: [
        'Short videos are watched with the sound off as often as with it on, so captions have become part of the video itself. Writing them by hand means listening, typing and timing every line. Sub-Gen exists to take that work off the creator: upload a clip, let speech-to-text do the first draft, and spend your time on the look and the fixes.',
        'The commit history shows how it grew. The first commit landed on 27 December 2025. In the first days of January 2026 the interface was rebuilt around a video editor with a timeline, and soon after it moved to a React front end talking to a Flask backend. Over the rest of January came undo and redo, a subtitle list with editable text, word-level display, a font library, a style editor and an export dialog.',
        'Late January and early February added the parts that suit social video: an export that matches the on-screen preview, automatic detection of the video’s shape, and presets for vertical, square and landscape formats. In March 2026 the project turned to Hindi. Hindi speech is now routed to a model that writes Hinglish, and the last commits fixed how its words are split into subtitle lines.',
      ],
    },
    {
      id: 'problem',
      nav: 'The problem',
      eyebrow: 'The problem',
      title: 'Subtitles take longer than the video.',
      paragraphs: [
        'A caption has to say the right words, appear at the right moment and look good on the screen it will be watched on. Doing all three by hand is slow, and most speech-to-text tools stop after the first. They give you a text file and leave the timing, styling and export to other software.',
        'Hindi adds a second problem. Many creators write Hindi in English letters, called Hinglish, and a plain transcript in the Devanagari script is not what their audience expects to read. Sub-Gen sets out to cover the whole path in one place.',
      ],
      points: [
        'Get an accurate first draft of the subtitles from the audio.',
        'Time every word, so captions can follow speech closely.',
        'Write Hindi speech as Hinglish.',
        'Let the creator fix mistakes and change the look without leaving the page.',
        'Deliver the result in the shape the video will be posted in.',
      ],
    },
    {
      id: 'how-it-works',
      nav: 'How it works',
      eyebrow: 'How it works',
      title: 'Six steps from upload to export.',
      paragraphs: [
        'A creator only needs to upload a video, wait for the draft, then adjust and export. The tool accepts MP4, MOV, AVI and MKV files.',
      ],
      diagram: {
        type: 'timeline',
        caption: 'The six steps from uploading a video to downloading the result.',
        steps: [
          { icon: 'Upload', phase: 'Start', title: 'Upload a video', text: 'Drop a file onto the page. A preview appears, and the tool picks a matching format preset from the video’s shape.' },
          { icon: 'AudioLines', phase: 'Transcribe', title: 'Generate the subtitles', text: 'Speech-to-text writes the words and times each one. Hindi is detected and written as Hinglish.' },
          { icon: 'Pencil', phase: 'Edit', title: 'Fix the text and timing', text: 'Change any line in a list, or drag it on a timeline. Undo and redo are always available.' },
          { icon: 'Palette', phase: 'Style', title: 'Choose the look', text: 'Pick a font, size, weight, colours, background and position, and a display mode, then watch it live on the video.' },
          { icon: 'Monitor', phase: 'Preview', title: 'Check the export preview', text: 'The export dialog shows the subtitles on the video in the chosen format before anything is rendered.' },
          { icon: 'Download', phase: 'Export', title: 'Download the result', text: 'Get a video with the subtitles burned in, an SRT file, or a video with the subtitles embedded as a separate track.' },
        ],
      },
    },
    {
      id: 'capabilities',
      nav: 'Capabilities',
      eyebrow: 'Capabilities',
      title: 'What Sub-Gen can do.',
      diagram: {
        type: 'grid',
        caption: 'Eight things Sub-Gen can do.',
        items: [
          { icon: 'Captions', accent: true, title: 'Automatic subtitles', text: 'Turns the speech in a video into subtitles, with a start and end time for every word.' },
          { icon: 'Languages', accent: true, title: 'Hindi as Hinglish', text: 'When the audio is Hindi, the subtitles are written in English letters, the way many creators and viewers read it.' },
          { icon: 'Type', title: 'Three display modes', text: 'Show one word at a time, a short phrase with a chosen number of words, or a full sentence.' },
          { icon: 'Palette', title: 'A full style editor', text: 'Choose from a library of 28 fonts, then set size, weight, text colour, background colour and opacity, and where the text sits.' },
          { icon: 'Timer', title: 'Editor and timeline', text: 'A list of subtitles with their time ranges and a draggable timeline, so text and timing can both be corrected.' },
          { icon: 'Repeat', title: 'Undo and redo', text: 'Every change can be stepped back or forward, from buttons or the keyboard.' },
          { icon: 'Smartphone', title: 'Format presets', text: 'Portrait, portrait wide, square and landscape presets, chosen automatically from the video and easy to change.' },
          { icon: 'Download', accent: true, title: 'Three ways to export', text: 'Burn the subtitles into the video, save an SRT file, or embed them as a track you can switch off.' },
        ],
      },
    },
    {
      id: 'pipeline',
      nav: 'The pipeline',
      eyebrow: 'The pipeline',
      title: 'From a video to finished subtitles.',
      paragraphs: [
        'Behind the editor, a video moves through a short pipeline. The audio is transcribed, the words are grouped into subtitle lines, and the creator edits and styles them. The same edited subtitles then feed every kind of export, so what you see is what you download.',
      ],
      diagram: {
        type: 'flow',
        caption: 'How a video becomes subtitles, and how the edited subtitles become one of three exports.',
        rows: [
          { title: 'Your video', sub: 'MP4, MOV, AVI or MKV' },
          { title: 'Language check', sub: 'The spoken language is detected first' },
          {
            label: 'Chosen by language',
            fan: [
              { title: 'Hindi', sub: 'Written as Hinglish' },
              { title: 'Other languages', sub: 'Standard speech-to-text' },
            ],
          },
          { title: 'Word-timed subtitles', sub: 'Every word has a start and an end time' },
          { title: 'Edit and style', sub: 'Fix text and timing, choose the look and the format', tone: 'accent' },
          {
            label: 'Export',
            fan: [
              { title: 'Burned in', sub: 'Subtitles drawn on the video' },
              { title: 'SRT file', sub: 'Plain subtitle text with times' },
              { title: 'Embedded track', sub: 'Subtitles kept as a separate track' },
            ],
          },
        ],
      },
    },
    {
      id: 'hinglish',
      nav: 'Hinglish',
      eyebrow: 'Hindi and Hinglish',
      title: 'Subtitles in the script people actually read.',
      paragraphs: [
        'Many Hindi speakers type and read Hindi in English letters. Sub-Gen checks the language of the audio first. If it is Hindi, the video goes to a model trained to write Hindi speech as Hinglish. For any other language, it uses standard Whisper speech-to-text.',
        'Hinglish text had to be split into subtitle lines with care so that captions are short, readable and in step with the voice. The last commits in the history, in March 2026, were all about getting those line breaks right.',
      ],
    },
    {
      id: 'editor',
      nav: 'The editor',
      eyebrow: 'The editor',
      title: 'A first draft you can finish in the browser.',
      paragraphs: [
        'Speech-to-text is rarely perfect, so the editor is as important as the transcription. You can watch the video with subtitles on top, scroll a list of every line with its time range, edit text in place and drag lines on a timeline. The list follows the video as it plays.',
        'Styling is live. A change to the font, colour, size or position shows on the video at once, and the preview scales so that long lines do not overflow the frame. Choosing a format preset resets the font size and position to values that suit that shape.',
      ],
      diagram: {
        type: 'grid',
        caption: 'The numbers of choices the editor offers.',
        columns: 4,
        items: [
          { icon: 'Type', title: 'Display modes', text: 'Word, phrase or sentence' },
          { icon: 'Palette', title: 'Fonts', text: 'A library of 28, grouped as sans serif, serif, display and monospace' },
          { icon: 'Smartphone', title: 'Format presets', text: '9:16, 4:5, 1:1 and 16:9' },
          { icon: 'Film', title: 'Video formats', text: 'MP4, MOV and AVI for burned-in export' },
        ],
      },
    },
    {
      id: 'export',
      nav: 'Export',
      eyebrow: 'Export',
      title: 'Three outputs, and two places to render them.',
      paragraphs: [
        'The finished video can have the subtitles burned into the picture, so they show everywhere the video is posted. An SRT file gives you the subtitles as plain text with times, for other editors and players. A video with embedded subtitles keeps them as a separate track that a viewer can turn off.',
        'Burned-in export can run on the server, which is the recommended choice, or entirely in the browser with no upload, which suits short clips and works offline but can be slower for long videos. An export preview in the dialog shows the result in the chosen format first.',
      ],
    },
    {
      id: 'under-the-hood',
      nav: 'Under the hood',
      eyebrow: 'Under the hood',
      title: 'A React editor on a Python backend.',
      paragraphs: [
        'A React and TypeScript editor handles everything the creator sees. A Flask backend in Python accepts uploads, runs the speech-to-text and produces the exports. Video work in both the backend and the browser is done with FFmpeg.',
      ],
      diagram: {
        type: 'layers',
        caption: 'The parts of Sub-Gen, from the editor in the browser down to the models and video tools.',
        layers: [
          {
            label: 'In the browser',
            parts: [
              { icon: 'AppWindow', title: 'Editor', text: 'Upload, preview, subtitle list and timeline' },
              { icon: 'Palette', accent: true, title: 'Style editor', text: 'Fonts, colours, position and display mode' },
              { icon: 'Download', title: 'Browser export', text: 'Renders the video on the viewer’s own device' },
            ],
          },
          {
            label: 'On the server',
            parts: [
              { icon: 'Server', title: 'Flask app', text: 'Upload, process and download endpoints' },
              { icon: 'AudioLines', accent: true, title: 'Transcriber', text: 'Detects the language and writes word-timed text' },
              { icon: 'Film', title: 'Video editor', text: 'Builds SRT files and renders subtitles onto video' },
            ],
          },
          {
            label: 'Foundations',
            parts: [
              { icon: 'Brain', title: 'Speech models', text: 'Whisper, and a Hindi-to-Hinglish variant' },
              { icon: 'Clapperboard', title: 'FFmpeg', text: 'Reads, converts and renders video' },
            ],
          },
        ],
      },
      stack: [
        { group: 'Front end', items: ['React', 'TypeScript', 'Vite'] },
        { group: 'Back end', items: ['Python', 'Flask'] },
        { group: 'Speech to text', items: ['OpenAI Whisper', 'Whisper Hindi to Hinglish model', 'PyTorch', 'Hugging Face Transformers'] },
        { group: 'Video', items: ['FFmpeg', 'FFmpeg in the browser (WebAssembly)'] },
      ],
    },
    {
      id: 'status',
      nav: 'Status',
      eyebrow: 'Status',
      title: 'Where it stands.',
      paragraphs: [
        'Sub-Gen is a working tool that runs on your own computer: a Flask server and a React front end, started together with one script. The code is public on GitHub. It is not deployed as a hosted service.',
        'The project was written in about three months, from December 2025 to March 2026.',
      ],
      points: [
        'It runs locally and needs Python, Node.js and FFmpeg installed.',
        'Speech-to-text models run on the machine, so long videos can take a while.',
        'Hindi is the one language with special handling. Other languages use standard speech-to-text, and the Hinglish line splitting was still being refined in the final commits.',
        'There is no README yet, no hosted version and no automated test suite in the repository.',
      ],
    },
  ],
};

export default subGen;
