import { useRef } from 'react';
import portfolioData from '../data/portfolio.json';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { ScrambleText } from './ui/ScrambleText';
import { Magnetic } from './ui/Magnetic';
import { SocialPreviewDock } from './ui/SocialPreviewDock';
import { navigate } from '../utils/navigation';
import HangingIdCard from './HangingIdCard';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Hero() {
  const container = useRef<HTMLElement>(null);

  /* ── Entrance animation ───────────────────────────────────────────────── */
  useGSAP(() => {
    // Reduced-motion visitors get the content as-is: no hidden start state, no tweens
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline();

      // Reset initial states for elements to prevent FOUC
      gsap.set('.hero-title-1', { autoAlpha: 0, y: 30 });
      gsap.set('.hero-title-2', { autoAlpha: 0, y: 30 });
      gsap.set('.hero-buttons', { autoAlpha: 0, x: -20 });
      gsap.set('.hero-panel', { autoAlpha: 0, y: 30 });

      tl.to('.hero-title-1', {
        autoAlpha: 1,
        y: 0,
        duration: 1.2,
        ease: 'power4.out',
      })
        .to('.hero-title-2', {
          autoAlpha: 1,
          y: 0,
          duration: 1.2,
          ease: 'power4.out',
        }, '-=1.0')
        .to('.hero-buttons', {
          autoAlpha: 1,
          x: 0,
          duration: 1,
          ease: 'power4.out',
        }, '-=0.9')
        .to('.hero-panel', {
          autoAlpha: 1,
          y: 0,
          duration: 1.2,
          ease: 'power4.out',
        }, '-=0.8');
    });
  }, { scope: container });

  /* ── Scroll-driven exit ─────────────────────────────────────────────────
   *  As the hero scrolls away its layers leave together, with just enough
   *  difference in speed to read as depth, and nothing ever overtakes
   *  anything else:
   *    the name and its buttons rise as one block (second row slightly ahead),
   *    the description panel rises a little faster but stays below the name,
   *    the ID card lags behind the scroll, so it sits further back.
   *  Each layer fades out before it reaches the navbar. No sideways drift.
   *  The timeline spans the hero's own height, in progress units (0 to 1).
   *
   *  immediateRender: false keeps the start values from being applied the
   *  moment the trigger is created, which would fight the entrance animation.
   * ───────────────────────────────────────────────────────────────────────── */
  useGSAP(() => {
    const mm = gsap.matchMedia();

    // Tablet and up only; phones scroll the hero normally
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({
        defaults: { ease: 'none', force3D: true, immediateRender: false },
        scrollTrigger: {
          trigger: container.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });

      // Movement runs the full length of the scroll
      tl.fromTo('.hero-title-1-wrapper', { y: 0 }, { y: -70, duration: 1 }, 0)
        .fromTo(['.hero-title-2-wrapper', '.hero-buttons-wrapper'], { y: 0 }, { y: -100, duration: 1 }, 0)
        .fromTo('.hero-panel-wrapper', { y: 0 }, { y: -150, duration: 1 }, 0);

      // Each layer fades as it nears the navbar: the name first, then its second row, then the panel
      tl.fromTo('.hero-title-1-wrapper', { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.22 }, 0.08)
        .fromTo(['.hero-title-2-wrapper', '.hero-buttons-wrapper'], { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.24 }, 0.14)
        .fromTo('.hero-panel-wrapper', { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.26 }, 0.24);
    });

    // The ID pass only hangs over the hero on wide screens; elsewhere it is a block in the flow
    mm.add('(min-width: 1280px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({
        defaults: { ease: 'none', force3D: true, immediateRender: false },
        scrollTrigger: {
          trigger: container.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      })
        .fromTo('.hero-card-layer', { y: 0 }, { y: 120, duration: 1 }, 0)
        .fromTo('.hero-card-layer', { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.35 }, 0.06);
    });
  }, { scope: container });

  return (
    <section id="hero" ref={container} className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 md:px-12 xl:flex-row xl:items-center xl:pt-32">
      {/* ID pass: its own block above the text on mobile, hanging over the right of the hero on wide screens */}
      <HangingIdCard className="hero-card-layer relative z-20 -mx-6 h-[clamp(320px,54svh,460px)] shrink-0 md:-mx-12 xl:absolute xl:inset-0 xl:mx-0 xl:h-auto" />

      <div className="w-full relative z-10 flex flex-col gap-12 pb-16 xl:pb-0">

        {/* Top Section: Heading & Buttons (Left) */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12">

          {/* Left Side */}
          <div>
            <div className="hero-title-1-wrapper will-change-transform">
              <h1 className="hero-title-1 text-5xl md:text-7xl lg:text-[7rem] font-display font-medium tracking-tighter leading-[1.05] will-change-transform">
                <ScrambleText text={portfolioData.hero.titleLine1} delay={300} className="text-gradient" />
                {/* Full name for search engines and screen readers; the visual second line is decorative */}
                <span className="sr-only"> {portfolioData.hero.titleLine2.replace(/\.$/, '')}</span>
              </h1>
            </div>
            <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-8 mt-2">
              <div className="hero-title-2-wrapper will-change-transform">
                <span aria-hidden="true" className="block hero-title-2 text-5xl md:text-7xl lg:text-[7rem] font-display font-medium tracking-tighter leading-[1.05] italic font-light text-white/60 will-change-transform">
                  <ScrambleText text={portfolioData.hero.titleLine2} delay={1500} />
                </span>
              </div>

              <div className="hero-buttons-wrapper will-change-transform">
                <div className="hero-buttons flex flex-wrap items-center gap-4 mt-4 md:mt-0 will-change-transform">
                  <Magnetic>
                    <a
                      href="/projects"
                      onClick={(event) => {
                        event.preventDefault();
                        navigate('/projects', 'projects');
                      }}
                      className="group flex items-center gap-3 bg-white text-black px-6 py-3 md:px-8 md:py-4 rounded-full text-sm md:text-base font-medium hover:bg-white/90 transition-all hover:scale-105 active:scale-95 tracking-normal font-sans"
                    >
                      View Projects
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </a>
                  </Magnetic>
                  <SocialPreviewDock
                    email={portfolioData.contact.email}
                    profile={{
                      username: "Deepender25",
                      name: "Deepender Yadav",
                      headline: "AI/ML Engineer & Full-Stack Developer",
                      subheadline: "B.Tech CSE (AI/ML) @ Gurugram University",
                      location: "Gurugram, India",
                      bio: portfolioData.hero.description1,
                      avatarUrl: "/images/deepender-avatar.jpg",
                      links: {
                        github: portfolioData.hero.social.github,
                        linkedin: portfolioData.hero.social.linkedin,
                        email: portfolioData.hero.social.email,
                      },
                    }}
                    bannerColors={{
                      linkedin: ["#0a66c2", "#004182", "#032147"],
                      github: ["#27272a", "#18181b", "#09090b"],
                      email: ["#064e3b", "#022c22", "#09090b"],
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section: Wide Text Panel */}
        <div className="hero-panel-wrapper w-full will-change-transform">
          <div className="hero-panel w-full glass-panel p-8 md:p-12 rounded-[2rem] relative overflow-hidden will-change-transform">
            <div className="grid grid-cols-1 md:grid-cols-2 md:items-center gap-6 md:gap-16">
              <p className="font-display text-2xl md:text-[2rem] text-white/90 font-normal leading-snug tracking-tight">
                {portfolioData.hero.description1}
              </p>
              <p className="text-base md:text-lg text-white/50 font-light leading-relaxed">
                {portfolioData.hero.description2}
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
