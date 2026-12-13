import { useEffect, useRef } from 'react';
import {
  Target,
  Eye,
  Smile,
  Compass,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  PhoneCall,
  PackageCheck,
  Truck,
  ShieldCheck,
  Clock,
  MapPin,
  Store,
  HeartHandshake,
  Sparkles,
  CheckCircle2,
  XCircle,
  MailCheck,
  UserRound,
} from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import Button from '../components/Button.jsx';
import { Reveal, Stagger, StaggerItem } from '../components/Reveal.jsx';
import TiltCard from '../components/TiltCard.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import heroVisual from '../assets/image.png';
import founderImage from '../assets/Founder.png';
import cofounder1Image from '../assets/Cofounder1.png';
import cofounder2Image from '../assets/Cofounder2.png';
import cofounder3Image from '../assets/Cofounder3.png';
import cofounder4Image from '../assets/Cofounder4.png';
import SEO, { breadcrumbSchema, businessSchema, webPageSchema, websiteSchema } from '../components/SEO.jsx';

/* ------------------------------------------------------------------ data */

const BLOCKS = [
  { icon: Target, title: 'Our mission', text: 'To make asking for the products you love as simple as filling in a short form — with clear communication at every step.' },
  { icon: Eye, title: 'Our vision', text: 'A city where getting what you need from the stores you trust never feels like a chore.' },
  { icon: Smile, title: 'Customer convenience', text: 'No accounts, no apps, no long queues. Tell us the product, the store and your address, and we take it from there.' },
  { icon: Compass, title: 'Our service approach', text: 'Every request is reviewed by a person who contacts you directly to confirm the details. We tell you what is possible — and what is not.' },
];

const KEYWORDS = [
  'Local pickup',
  'Doorstep delivery',
  'Human-reviewed requests',
  'No accounts needed',
  'Unique request ID',
  'Confirmation email',
  'Made for Vellore',
  'Clear communication',
];

const JOURNEY = [
  { icon: ClipboardList, step: '01', title: 'You send a request', text: 'Fill in a short form with the product, the store and your delivery address. It takes a couple of minutes.' },
  { icon: MailCheck, step: '02', title: 'You get a request ID', text: 'Your request receives a unique ID and a confirmation email, so you always know it reached us.' },
  { icon: UserRound, step: '03', title: 'A person reviews it', text: 'A member of our team reads your request and checks whether it can be arranged.' },
  { icon: PhoneCall, step: '04', title: 'We contact you', text: 'We call or message you to confirm the details before anything is arranged. No surprises.' },
  { icon: Truck, step: '05', title: 'We arrange the delivery', text: 'Once everything is agreed, our rider takes care of the pickup and brings it to your door.' },
  { icon: PackageCheck, step: '06', title: 'You receive it', text: 'Your product arrives, and you can reach us any time if something needs attention.' },
];

const PROMISES = [
  { icon: ShieldCheck, title: 'Honest by default', text: 'If something cannot be done, we say so up front instead of leaving you waiting.' },
  { icon: Clock, title: 'Respect for your time', text: 'A short form, a clear reply, and no repeated explanations.' },
  { icon: MapPin, title: 'Rooted locally', text: 'We are built around Vellore and the stores people here already trust.' },
  { icon: Store, title: 'Your store, your choice', text: 'You decide where the product comes from. We simply make the trip for you.' },
  { icon: HeartHandshake, title: 'A real conversation', text: 'Every request is followed by a real person, not an automated dead end.' },
  { icon: Sparkles, title: 'Simple to use', text: 'No sign-up, no app to install, no learning curve.' },
];

const CAN = [
  'Pick up a product you name from a store you choose',
  'Deliver it to the address you give us',
  'Confirm every detail with you before arranging anything',
  'Keep you informed with a request ID and email',
];

const CANNOT = [
  'Arrange items covered by our prohibited items policy',
  'Promise a request is possible before it has been reviewed',
  'Start a delivery without confirming details with you',
];

const COFOUNDERS = [
  { name: 'S. Mahalakshmi ', image: cofounder1Image },
  { name: 'Dr M. Prabhu', image: cofounder2Image },
  { name: 'A. Eshwaramoorthy', image: cofounder3Image },
  { name: 'M. Babu', image: cofounder4Image },
];

/* ---------------------------------------------------------- local styles */

const STYLES = `
  .ab-marquee { overflow: hidden; }
  .ab-track { display: flex; width: max-content; will-change: transform; }
  .ab-rtl { animation: ab-rtl var(--ab-speed, 40s) linear infinite; }
  .ab-marquee:hover .ab-track { animation-play-state: paused; }
  @keyframes ab-rtl { from { transform: translateX(0); } to { transform: translateX(-50%); } }

  .ab-stage { perspective: 1400px; }
  .ab-card3d {
    transform: rotateY(-10deg) rotateX(3deg);
    transform-style: preserve-3d;
    transition: transform .5s cubic-bezier(.2,.8,.2,1), box-shadow .5s ease;
    box-shadow: 0 30px 50px -24px rgba(0,0,0,.45), 0 8px 0 -2px rgba(0,0,0,.22);
  }
  .ab-card3d:hover { transform: rotateY(0deg) rotateX(0deg) translateY(-12px) translateZ(20px); box-shadow: 0 44px 60px -26px rgba(0,0,0,.5), 0 8px 0 -2px rgba(0,0,0,.22); }
  .ab-card3d .ab-pop { transform: translateZ(38px); }

  .ab-rail { scroll-snap-type: x mandatory; scrollbar-width: none; -webkit-overflow-scrolling: touch; scroll-behavior: smooth; touch-action: pan-x; }
  .ab-rail::-webkit-scrollbar { display: none; }
  .ab-snap { scroll-snap-align: center; }

  .ab-float { animation: ab-float 6s ease-in-out infinite; }
  .ab-float-b { animation: ab-float 7.5s ease-in-out infinite reverse; }
  @keyframes ab-float {
    0%, 100% { transform: translateY(0) rotate(var(--r, 0deg)); }
    50% { transform: translateY(-14px) rotate(calc(var(--r, 0deg) + 2deg)); }
  }

  .ab-grid-bg {
    background-image:
      linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px);
    background-size: 44px 44px;
  }

  @media (prefers-reduced-motion: reduce) {
    .ab-rtl, .ab-float, .ab-float-b { animation: none; }
    .ab-card3d, .ab-card3d:hover { transform: none; }
  }
`;

/* ------------------------------------------------------------ components */

/** Right-to-left infinite marquee. Content is duplicated so the loop is seamless. */
function MarqueeRTL({ children, speed = 40, className = '' }) {
  return (
    <div className={`ab-marquee ${className}`} style={{ '--ab-speed': `${speed}s` }}>
      <div className="ab-track ab-rtl">
        <div className="flex shrink-0 items-center gap-5 pr-5">{children}</div>
        <div className="flex shrink-0 items-center gap-5 pr-5" aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ page */

export default function About() {
  const journeyRailRef = useRef(null);
  const journeyPausedRef = useRef(false);

  const scrollJourney = (direction) => {
    journeyRailRef.current?.scrollBy({ left: direction * 360, behavior: 'smooth' });
  };

  useEffect(() => {
    const rail = journeyRailRef.current;
    if (!rail || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const interval = window.setInterval(() => {
      if (journeyPausedRef.current) return;

      const atEnd = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 12;
      if (atEnd) {
        rail.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        rail.scrollBy({ left: 360, behavior: 'smooth' });
      }
    }, 3500);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <>
      <style>{STYLES}</style>

      <SEO
        title="About City Delivery Services | Local Delivery in Vellore"
        description="Learn about City Delivery Services and our mission to make local product pickup and delivery more convenient in Vellore."
        path="/about"
        structuredData={[
          businessSchema(),
          websiteSchema(),
          webPageSchema({
            path: '/about',
            name: 'About City Delivery Services',
            description: 'Learn about City Delivery Services and our mission to make local product pickup and delivery more convenient in Vellore.',
            breadcrumb: true,
          }),
          breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'About Us', path: '/about' }], '/about'),
        ]}
      />

      <PageHero
        eyebrow="About us"
        title="Convenience, made personal."
        description="City Delivery Services is a request-based service: you tell us what you need and where it is from, and our team works with you on the next steps."
      />

      {/* ---------------------------------------------------- who we are */}
      <section className="pb-20">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <span className="eyebrow">Who we are</span>
            <h2 className="mt-5 text-4xl font-extrabold leading-tight text-brand-dark sm:text-5xl">A simple idea, carefully run.</h2>
            <p className="mt-6 text-lg leading-relaxed text-brand-muted">
              Finding a specific product from a specific store takes time. City Delivery Services exists to take that effort off your plate. You submit a request with the product, the store and your delivery details; our team receives it instantly and gets in touch.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-brand-muted">
              We keep the process honest and human: every request gets a unique ID, a confirmation email and a real conversation before anything is arranged.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="ab-stage relative mx-auto aspect-square w-full max-w-md">
              {/* floating accent chips */}
              <span
                className="ab-float absolute -left-4 top-8 z-20 hidden items-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-bold text-brand-dark shadow-lift sm:flex"
                style={{ '--r': '-6deg' }}
              >
                <MailCheck size={18} className="text-brand-green" /> Confirmation email
              </span>
              <span
                className="ab-float-b absolute -right-4 bottom-10 z-20 hidden items-center gap-2 rounded-2xl bg-brand-dark px-4 py-3 text-sm font-bold text-white shadow-lift sm:flex"
                style={{ '--r': '5deg' }}
              >
                <UserRound size={18} className="text-brand-yellow" /> Real person follow-up
              </span>

              <div className="absolute inset-0 rotate-6 rounded-[3rem] bg-brand-yellow" />
              <div className="absolute inset-0 -rotate-3 rounded-[3rem] bg-brand-green/90" />
              <div className="absolute inset-0 overflow-hidden rounded-[3rem] bg-brand-yellow shadow-lift">
                <img
                  src={heroVisual}
                  alt="City Delivery Services courier delivering products around the city"
                  className="h-full w-full object-cover"
                  decoding="async"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------- leadership */}
      <section className="relative overflow-hidden bg-brand-dark py-24 text-white">
        <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-brand-green/20 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-brand-yellow/10 blur-3xl" aria-hidden="true" />
        <div className="container-x relative">
          <SectionHeading
            dark
            eyebrow="The people behind the service"
            title="Built with care, led by people who know the community."
            description="A close-knit team with one shared purpose: making local delivery feel more human."
          />

          <Reveal className="mt-14">
            <article className="relative grid overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.06] text-white shadow-lift backdrop-blur-xl lg:grid-cols-[0.8fr_1.2fr]">
              <div className="absolute -left-8 -top-8 h-32 w-32 rounded-full border-[18px] border-brand-yellow/30" aria-hidden="true" />
              <div className="relative m-4 min-h-[22rem] overflow-hidden rounded-[2rem] bg-brand-yellow sm:min-h-[30rem] lg:m-5">
                <img
                  src={founderImage}
                  alt="Gopinath, Founder and Chairman of City Delivery Services"
                  className="absolute inset-0 h-full w-full object-cover object-top"
                  decoding="async"
                />
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/45 to-transparent" aria-hidden="true" />
                <span className="absolute bottom-5 left-5 rounded-full bg-white/90 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.14em] text-brand-dark shadow-lg">
                  Founder &amp; Chairman
                </span>
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
                <span className="text-6xl font-black leading-none text-brand-yellow/30" aria-hidden="true">“</span>
                <h3 className="-mt-3 text-4xl font-extrabold sm:text-5xl">Gopinath</h3>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">
                  City Delivery Services is guided by a simple belief: local service should feel personal, dependable and easy to reach. Gopinath leads the team with that promise at the centre of every request.
                </p>
                <div className="mt-8 flex flex-wrap gap-3 text-sm font-bold">
                  <span className="rounded-full bg-brand-yellow px-4 py-2 text-brand-dark">Personal service</span>
                  <span className="rounded-full border border-white/15 px-4 py-2 text-white/75">Community first</span>
                </div>
              </div>
            </article>
          </Reveal>

          <div className="mt-20">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="eyebrow">Our leadership team</span>
                <h3 className="mt-5 text-3xl font-extrabold sm:text-4xl">Co-founders</h3>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-white/55 sm:text-right">
                The people who bring local knowledge, warmth and care to every delivery.
              </p>
            </div>
            <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {COFOUNDERS.map((person) => (
                <StaggerItem key={person.name}>
                  <article className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] shadow-lift backdrop-blur-xl">
                    <div className="relative aspect-[4/5] overflow-hidden bg-brand-yellow/20">
                      <img
                        src={person.image}
                        alt={`${person.name}, Co-founder of City Delivery Services`}
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 via-transparent to-transparent opacity-70" aria-hidden="true" />
                    </div>
                    <div className="p-5">
                      <h3 className="text-xl font-extrabold">{person.name}</h3>
                      <p className="mt-1 text-sm font-bold uppercase tracking-[0.14em] text-brand-yellow">Co-founder</p>
                    </div>
                  </article>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* ----------------------------------- right-to-left keyword marquee */}
      <section aria-hidden="true" className="-rotate-1 bg-brand-yellow py-5 shadow-lift">
        <MarqueeRTL speed={34}>
          {KEYWORDS.map((k) => (
            <span key={k} className="flex items-center gap-5 whitespace-nowrap text-xl font-extrabold uppercase tracking-wide text-brand-dark sm:text-2xl">
              {k}
              <Sparkles size={22} className="text-brand-green" />
            </span>
          ))}
        </MarqueeRTL>
      </section>

      {/* ----------------------------------------- four ideas (3D tilt) */}
      <section className="bg-brand-dark py-24 text-white">
        <div className="container-x">
          <SectionHeading dark eyebrow="What guides us" title="Built around four ideas" />
          <Stagger className="mt-14 grid gap-5 sm:grid-cols-2">
            {BLOCKS.map((b) => (
              <StaggerItem key={b.title}>
                <TiltCard className="glass-dark h-full rounded-4xl p-8">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-yellow text-brand-dark">
                    <b.icon size={26} />
                  </span>
                  <h3 className="mt-6 text-2xl font-extrabold">{b.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/70">{b.text}</p>
                </TiltCard>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ------------------------- journey: horizontal 3D scroll rail */}
      <section className="overflow-hidden py-24">
        <div className="container-x">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <SectionHeading align="left" eyebrow="How a request travels" title="From your form to your front door" />
              <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-brand-muted">
                <ArrowRight size={16} /> Swipe or use the arrows to follow the journey
              </p>
            </div>
            <div className="flex gap-3 self-start sm:self-end" aria-label="Journey card navigation">
              <button
                type="button"
                onClick={() => scrollJourney(-1)}
                className="grid h-12 w-12 place-items-center rounded-full border-2 border-brand-dark text-brand-dark transition-colors hover:bg-brand-dark hover:text-white focus:outline-none focus:ring-2 focus:ring-brand-yellow focus:ring-offset-2"
                aria-label="Show previous journey cards"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={() => scrollJourney(1)}
                className="grid h-12 w-12 place-items-center rounded-full bg-brand-dark text-white transition-colors hover:bg-brand-green focus:outline-none focus:ring-2 focus:ring-brand-yellow focus:ring-offset-2"
                aria-label="Show next journey cards"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="ab-stage mt-12">
          <div
            ref={journeyRailRef}
            className="ab-rail flex cursor-grab gap-6 overflow-x-auto px-6 pb-12 pt-6 active:cursor-grabbing sm:px-[max(1.5rem,calc((100vw-72rem)/2))]"
            onMouseEnter={() => { journeyPausedRef.current = true; }}
            onMouseLeave={() => { journeyPausedRef.current = false; }}
            onFocus={() => { journeyPausedRef.current = true; }}
            onBlur={() => { journeyPausedRef.current = false; }}
          >
            {JOURNEY.map((s) => (
              <article
                key={s.step}
                className="ab-card3d ab-snap relative w-[17.5rem] shrink-0 rounded-4xl border border-black/5 bg-white p-7 sm:w-80"
              >
                <span className="pointer-events-none absolute right-5 top-3 select-none text-7xl font-black text-brand-yellow/60">
                  {s.step}
                </span>
                <span className="ab-pop grid h-14 w-14 place-items-center rounded-2xl bg-brand-dark text-brand-yellow shadow-lift">
                  <s.icon size={26} />
                </span>
                <h3 className="mt-6 text-xl font-extrabold text-brand-dark">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-brand-muted">{s.text}</p>
              </article>
            ))}
            <div className="w-6 shrink-0 sm:w-24" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* ---------------------------- promises: right-to-left auto rail */}
      <section className="relative overflow-hidden bg-brand-dark py-24 text-white">
        <div className="ab-grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative">
          <div className="container-x">
            <SectionHeading dark eyebrow="Our promises" title="What you can count on" />
          </div>

          <div className="ab-stage mt-14">
            <MarqueeRTL speed={55} className="py-10">
              {PROMISES.map((p) => (
                <article
                  key={p.title}
                  className="ab-card3d glass-dark w-72 shrink-0 whitespace-normal rounded-4xl p-7 sm:w-80"
                >
                  <span className="ab-pop grid h-12 w-12 place-items-center rounded-2xl bg-brand-yellow text-brand-dark">
                    <p.icon size={22} />
                  </span>
                  <h3 className="mt-5 text-xl font-extrabold">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-white/70">{p.text}</p>
                </article>
              ))}
            </MarqueeRTL>
          </div>
        </div>
      </section>

      {/* -------------------------------- what we do / do not do (honest) */}
      <section className="py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Being upfront" title="What we do — and what we don't" />
          <div className="ab-stage mt-14 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="ab-card3d h-full rounded-4xl bg-brand-yellow p-8 sm:p-10">
                <h3 className="ab-pop text-2xl font-extrabold text-brand-dark">We can help with</h3>
                <ul className="mt-6 space-y-4">
                  {CAN.map((c) => (
                    <li key={c} className="flex items-start gap-3 font-semibold text-brand-dark">
                      <CheckCircle2 size={22} className="mt-0.5 shrink-0 text-brand-green" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="ab-card3d h-full rounded-4xl bg-brand-dark p-8 text-white sm:p-10" style={{ transform: 'rotateY(10deg) rotateX(3deg)' }}>
                <h3 className="ab-pop text-2xl font-extrabold">We won't</h3>
                <ul className="mt-6 space-y-4">
                  {CANNOT.map((c) => (
                    <li key={c} className="flex items-start gap-3 font-semibold text-white/85">
                      <XCircle size={22} className="mt-0.5 shrink-0 text-brand-yellow" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- CTA */}
      <section className="relative overflow-hidden py-24 text-center">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <span className="ab-float absolute left-[8%] top-16 h-24 w-24 rounded-3xl bg-brand-yellow/80 shadow-lift" style={{ '--r': '12deg' }} />
          <span className="ab-float-b absolute right-[10%] top-24 h-16 w-16 rounded-2xl bg-brand-green/80 shadow-lift" style={{ '--r': '-10deg' }} />
          <span className="ab-float absolute bottom-12 right-[22%] h-20 w-20 rounded-full bg-brand-yellow/70 shadow-lift" />
          <span className="ab-float-b absolute bottom-16 left-[18%] h-14 w-14 rounded-full bg-brand-dark/80 shadow-lift" />
        </div>

        <Reveal className="container-x relative">
          <h2 className="text-4xl font-extrabold text-brand-dark sm:text-5xl">Let us know what you need.</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-brand-muted">
            A short form is all it takes. We will review it and get back to you personally.
          </p>
          <div className="mt-8">
            <Button to="/request" size="lg" magnetic>
              Request a Service <ArrowRight size={20} />
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
