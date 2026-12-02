import type { CaseStudy } from './types';

/*
 * Video-to-Shorts. Copy rules: describes the public repository only (the
 * committed state), a web app that runs locally with no hosted version, and
 * no performance numbers, because the sources state none.
 */
const videoToShorts: CaseStudy = {
  seoTitle: 'Video-to-Shorts - AI Shorts Case Study',
  seoDescription:
    'Video-to-Shorts turns a long YouTube video into short clips. It reads the transcript, lets you review it, picks the best moments with AI and cuts the shorts.',
  keywords: [
    'video to shorts',
    'AI video clipping',
    'YouTube shorts generator',
    'long video to short clips',
    'AI clip selection',
    'video transcript analysis',
    'Hinglish titles',
    'caption editor',
    'Whisper',
    'FFmpeg',
    'yt-dlp',
    'Flask',
    'Python',
    'React',
    'TypeScript',
    'OpenRouter',
  ],
  year: '2026',
  accent: '#ff6b8a',
  tagline: 'Paste a long video. Get back short clips worth posting.',
  summary:
    'Video-to-Shorts is a web app that turns one long YouTube video into several short, standalone clips. It downloads the video, reads what is said, and shows you the transcript to check. Then an AI picks the strongest moments, can stitch moments from different parts of the video into one short, writes a title and a hook for each, and cuts the files. A built-in editor adds captions to any clip.',
  facts: [
    { label: 'Type', value: 'AI video tool' },
    { label: 'Year', value: '2026' },
    { label: 'Runs', value: 'Locally, in the browser' },
    { label: 'Source', value: 'Public on GitHub' },
  ],
  sections: [
    {
      id: 'story',
      nav: 'The story',
      eyebrow: 'The story',
      title: 'From one long recording to many short ones.',
      paragraphs: [
        'Podcasts, talks and interviews run for an hour or more, but the places people discover them are short vertical feeds. The good parts are there in the recording. Finding them means watching the whole thing, noting the moments that stand on their own, and cutting each one by hand.',
        'Video-to-Shorts was built to do that first pass automatically. The public repository starts on 23 February 2026 with a download-and-transcript stage, a review screen and an AI step that finds the clips. Over the next five weeks it grew through 18 commits.',
        'The first versions asked the AI to pick single stretches of speech. Within the first day that became compiled shorts, where moments from different parts of a video are joined into one story, up to two and a half minutes long. The interface was redesigned into a cleaner, more professional look the next day, and downloads were changed to fetch the best available quality.',
        'Captions took a different path. A first caption step was added in March and then removed, and the project switched its AI provider from Gemini to OpenRouter. A few days later it was connected to a separate subtitle generator, a React editor that now handles captions for each finished clip, including Hindi and Hinglish.',
      ],
    },
    {
      id: 'problem',
      nav: 'The problem',
      eyebrow: 'The problem',
      title: 'A good clip is more than a random slice.',
      paragraphs: [
        'Cutting a video into equal pieces is easy and gives poor results. A clip that works on its own has to make sense to a stranger, open with something that earns attention, and end on a finished thought, not in the middle of a sentence. Doing this well takes an editor’s judgement for every minute of footage.',
        'The tool tries to cover that whole chain, from getting the video to handing back files that are ready to post.',
      ],
      points: [
        'Get the video and its words without manual downloading or typing.',
        'Let a person check the transcript before any AI work starts.',
        'Choose moments that stand alone, not fragments that need context.',
        'Build a short with a hook, a middle and an ending, even when the best parts are far apart.',
        'Write a title that fits the language of the video.',
        'Produce the cut files and let the person caption them.',
      ],
    },
    {
      id: 'how-it-works',
      nav: 'How it works',
      eyebrow: 'How it works',
      title: 'Six steps from a link to finished shorts.',
      paragraphs: [
        'A person pastes a YouTube link and presses a button. The work runs in the background in two phases, with a pause in the middle so the person stays in control.',
      ],
      diagram: {
        type: 'timeline',
        caption: 'The six steps from a pasted link to finished shorts.',
        steps: [
          { icon: 'Link', phase: 'Phase one', title: 'Paste a link', text: 'The app accepts a YouTube address and starts a job. Progress is shown on screen while it works.' },
          { icon: 'Download', phase: 'Phase one', title: 'Download', text: 'The video is fetched at the best quality available, together with its captions when the video has them.' },
          { icon: 'FileText', phase: 'Phase one', title: 'Read the words', text: 'The captions are cleaned up and merged into a transcript that is easy for an AI to read.' },
          { icon: 'Eye', phase: 'Pause', title: 'Review', text: 'The video plays next to its transcript. You check it, then approve it before the AI step begins.' },
          { icon: 'Brain', phase: 'Phase two', title: 'Pick the moments', text: 'An AI reads the transcript and proposes clips with a title and a hook, built from one moment or several.' },
          { icon: 'Scissors', phase: 'Phase two', title: 'Check and cut', text: 'Each proposal is checked, then cut into its own file. Several clips are processed at the same time.', accent: true },
        ],
      },
    },
    {
      id: 'capabilities',
      nav: 'Capabilities',
      eyebrow: 'Capabilities',
      title: 'What Video-to-Shorts can do.',
      diagram: {
        type: 'grid',
        caption: 'Eight things Video-to-Shorts can do.',
        columns: 4,
        items: [
          { icon: 'Link', accent: true, title: 'Starts from a link', text: 'Paste a YouTube address. No file to download or upload first.' },
          { icon: 'Eye', accent: true, title: 'Review before AI', text: 'Watch the video and read its transcript, then approve it, so mistakes are caught early.' },
          { icon: 'Brain', accent: true, title: 'Finds standalone moments', text: 'The AI looks for parts that a stranger can follow with no context.' },
          { icon: 'Layers', accent: true, title: 'Compiled shorts', text: 'Joins moments from different parts of a video into one short with a clear story, up to two and a half minutes.' },
          { icon: 'Sparkles', title: 'Titles and hooks', text: 'Every clip gets a title and an opening hook written for scrolling viewers.' },
          { icon: 'Languages', title: 'Hindi and Hinglish', text: 'For Hindi videos the titles are written in Hinglish, the way Indian creators write them.' },
          { icon: 'Captions', title: 'Caption editor', text: 'Open any clip in a built-in editor to transcribe, style and add captions.' },
          { icon: 'Timer', title: 'Parallel cutting', text: 'Clips are cut while the AI is still finding more, so results appear one by one.' },
        ],
      },
    },
    {
      id: 'pipeline',
      nav: 'The pipeline',
      eyebrow: 'The pipeline',
      title: 'From a long video to finished shorts.',
      paragraphs: [
        'At a high level, one video goes in and several clips come out. A transcript sits at the centre. It is what the person reviews and what the AI reads, so the choice of clips is based on what is actually said.',
        'Between the AI’s proposals and the files there is a checking step. Proposals with impossible timings or a bad length are dropped, and the rest are cut.',
      ],
      diagram: {
        type: 'flow',
        caption: 'How a pasted video link becomes a set of finished short clips.',
        rows: [
          { title: 'A YouTube link', sub: 'Pasted into the web app' },
          {
            label: 'Fetched together',
            fan: [
              { title: 'The video', sub: 'Best available quality' },
              { title: 'Its captions', sub: 'When the video has them' },
            ],
          },
          { title: 'Transcript', sub: 'Cleaned and merged into readable lines' },
          { title: 'Your review', sub: 'Watch, read, then approve', tone: 'accent' },
          { title: 'AI picks the moments', sub: 'Single moments or several joined into one story, each with a title and hook' },
          { title: 'Checks', sub: 'Timings and lengths are validated before anything is cut' },
          { title: 'Cut into shorts', sub: 'One file per clip, ready to download' },
          { title: 'Optional captions', sub: 'Each clip can be opened in the caption editor', tone: 'accent' },
        ],
      },
    },
    {
      id: 'picking-clips',
      nav: 'Picking clips',
      eyebrow: 'Picking clips',
      title: 'Judging a clip like a viewer would.',
      paragraphs: [
        'The AI is asked to think about a cold viewer: someone who has never seen the video or its speaker. A clip should make sense to them straight away, give them a reason to keep watching and finish in a way that feels complete.',
        'This is why compiled shorts are the preferred shape. Opening on the strongest moment, even one from late in the video, and then jumping to the setup and the payoff gives a better short than any single stretch of footage.',
      ],
      points: [
        'Clips that rely on earlier context are left out.',
        'Clips that end mid-thought are left out.',
        'Joins between moments are meant to sound natural when heard back to back.',
        'Titles follow the language of the video, including Hinglish for Hindi.',
        'Long videos are read in parts, so a long recording can be analysed.',
      ],
    },
    {
      id: 'captions',
      nav: 'Captions',
      eyebrow: 'Captions',
      title: 'A caption editor for every clip.',
      paragraphs: [
        'Each finished clip can be opened in a separate editor built with React. It transcribes the clip, shows the words on a timeline and lets the person change how the captions look before saving them.',
        'The editor can burn captions into the video or export them as a separate subtitle file. It handles Hindi and Hinglish speech as well as English.',
      ],
    },
    {
      id: 'architecture',
      nav: 'Architecture',
      eyebrow: 'Architecture',
      title: 'A small Python server with two front ends.',
      paragraphs: [
        'A Flask server runs the jobs and holds the state of each one. A single-page interface starts jobs, shows progress, plays the review step and lists the results. The caption editor is a separate React app that the server hands out for each clip.',
      ],
      diagram: {
        type: 'layers',
        caption: 'The parts of Video-to-Shorts, from the screens people use down to the tools and services it relies on.',
        layers: [
          {
            label: 'What people use',
            parts: [
              { icon: 'AppWindow', title: 'Web interface', text: 'Paste a link, follow progress, review, download' },
              { icon: 'Captions', title: 'Caption editor', text: 'A React app for transcribing and styling captions' },
            ],
          },
          {
            label: 'Video-to-Shorts server',
            parts: [
              { icon: 'Server', title: 'Flask server', text: 'Starts jobs and reports their progress' },
              { icon: 'Workflow', accent: true, title: 'Pipeline', text: 'Download, transcript, review, clip selection, cutting' },
              { icon: 'ListChecks', title: 'Clip checks', text: 'Validates timings and lengths before cutting' },
            ],
          },
          {
            label: 'Tools and services',
            parts: [
              { icon: 'Download', title: 'yt-dlp', text: 'Fetches videos and captions' },
              { icon: 'Film', title: 'FFmpeg', text: 'Cuts and joins the clips' },
              { icon: 'Brain', title: 'AI models', text: 'Clip selection through OpenRouter, speech recognition with Whisper' },
            ],
          },
        ],
      },
      stack: [
        { group: 'Server', items: ['Python', 'Flask'] },
        { group: 'Video', items: ['yt-dlp', 'FFmpeg'] },
        { group: 'AI', items: ['OpenRouter', 'Whisper', 'Hindi to Hinglish speech model'] },
        { group: 'Caption editor', items: ['React', 'TypeScript', 'Vite'] },
      ],
    },
    {
      id: 'status',
      nav: 'Status',
      eyebrow: 'Status',
      title: 'Where it stands.',
      paragraphs: [
        'Video-to-Shorts is a working project that runs on a local machine. There is no hosted version. The code is public on GitHub.',
      ],
      points: [
        'Takes YouTube links only.',
        'Clip choices are made by an AI, so they are good starting points that a person can still judge, not a guarantee.',
        'A person approves the transcript first, so a poor transcript is caught before it affects the clips.',
        'Runs one machine at a time, with job progress kept in memory.',
      ],
    },
  ],
};

export default videoToShorts;
