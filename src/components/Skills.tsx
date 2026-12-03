import { useRef } from 'react';
import {
  AudioLines,
  AudioWaveform,
  BookOpenText,
  Bot,
  Cable,
  Database,
  FlaskConical,
  Globe,
  KeyRound,
  Layers,
  MessageSquareText,
  MousePointerClick,
  Search,
  Webhook,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import portfolioData from '../data/portfolio.json';

/* Brand marks from Simple Icons, by slug (each slug checked to exist on the CDN) */
const BRANDS: Record<string, string> = {
  Python: 'python',
  TypeScript: 'typescript',
  JavaScript: 'javascript',
  Kotlin: 'kotlin',
  LangChain: 'langchain',
  Claude: 'claude',
  Gemini: 'googlegemini',
  ElevenLabs: 'elevenlabs',
  'Hugging Face': 'huggingface',
  PyTorch: 'pytorch',
  'Scikit-learn': 'scikitlearn',
  OpenCV: 'opencv',
  MediaPipe: 'mediapipe',
  React: 'react',
  'Next.js': 'nextdotjs',
  FastAPI: 'fastapi',
  Flask: 'flask',
  'Express.js': 'express',
  'Tailwind CSS': 'tailwindcss',
  PostgreSQL: 'postgresql',
  pgvector: 'postgresql',
  Supabase: 'supabase',
  Docker: 'docker',
  Vercel: 'vercel',
  Electron: 'electron',
  'Jetpack Compose': 'jetpackcompose',
  FFmpeg: 'ffmpeg',
  Git: 'git',
  'GitHub Actions': 'githubactions',
  pytest: 'pytest',
  Linux: 'linux',
};

/* Concepts and tools without a brand mark get a matching line icon */
const CONCEPTS: Record<string, LucideIcon> = {
  SQL: Database,
  'LLM Agents': Bot,
  'Tool Calling': Wrench,
  RAG: BookOpenText,
  'Hybrid Search': Search,
  'Real-time Voice AI': AudioLines,
  'Prompt Engineering': MessageSquareText,
  'LLM Evaluation': FlaskConical,
  Whisper: AudioWaveform,
  WebSockets: Cable,
  'REST APIs': Webhook,
  'OAuth 2.0': KeyRound,
  LanceDB: Layers,
  ChromaDB: Layers,
  Playwright: MousePointerClick,
  'Web Scraping': Globe,
};

const iconClass = 'h-3.5 w-3.5 opacity-40 transition-opacity duration-300 group-hover:opacity-100';

function SkillIcon({ skill }: { skill: string }) {
  const slug = BRANDS[skill];
  if (slug) {
    return (
      <img
        src={`https://cdn.simpleicons.org/${slug}/ffffff`}
        alt=""
        loading="lazy"
        width={14}
        height={14}
        aria-hidden
        onError={(event) => {
          event.currentTarget.style.display = 'none';
        }}
        className={iconClass}
      />
    );
  }
  const Icon = CONCEPTS[skill];
  return Icon ? <Icon aria-hidden size={14} strokeWidth={1.8} className={`text-white ${iconClass}`} /> : null;
}

export default function Skills() {
  const container = useRef<HTMLElement>(null);

  return (
    <section id="skills" ref={container} className="px-6 md:px-12 max-w-7xl mx-auto w-full relative z-30">
      <div className="skills-container-wrapper">
        <div className="mb-12">
          <p className="skills-label text-sm font-mono uppercase tracking-[0.2em] text-white/40 mb-2" aria-hidden="true">04 // Skills</p>
          <h2 className="skills-heading text-4xl font-display font-medium tracking-tight text-gradient">Technical Arsenal</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
          {portfolioData.skills.map((category, index) => (
            <div key={index} className={category.className}>
              <div className="skill-card glass-panel p-8 rounded-3xl h-full">
                <h4 className="text-xs font-mono text-white/40 uppercase tracking-widest mb-6">
                  {category.title}
                </h4>
                <div className="flex flex-wrap gap-2 md:gap-3">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="group flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.02] text-sm font-light text-white/80 hover:border-white/30 hover:text-white transition-colors"
                    >
                      <SkillIcon skill={skill} />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
