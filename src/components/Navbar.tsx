import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useState, useRef, type MouseEvent as ReactMouseEvent } from 'react';
import { WORD, walk } from '../gl/lettering';
import { navigate } from '../utils/navigation';
import { track } from '../lib/track';
import { useActiveSection } from '../lib/active-section';

const SPY_SECTIONS = ['hero', 'about', 'experience', 'projects', 'contact'];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [logoEgg, setLogoEgg] = useState(false);
  const [docked, setDocked] = useState(false);
  const mark = useRef<SVGSVGElement | null>(null);
  const logoClicks = useRef<number[]>([]);

  /* The name belongs to the hero until the middle of its frame has scrolled up to this bar (the glass scene flies it by the same rule) */
  useEffect(() => {
    const update = () => {
      const frame = document.querySelector('#hero [data-frame]')?.getBoundingClientRect(), slot = mark.current!.getBoundingClientRect();
      setDocked(!frame || frame.top + frame.height / 2 <= slot.top + slot.height / 2);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);

  const onLogoClick = (e: ReactMouseEvent) => {
    e.preventDefault();
    const now = Date.now();
    logoClicks.current = [...logoClicks.current.filter((t) => now - t < 2500), now];
    setIsOpen(false);
    if (logoClicks.current.length >= 5) {
      logoClicks.current = [];
      setLogoEgg(true);
      track('easter_egg_found', { egg: 'logo' });
      window.setTimeout(() => setLogoEgg(false), 2200);
      return;
    }
    navigate('/');
  };

  /* Scroll-spy — same logic as the minimap, so both highlight the same section.
     The hero has no nav link, so nothing is highlighted while it is in view. */
  const spied = useActiveSection(SPY_SECTIONS);
  const activeSection = spied && spied !== 'hero' ? spied : null;

  const navLinks = [
    { name: 'Projects', path: '/projects', id: 'projects' },
    { name: 'Experience', path: '/experience', id: 'experience' },
    { name: 'About', path: '/about', id: 'about' },
  ];
  const buttons = [
    { name: 'Resume', path: '/resume' },
    { name: 'Contact', path: '/contact', id: 'contact' },
  ];
  /** The two things to do, as round buttons: a quiet one, then the main one in white */
  const pill = (name: string) => `inline-flex items-center gap-2 rounded-full font-semibold transition-[scale,background-color] duration-300 hover:scale-[1.06] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70 ${name === 'Contact' ? 'bg-white text-black' : 'bg-white/15 text-white hover:bg-white/22'}`;

  const go = (event: ReactMouseEvent, { path, id }: { path: string; id?: string }) => {
    event.preventDefault();
    setIsOpen(false);
    navigate(path, id);
  };

  return (
    <nav className="fixed inset-x-0 top-0 z-50">
      {/* Blur that fades out downwards. The contrast and brightness keep the page's own light and shade, and dim bright things passing under so the links stay readable */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 transition-opacity duration-300 ${docked || isOpen ? 'opacity-100' : 'opacity-0'} ${isOpen ? 'bottom-0 bg-[#0b0b0c]/60 [mask-image:none]' : '-bottom-14 [mask-image:linear-gradient(to_bottom,black_34%,rgb(0_0_0/0.72)_52%,rgb(0_0_0/0.26)_76%,transparent)] md:-bottom-6 md:[mask-image:linear-gradient(to_bottom,black_62%,transparent)]'} [backdrop-filter:blur(20px)_contrast(0.88)_brightness(0.62)]`}
      />
      <div className="relative flex h-[64px] items-center justify-between px-4 md:h-[72px] md:px-[3.6vw] lg:px-[5vw]">
        {/* The hero's glass name flies into this place; from then on this is the name */}
        <a href="/" onClick={onLogoClick} aria-label="Deepender, back to the top" className={docked ? '' : 'invisible'}>
          <FlatName mark={mark} />
        </a>

        <div className="hidden items-center gap-7 md:flex lg:gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.path}
              aria-current={activeSection === link.id ? 'true' : undefined}
              onClick={(event) => go(event, link)}
              className={`text-[15px] font-medium transition-colors ${activeSection === link.id ? 'text-white' : 'text-white/85 [text-shadow:0_1px_6px_rgb(0_0_0/0.45)] hover:text-white'}`}
            >
              {link.name}
            </a>
          ))}
          <div className="flex items-center gap-2">
            {buttons.map((link) => (
              <a key={link.name} href={link.path} aria-current={link.id && activeSection === link.id ? 'true' : undefined} onClick={(event) => go(event, link)} className={`${pill(link.name)} h-11 px-5 text-[15px]`}>
                {link.name}{link.id && <ArrowUpRight size={17} aria-hidden="true" />}
              </a>
            ))}
          </div>
        </div>

        <button
          type="button"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          className="-mr-2 grid size-11 place-items-center text-white/90 md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Logo easter egg toast */}
      <AnimatePresence>
        {logoEgg && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            className="fixed bottom-8 left-1/2 z-[130] -translate-x-1/2 rounded-full border border-white/[0.15] bg-[#0b0b0c]/90 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/80 shadow-2xl backdrop-blur-md"
          >
            {'// achievement unlocked: persistent'}
          </motion.p>
        )}
      </AnimatePresence>

      {/* On a phone the bar grows into the menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden md:hidden"
          >
            <div className="flex flex-col px-4 pb-6 pt-1">
              {navLinks.map((link) => (
                <a key={link.name} href={link.path} onClick={(event) => go(event, link)} className={`py-2.5 font-display text-2xl font-medium tracking-tight ${activeSection === link.id ? 'text-white' : 'text-white/75'}`}>
                  {link.name}
                </a>
              ))}
              <div className="mt-4 flex gap-2.5">
                {buttons.map((link) => (
                  <a key={link.name} href={link.path} onClick={(event) => go(event, link)} className={`${pill(link.name)} h-12 flex-1 justify-center px-5 text-base`}>
                    {link.name}{link.id && <ArrowUpRight size={18} aria-hidden="true" />}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

const NAME = WORD.strokes.map((stroke) => {
  let path = '';
  walk(stroke, 8, (x, y) => { path += `${path ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`; });
  return path;
}).join('');

/** The hero's lettering as a plain white line, drawn at the size and tilt the glass arrives with. */
function FlatName({ mark }: { mark: { current: SVGSVGElement | null } }) {
  return (
    <svg ref={mark} id="nav-mark" viewBox="-60 -350 1400 540" aria-hidden="true" className="block w-[112px] -translate-y-1 overflow-visible md:w-[132px] md:-translate-y-1.5">
      <path d={NAME} transform="rotate(-3.44 640 -80)" fill="none" stroke="#fff" strokeWidth="44" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
