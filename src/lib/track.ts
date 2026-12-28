import portfolio from '../data/portfolio.json';
import { findProject } from '../seo/meta';
import { findActiveSection } from './active-section';

/*
 * What visitors do, sent to Rybbit (the tag is in index.html). Links, videos, sections and case studies are recognised here
 * by themselves; the few things only a component knows about call `track`. Nothing a visitor types is ever sent.
 */

type Props = Record<string, string | number>;
type Rybbit = { event: (name: string, props?: Props) => void };

const rybbit = () => (window as unknown as { rybbit?: Rybbit }).rybbit;
/** What happened before the script arrived. With a blocker it never does, so the list stays short. */
const early: [string, Props][] = [];
const done = new Set<string>();

export function track(name: string, props: Props = {}) {
  const to = rybbit();
  if (to) to.event(name, props);
  else if (early.length < 50) early.push([name, props]);
}

/** The same thing counts once per visit. */
export function trackOnce(name: string, props: Props = {}) {
  const key = name + JSON.stringify(props);
  if (done.has(key)) return;
  done.add(key);
  track(name, props);
}

/** "/images/stickers/me/rocket.webp" is the sticker "rocket" */
export const trackSticker = (src = '') => trackOnce('sticker_played', { sticker: src.split('/').pop()!.replace(/^sticker-|\.\w+$/g, '') });

const path = () => window.location.pathname.replace(/\/+$/, '') || '/';
const openStudy = () => (path().startsWith('/work/') ? findProject(decodeURIComponent(path().slice(6)))?.title : undefined);

/** Where on the site something was clicked */
const placeOf = (el: Element) => {
  const dialog = el.closest('dialog');
  if (dialog) return dialog.getAttribute('aria-label') === 'Resume' ? 'resume' : 'project window';
  if (openStudy()) return 'case study';
  return el.closest('#intro, section[id]')?.id ?? 'menu';
};

const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?|\/+$/g, '').toLowerCase();
const same = (a: string, b?: string) => Boolean(b && b !== '#' && bare(a) === bare(b));

function linkClicked(link: HTMLAnchorElement) {
  const href = link.href, place = placeOf(link), { social } = portfolio.hero;

  if (href.startsWith('mailto:')) return track('contact_clicked', { to: 'email', place });
  for (const to of ['linkedin', 'github', 'instagram'] as const) if (same(href, social[to])) return track('contact_clicked', { to, place });

  if (link.origin === window.location.origin) {
    if (link.pathname === '/resume.pdf') return track(link.hasAttribute('download') ? 'resume_downloaded' : 'resume_pdf_opened');
    if (link.closest('nav') && place === 'menu') track('menu_clicked', { to: link.pathname === '/' ? 'top' : link.pathname.slice(1) });
    return;
  }

  for (const project of portfolio.projects) {
    if (same(href, project.live)) return track('project_link_clicked', { project: project.title, link: 'live site', place });
    if (same(href, project.github)) return track('project_link_clicked', { project: project.title, link: 'code', place });
    if (same(href, project.msStore)) return track('project_link_clicked', { project: project.title, link: 'microsoft store', place });
    const press = project.press?.find((item) => same(href, item.url));
    if (press) return track('press_clicked', { project: project.title, outlet: press.outlet, place });
  }
  const certificate = portfolio.about.certifications.find((item) => same(href, item.link));
  if (certificate) return track('certificate_opened', { certificate: certificate.name });
  const job = portfolio.experience.find((item) => same(href, item.link));
  if (job) return track('employer_clicked', { company: job.company, place });
  track('link_clicked', { url: bare(href), place });
}

/** The film a visitor plays has controls; the silent loops on the covers have none. */
const filmOf = (target: EventTarget | null) => {
  const video = target as HTMLVideoElement;
  if (!video.controls) return;
  const project = video.closest('dialog')?.getAttribute('aria-label') ?? openStudy();
  return project ? { video, project } : undefined;
};

/** The intro lies inside the hero, so it is asked first */
const SECTIONS = ['intro', 'hero', 'projects', 'experience', 'about', 'contact'];

/** Starts watching. Called once, when the app starts. */
export function watchVisitor() {
  const flush = () => { const to = rybbit(); if (to) early.splice(0).forEach(([name, props]) => to.event(name, props)); };
  document.querySelector('script[src*="/api/script.js"]')?.addEventListener('load', flush);
  flush();

  const click = (event: MouseEvent) => {
    const link = (event.target as Element).closest?.<HTMLAnchorElement>('a[href]');
    if (link) linkClicked(link);
  };
  // A sticker that was dragged stops its click before it gets here
  document.addEventListener('click', click);
  document.addEventListener('auxclick', (event) => { if (event.button === 1) click(event); });

  // Demos: that one was played, and how much of it was really watched. Skipped parts do not count
  const seen = new WeakMap<HTMLVideoElement, { at: number; watched: number }>();
  document.addEventListener('play', (event) => {
    const film = filmOf(event.target);
    if (film) trackOnce('demo_played', { project: film.project });
  }, true);
  document.addEventListener('timeupdate', (event) => {
    const film = filmOf(event.target);
    if (!film || !Number.isFinite(film.video.duration)) return;
    const { video, project } = film, now = video.currentTime, last = seen.get(video) ?? { at: now, watched: 0 };
    const step = now - last.at, watched = last.watched + (step > 0 && step < 1.5 ? step : 0);
    seen.set(video, { at: now, watched });
    for (const percent of [25, 50, 75, 95]) if (watched >= (video.duration * percent) / 100) trackOnce('demo_watched', { project, percent });
  }, true);

  // Case studies and the resume have their own address, so opening one is a change of address
  let opened = '';
  const address = () => {
    const now = path(), study = openStudy();
    if (now === opened) return;
    const from = opened ? 'site' : 'direct link';
    opened = now;
    if (study) track('case_study_opened', { project: study, from });
    else if (now === '/resume') track('resume_opened', { from });
  };
  address();
  window.addEventListener('popstate', address);

  // Once a second: which section is in the middle of the screen, or how far a case study has been read
  let before: string | undefined;
  window.setInterval(() => {
    if (document.hidden) return;
    const study = openStudy();
    if (study) {
      before = undefined;
      const page = document.querySelector('[data-lenis-prevent] > main');
      if (!page || page.scrollTop < 40) return;
      const read = ((page.scrollTop + page.clientHeight) / page.scrollHeight) * 100;
      for (const percent of [25, 50, 75, 95]) if (read >= percent) trackOnce('case_study_read', { project: study, percent });
      return;
    }
    if (document.querySelector('dialog[open]')) { before = undefined; return; }
    // Two looks in a row, so a section that only flies past is not counted
    const section = findActiveSection(SECTIONS, 0.5);
    if (section && section === before) trackOnce('section_viewed', { section });
    before = section;
  }, 1000);
}
