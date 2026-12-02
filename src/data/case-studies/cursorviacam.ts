import type { CaseStudy } from './types';

/*
 * CursorViaCam. Copy rules from the public repository (README, code and git
 * history): a Python desktop app, first commit June 2025, no automated tests
 * and no measured benchmarks, so there are no performance numbers here.
 * The only counts used are ones the app itself shows (click types, blink
 * sensitivity levels, tutorial steps).
 */
const cursorviacam: CaseStudy = {
  seoTitle: 'CursorViaCam - Hands-Free Cursor Case Study',
  seoDescription:
    'CursorViaCam is a Python desktop app that moves the mouse cursor and clicks using only a webcam and eye blinks, built for hands-free computer control.',
  keywords: [
    'hands-free mouse control',
    'webcam cursor control',
    'head tracking mouse',
    'eye blink click',
    'accessibility software',
    'assistive technology',
    'motor impairment',
    'human computer interaction',
    'computer vision',
    'Python',
    'PyQt6',
    'OpenCV',
    'MediaPipe',
    'PyAutoGUI',
  ],
  year: '2025',
  accent: '#7aa7ff',
  tagline: 'Move the cursor and click, with just a webcam and your face.',
  summary:
    'CursorViaCam is a desktop app that lets you control the mouse without touching it. A normal webcam watches your face, and the cursor follows your movement. Blinking your eyes in different ways gives you left, double and middle clicks. It was built with people who find a mouse hard to use in mind, and it comes with smoothing, saved profiles and a short interactive tutorial.',
  facts: [
    { label: 'Type', value: 'Desktop app (HCI)' },
    { label: 'Year', value: '2025' },
    { label: 'Status', value: 'Working app, code on GitHub' },
    { label: 'Source', value: 'Public on GitHub' },
  ],
  sections: [
    {
      id: 'story',
      nav: 'The story',
      eyebrow: 'The story',
      title: 'A mouse should not be a requirement.',
      paragraphs: [
        'CursorViaCam started from a simple question: what if the only hardware you needed to control a computer was the webcam you already own? The mouse is something most people never think about, but it asks for constant, precise hand movement. For people with motor impairments that can be a real barrier, and for everyone else it can mean strain from long hours of repetitive use.',
        'The project describes itself as a tool to assist users with motor impairments and as an ergonomic alternative for anyone who wants a break from the mouse. It is a hands-free way to point and click, using the camera and nothing else.',
        'The public history shows how it grew. The first version arrived in early June 2025 as a single large script. A few weeks later, in July, it was reorganised into separate parts, one each for the app window, cursor smoothing, the on-screen ring, saved settings and shared helpers, and a full README with screenshots and demo videos was written. The README was refreshed again in October 2025. The code is public and open to contributions.',
      ],
    },
    {
      id: 'problem',
      nav: 'The problem',
      eyebrow: 'The problem',
      title: 'Using a camera as a mouse is harder than it sounds.',
      paragraphs: [
        'Plenty of people have tried to steer a cursor with a webcam, and the results are often frustrating. A raw camera feed is noisy, so the pointer jitters and drifts. Small buttons are hard to hit. And many accessibility tools offer very little room to adjust them to a person, a room or a lighting condition.',
        'CursorViaCam tries to answer each of those at once.',
      ],
      points: [
        'Make the pointer steady, even though the camera picture is not.',
        'Make small targets easy to land on without fine control.',
        'Let anyone click without using their hands.',
        'Let each person tune it to their own face, camera and room, and save that setup.',
        'Teach a new user the controls inside the app, so they can start straight away.',
      ],
    },
    {
      id: 'how-it-works',
      nav: 'How it works',
      eyebrow: 'How it works',
      title: 'From a quick setup to controlling the whole screen.',
      paragraphs: [
        'You do not need any special hardware. Pick a camera, press Start Tracking, and the app begins following your face. A live camera view in the app window shows what it sees, with two boxes drawn over it so you can tell where to move and where it is safe to click.',
      ],
      diagram: {
        type: 'timeline',
        caption: 'The steps from opening the app to controlling the cursor and clicking hands-free.',
        steps: [
          { icon: 'Settings', phase: 'Set up', title: 'Choose a camera and profile', text: 'Pick the webcam to use and load a saved profile, or start with the default one.' },
          { icon: 'GraduationCap', phase: 'Learn', title: 'Take the tutorial', text: 'On the first launch, a short guided tutorial teaches each click gesture and explains the settings.' },
          { icon: 'Play', phase: 'Start', title: 'Press Start Tracking', text: 'The camera view appears with a movement box and a larger click box drawn over your face.' },
          { icon: 'Move', phase: 'Move', title: 'Move to steer', text: 'Moving inside the movement box moves the cursor across the full screen, smoothly.' },
          { icon: 'MousePointer2', phase: 'Click', title: 'Blink to click', text: 'Different blinks give a left, a double or a middle click, as long as you are within the click box.' },
          { icon: 'Bell', phase: 'Know the state', title: 'Read the ring', text: 'An optional coloured ring around the cursor shows whether tracking is running, idle or has lost your face.' },
          { icon: 'Download', phase: 'Keep', title: 'Save your profile', text: 'Settings can be saved as a named profile and loaded again later.' },
        ],
      },
    },
    {
      id: 'capabilities',
      nav: 'Capabilities',
      eyebrow: 'Capabilities',
      title: 'What CursorViaCam can do.',
      diagram: {
        type: 'grid',
        caption: 'Eight things CursorViaCam can do.',
        items: [
          { icon: 'Webcam', accent: true, title: 'Control the cursor with a webcam', text: 'Moves the system mouse using only an ordinary camera. No wearable, no extra device.' },
          { icon: 'Eye', accent: true, title: 'Click with blinks', text: 'A long blink of the left eye, two quick blinks of both eyes, or holding both eyes closed each trigger a different click.' },
          { icon: 'Activity', accent: true, title: 'Smooth, steady movement', text: 'Removes the jitter of a raw camera feed, so the pointer glides instead of shaking.' },
          { icon: 'Gauge', title: 'Adaptive speed', text: 'Small, slow movements give fine control. Larger, faster ones cross the screen quickly, with no setting to switch.' },
          { icon: 'Target', title: 'Button sticking', text: 'On Windows, the cursor is gently pulled to the centre of a nearby clickable button, so small targets are easier to hit.' },
          { icon: 'User', title: 'Saved profiles', text: 'Keep different setups, for example one for each person or for different lighting, and switch between them.' },
          { icon: 'Highlighter', title: 'Cursor ring', text: 'A see-through ring follows the cursor and changes colour to show the tracking state.' },
          { icon: 'GraduationCap', title: 'Built-in tutorial', text: 'An interactive walkthrough of the clicks, the ring and the settings. It can be run again at any time.' },
        ],
      },
    },
    {
      id: 'gestures',
      nav: 'Gestures',
      eyebrow: 'Gestures',
      title: 'Three clicks, no hands.',
      paragraphs: [
        'Every click is a deliberate blink, so ordinary blinking does not click by accident. A click only counts while you are inside the click box shown in the camera view, which stops stray clicks when you have moved away from the screen.',
      ],
      diagram: {
        type: 'grid',
        caption: 'The three click gestures and the box that controls them.',
        columns: 3,
        items: [
          { icon: 'MousePointer2', accent: true, phase: 'Left click', title: 'Long left blink', text: 'Close only your left eye and hold it briefly.' },
          { icon: 'Repeat', accent: true, phase: 'Double click', title: 'Two quick blinks', text: 'Close both eyes twice in quick succession.' },
          { icon: 'Pin', accent: true, phase: 'Middle click', title: 'Hold both eyes closed', text: 'Close both eyes and keep them closed a moment.' },
        ],
      },
      points: [
        'Blink sensitivity can be set to Low, Medium or High to suit the person and the lighting.',
        'The movement box and the click box can each be resized, so the app works from a comfortable sitting distance.',
        'The tutorial practises all three gestures one at a time and confirms each one when it is detected.',
      ],
    },
    {
      id: 'loop',
      nav: 'Every frame',
      eyebrow: 'Every frame',
      title: 'A short loop, run many times a second.',
      paragraphs: [
        'While tracking is on, the app repeats the same small cycle for every camera frame. The aim is for the cursor to feel steady and immediate, without the user ever thinking about the camera.',
      ],
      diagram: {
        type: 'loop',
        caption: 'The cycle the app repeats for each camera frame, from camera to cursor.',
        returnLabel: 'then the next frame',
        steps: [
          { icon: 'Camera', title: 'See', text: 'The webcam supplies a new picture.' },
          { icon: 'ScanFace', title: 'Find', text: 'The app locates your face and eyes in it.' },
          { icon: 'Activity', title: 'Smooth', text: 'Your position is steadied and mapped to the screen.' },
          { icon: 'MousePointer2', accent: true, title: 'Move or click', text: 'The system cursor moves, or a click is sent.' },
        ],
        branches: [
          { icon: 'EyeOff', title: 'Face lost?', text: 'Control pauses and the ring shows an error colour until your face is back.' },
          { icon: 'Move', title: 'Outside the box?', text: 'The cursor stops following and clicks are ignored until you return.' },
        ],
      },
      points: [
        'The camera view in the app shows live frame rate and processing time, so you can see how well it is keeping up.',
        'Only one face is followed at a time.',
      ],
    },
    {
      id: 'under-the-hood',
      nav: 'Under the hood',
      eyebrow: 'Under the hood',
      title: 'Four parts, all in Python.',
      paragraphs: [
        'The app window and settings, the face and eye tracking, the smoothing of the cursor and the system mouse control are separate parts that each do one job. The project is organised the same way, with the main app, the cursor smoothing, the cursor ring, the saved settings and some shared helpers each in their own file.',
      ],
      diagram: {
        type: 'layers',
        caption: 'The parts of CursorViaCam, from the person using it down to the operating system.',
        layers: [
          {
            label: 'The person',
            parts: [
              { icon: 'Webcam', title: 'Webcam', text: 'Any camera the computer can use' },
              { icon: 'Eye', title: 'Face and eyes', text: 'Movement and blinks are the only input' },
            ],
          },
          {
            label: 'CursorViaCam',
            parts: [
              { icon: 'AppWindow', title: 'App window', text: 'Camera view, controls, profiles and the tutorial' },
              { icon: 'ScanFace', accent: true, title: 'Face tracking', text: 'Finds the face and eyes, and reads blinks' },
              { icon: 'Activity', accent: true, title: 'Cursor smoothing', text: 'Steady movement, adaptive speed and button sticking' },
            ],
          },
          {
            label: 'The computer',
            parts: [
              { icon: 'MousePointer2', title: 'System mouse', text: 'Cursor movement and clicks in any application' },
              { icon: 'Highlighter', title: 'Cursor ring', text: 'A transparent overlay that follows the pointer' },
              { icon: 'HardDrive', title: 'Profile file', text: 'Saved settings kept in a simple file' },
            ],
          },
        ],
      },
      stack: [
        { group: 'Language', items: ['Python'] },
        { group: 'App window', items: ['PyQt6'] },
        { group: 'Vision', items: ['OpenCV', 'MediaPipe'] },
        { group: 'Control', items: ['PyAutoGUI', 'NumPy', 'Pywin32 (optional, Windows)'] },
      ],
    },
    {
      id: 'at-a-glance',
      nav: 'At a glance',
      eyebrow: 'At a glance',
      title: 'What it comes with.',
      stats: [
        { value: '3', label: 'Click types: left, double and middle' },
        { value: '3', label: 'Blink sensitivity levels: Low, Medium and High' },
        { value: '5', label: 'Tutorial steps after the welcome: three clicks, the cursor ring and the settings' },
      ],
      note: 'These are counts of what the app offers, not performance measurements. The project has no published benchmarks or user study.',
    },
    {
      id: 'status',
      nav: 'Status',
      eyebrow: 'Status',
      title: 'Where it stands.',
      paragraphs: [
        'CursorViaCam works end to end: it tracks, moves the cursor, clicks, remembers profiles and teaches new users. The code is public on GitHub and welcomes contributions. It is a personal project, so it has not been tested with a group of users, and it has no automated tests yet.',
      ],
      points: [
        'Button sticking works on Windows only and needs an optional extra package.',
        'It relies on a reasonably well-lit room and a face that is centred in the camera view.',
        'It follows one face at a time and offers left, double and middle clicks.',
        'Good settings differ from person to person, which is why profiles and the tutorial are part of the app.',
      ],
    },
  ],
};

export default cursorviacam;
