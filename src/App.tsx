import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { BowlBuilderSection } from './components/BowlBuilderSection';
import { CraftStatementSection } from './components/CraftStatementSection';
import { CrowdMeterBanner } from './components/CrowdMeterBanner';
import { FreshInterludeSection } from './components/FreshInterludeSection';
import { HeritageSupersSection } from './components/HeritageSupersSection';
import { HeroShowcase } from './components/HeroShowcase';
import { MarqueeStrip } from './components/MarqueeStrip';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { OrderDrawer } from './components/OrderDrawer';
import { PromiseSection } from './components/PromiseSection';
import { ReservationModal } from './components/ReservationModal';
import { StationsSection } from './components/StationsSection';
import { VisitFooterSection } from './components/VisitFooterSection';
import { fetchBootstrap, fetchKitchenStatus } from './services/api';
import type {
  BootstrapPayload,
  BowlCalculationResult,
  CartItem,
  MenuItem,
  ShowcaseItem,
} from './types/kitchen';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [data, setData] = useState<BootstrapPayload | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [activeShowcaseIdx, setActiveShowcaseIdx] = useState(0);
  const [bag, setBag] = useState<CartItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [reservationOpen, setReservationOpen] = useState(false);

  const lenisRef = useRef<Lenis | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const loadKitchenData = useCallback(async () => {
    setLoadError(null);
    try {
      const payload = await fetchBootstrap();
      setData(payload);
    } catch (err) {
      setLoadError(
        err instanceof Error
          ? err.message
          : 'Unable to load Ghee & Greens kitchen menu.',
      );
    }
  }, []);

  useEffect(() => {
    loadKitchenData();
  }, [loadKitchenData]);

  // Periodically refresh live OPEN NOW / CLOSED state from Python backend
  useEffect(() => {
    const interval = window.setInterval(async () => {
      try {
        const freshStatus = await fetchKitchenStatus();
        setData((prev) => (prev ? { ...prev, status: freshStatus } : prev));
      } catch {
        // Silent retry on next tick
      }
    }, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  // Initialize Lenis smooth scroll + GSAP ScrollTrigger sync
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Register GSAP ScrollTrigger choreography once data hydrates
  useEffect(() => {
    if (!data || !rootRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Hero bowl scroll-scrubbed rotation & subtle drift
      const heroBowl = document.querySelector<HTMLElement>('.hero-rolling-bowl');
      const heroRing = document.querySelector<HTMLElement>('.hero-rolling-ring');
      if (heroBowl) {
        gsap.to(heroBowl, {
          rotate: 160,
          y: 26,
          ease: 'none',
          scrollTrigger: {
            trigger: '#top',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.7,
          },
        });
      }
      if (heroRing) {
        gsap.to(heroRing, {
          rotate: -90,
          ease: 'none',
          scrollTrigger: {
            trigger: '#top',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.7,
          },
        });
      }

      // 2. Opposing dual-row marquee scroll-parallax boost
      const trackLeft = document.querySelector<HTMLElement>('.marquee-track-left');
      const trackRight = document.querySelector<HTMLElement>('.marquee-track-right');
      if (trackLeft && trackRight) {
        gsap.to(trackLeft, {
          x: -110,
          ease: 'none',
          scrollTrigger: {
            trigger: '.marquee-band',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
        gsap.fromTo(
          trackRight,
          { x: -110 },
          {
            x: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: '.marquee-band',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          },
        );
      }

      // 3. Promise inline bowl medallions + progressive phrase illumination
      const medallions = gsap.utils.toArray<HTMLElement>('.promise-spin-medallion');
      if (medallions.length > 0) {
        gsap.to(medallions, {
          rotate: 220,
          ease: 'none',
          scrollTrigger: {
            trigger: '#promise',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }

      const promiseWords = gsap.utils.toArray<HTMLElement>('.promise-word');
      if (promiseWords.length > 0) {
        gsap.fromTo(
          promiseWords,
          { opacity: 0.34 },
          {
            opacity: 1,
            stagger: 0.14,
            ease: 'none',
            scrollTrigger: {
              trigger: '.promise-headline',
              start: 'top 82%',
              end: 'bottom 45%',
              scrub: 0.5,
            },
          },
        );
      }

      // 4. Five Stations: Pinned horizontal card carousel on desktop (lg+)
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const viewport = document.querySelector<HTMLElement>('.stations-viewport');
        const track = document.querySelector<HTMLElement>('.stations-track');
        const rollingBowl = document.querySelector<HTMLElement>('.stations-rolling-bowl');
        const progressFill = document.querySelector<HTMLElement>('.stations-progress-fill');

        if (!viewport || !track) return;

        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - viewport.clientWidth);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: '#stations',
            start: 'top 64px',
            end: () => `+=${Math.max(700, getScrollDistance() + 260)}`,
            pin: true,
            scrub: 0.85,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.to(
          track,
          {
            x: () => -getScrollDistance(),
            ease: 'none',
          },
          0,
        );

        if (rollingBowl) {
          tl.to(
            rollingBowl,
            {
              rotate: 360,
              ease: 'none',
            },
            0,
          );
        }

        if (progressFill) {
          tl.to(
            progressFill,
            {
              scaleX: 1,
              ease: 'none',
            },
            0,
          );
        }
      });

      // 5. Fresh Interlude: Zooming masked "FRESH" cutout + parallax harvest banner
      const freshMask = document.querySelector<HTMLElement>('.fresh-mask-word');
      const freshBannerImg = document.querySelector<HTMLElement>('.fresh-banner-img');
      const freshAccent = document.querySelector<HTMLElement>('.fresh-spin-accent');

      if (freshMask) {
        gsap.fromTo(
          freshMask,
          { scale: 0.92, letterSpacing: '-0.02em' },
          {
            scale: 1.18,
            letterSpacing: '0.02em',
            ease: 'none',
            scrollTrigger: {
              trigger: '.fresh-interlude',
              start: 'top 85%',
              end: 'center center',
              scrub: 0.75,
            },
          },
        );
      }

      if (freshBannerImg) {
        gsap.fromTo(
          freshBannerImg,
          { scale: 1.12, yPercent: -5 },
          {
            scale: 1,
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: '.fresh-interlude',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.75,
            },
          },
        );
      }

      if (freshAccent) {
        gsap.to(freshAccent, {
          rotate: 200,
          ease: 'none',
          scrollTrigger: {
            trigger: '.fresh-interlude',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }

      // 6. Craft Statement: Parallax floating culinary cards
      gsap.utils.toArray<HTMLElement>('.craft-float-up').forEach((card) => {
        gsap.fromTo(
          card,
          { y: 28 },
          {
            y: -26,
            ease: 'none',
            scrollTrigger: {
              trigger: '.craft-section',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('.craft-float-up-slow').forEach((card) => {
        gsap.fromTo(
          card,
          { y: 18 },
          {
            y: -14,
            ease: 'none',
            scrollTrigger: {
              trigger: '.craft-section',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('.craft-float-down').forEach((card) => {
        gsap.fromTo(
          card,
          { y: -22 },
          {
            y: 26,
            ease: 'none',
            scrollTrigger: {
              trigger: '.craft-section',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          },
        );
      });

      // 7. Clean staggered section reveals
      gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((el) => {
        gsap.from(el, {
          y: 18,
          duration: 0.6,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 95%',
            once: true,
          },
        });
      });
    }, rootRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [data]);

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -64, duration: 0.95 });
    } else {
      const top = Math.max(
        0,
        target.getBoundingClientRect().top + window.scrollY - 64,
      );
      window.scrollTo({ top, behavior: 'smooth' });
    }
    window.setTimeout(() => ScrollTrigger.refresh(), 350);
  }, []);

  const addItemToBag = useCallback((incoming: Omit<CartItem, 'quantity'>) => {
    setBag((prev) => {
      const existing = prev.find((item) => item.key === incoming.key);
      if (existing) {
        return prev.map((item) =>
          item.key === incoming.key
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { ...incoming, quantity: 1 }];
    });
    setDrawerOpen(true);
  }, []);

  const handleAddShowcaseItem = useCallback(
    (item: ShowcaseItem) => {
      addItemToBag({
        key: `showcase:${item.id}`,
        name: item.title,
        subtitle: `${item.category} · ${item.spice_level}`,
        price: item.price,
        calories: item.calories,
        protein_g: item.protein_g,
        image_url: item.image_url,
      });
    },
    [addItemToBag],
  );

  const handleAddMenuItem = useCallback(
    (item: MenuItem) => {
      addItemToBag({
        key: `menu:${item.id}`,
        name: item.name,
        subtitle: item.dietary.join(' · ') || item.category,
        price: item.price,
        calories: item.calories,
        protein_g: item.protein_g,
        image_url: item.image_url,
      });
    },
    [addItemToBag],
  );

  const handleAddCustomBowl = useCallback(
    (result: BowlCalculationResult) => {
      const ids = [
        result.base.id,
        result.protein.id,
        ...result.toppings.map((t) => t.id),
        ...result.dressings.map((d) => d.id),
      ].join('|');

      addItemToBag({
        key: `custom:${ids}`,
        name: `Custom ${result.protein.name} Bowl`,
        subtitle: result.summary_label,
        price: result.total_price,
        calories: result.calories,
        protein_g: result.protein_g,
      });
    },
    [addItemToBag],
  );

  const handleUpdateQty = useCallback((key: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const handleRemoveItem = useCallback((key: string) => {
    setBag((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const handleClearBag = useCallback(() => {
    setBag([]);
  }, []);

  const totalBagCount = bag.reduce((sum, item) => sum + item.quantity, 0);

  const handleHeaderOrderClick = () => {
    setDrawerOpen(true);
  };

  if (loadError) {
    return (
      <div className="min-h-screen bg-[#FAF7F0] text-[#102820] flex items-center justify-center p-6">
        <div className="max-w-md w-full border border-[#0F3D2E]/20 bg-[#F2ECE0] p-8 text-center">
          <div className="font-mono-tabular text-xs tracking-[0.14em] text-[#4A6358]">
            GHEE &amp; GREENS KITCHEN
          </div>
          <h1 className="mt-2 font-display text-2xl font-semibold text-[#102820]">
            Kitchen Menu Unavailable
          </h1>
          <p className="mt-2 text-sm text-[#4A6358]">{loadError}</p>
          <button
            type="button"
            onClick={loadKitchenData}
            className="mt-6 px-5 py-2.5 bg-[#0F3D2E] text-[#FAF7F0] font-mono-tabular text-xs tracking-[0.12em] cursor-pointer"
          >
            RETRY CONNECTION
          </button>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-[#FAF7F0] text-[#102820] flex items-center justify-center p-6">
        <div className="text-center">
          <div className="font-display text-3xl font-semibold text-[#0F3D2E]">
            Ghee &amp; Greens
          </div>
          <div className="mt-2 font-mono-tabular text-xs tracking-[0.16em] text-[#4A6358]">
            WARMING THE TANDOOR...
          </div>
        </div>
      </div>
    );
  }

  const paneerImg = data.showcase[0]?.image_url;
  const moongImg = data.showcase[1]?.image_url;
  const elixirImg = data.showcase[5]?.image_url;

  return (
    <div ref={rootRef} className="min-h-screen bg-[#FAF7F0] text-[#102820]">
      <CrowdMeterBanner onOpenReservation={() => setReservationOpen(true)} />

      <Navbar
        status={data.status}
        bagCount={totalBagCount}
        onNavigate={scrollToSection}
        onOrderClick={handleHeaderOrderClick}
        onOpenReservation={() => setReservationOpen(true)}
      />

      <main>
        <HeroShowcase
          items={data.showcase}
          activeIndex={activeShowcaseIdx}
          status={data.status}
          onSelectIndex={setActiveShowcaseIdx}
          onAddShowcaseItem={handleAddShowcaseItem}
          onJumpToBuild={() => scrollToSection('build')}
        />

        <MarqueeStrip />

        <PromiseSection
          paneerImage={paneerImg}
          moongImage={moongImg}
          elixirImage={elixirImg}
        />

        <StationsSection stations={data.stations} bowlImage={paneerImg} />

        <FreshInterludeSection bannerImage={moongImg} accentImage={elixirImg} />

        <BowlBuilderSection
          options={data.builder}
          onAddCustomBowl={handleAddCustomBowl}
        />

        <HeritageSupersSection supers={data.supers} />

        <MenuSection
          categories={data.menu.categories}
          initialItems={data.menu.items}
          onAddMenuItem={handleAddMenuItem}
        />

        <CraftStatementSection />
      </main>

      <VisitFooterSection status={data.status} onNavigate={scrollToSection} />

      <OrderDrawer
        isOpen={drawerOpen}
        items={bag}
        onClose={() => setDrawerOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearBag={handleClearBag}
        onJumpToSection={scrollToSection}
      />

      <ReservationModal
        isOpen={reservationOpen}
        onClose={() => setReservationOpen(false)}
        crowdStatus={null}
      />
    </div>
  );
}
