"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Media from "@/components/kit/Media";
import { usePreloadImages } from "@/components/kit/kitMotion";
import { useFullBleed } from "@/components/kit/useFullBleed";

gsap.registerPlugin(Draggable, InertiaPlugin, CustomEase, ScrollTrigger);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const EASE = CustomEase.create("arc-carousel", "0.25, 0.1, 0, 1");
const DURATION = 1;

export type CardWheelSliderItem = {
  title: string;
  description?: string;
  imageSrc?: string;
  videoSrc?: string;
  badge?: string;
};

export type CardWheelControls = {
  prev: () => void;
  next: () => void;
  goTo: (index: number) => void;
  active: number;
  count: number;
};

interface CardWheelSliderProps {
  items?: CardWheelSliderItem[];
  className?: string;
  renderItem?: (index: number) => ReactNode;
  renderControls?: (controls: CardWheelControls) => ReactNode;
  introStagger?: number;
  introStart?: string;
  controlsDelay?: number;
  carouselLabel?: string;
  slidesLabel?: string;
  previousLabel?: string;
  nextLabel?: string;
  showDescription?: boolean;
  centerText?: boolean;
  maskControls?: boolean;
}

const DEFAULT_ITEMS: CardWheelSliderItem[] = [
  {
    title: "Monatliche Medientage",
    description: "Unsere Videografen kommen regelmäßig direkt in deinen Betrieb oder auf die Baustelle.",
    imageSrc: "https://werk-that-works.lovable.app/__l5e/assets-v1/89b9a9ea-351b-4032-8348-92fd6ed539dc/content.webp",
    badge: "Vor Ort",
  },
  {
    title: "Video- & Fotoproduktion",
    description: "Professionelle Aufnahmen deiner Mitarbeiter, Projekte und Arbeitsabläufe.",
    imageSrc: "https://werk-that-works.lovable.app/__l5e/assets-v1/7882a696-32d3-426c-83a1-e3905b64cbbf/werk-reel-01.webp",
    badge: "High-End",
  },
  {
    title: "Reels & Karussells",
    description: "Kurzvideos und Beiträge, die deinen Handwerksbetrieb professionell präsentieren.",
    imageSrc: "https://werk-that-works.lovable.app/__l5e/assets-v1/d32ef3fa-b6be-41b0-9dac-b1de45aaa1e1/werk-reel-02.webp",
    badge: "Social Media",
  },
  {
    title: "Redaktionsplanung & Texte",
    description: "Passende Themen und formulierte Beiträge mit klarem Konzept.",
    imageSrc: "https://werk-that-works.lovable.app/__l5e/assets-v1/1de86e79-2c90-4c2d-93cc-85949aa6b07f/werk-reel-04.webp",
    badge: "Strategie",
  },
  {
    title: "Facebook & Instagram",
    description: "Strukturierte Betreuung deiner Social-Media-Kanäle.",
    imageSrc: "https://werk-that-works.lovable.app/__l5e/assets-v1/00efbc80-e6f5-43e0-892e-3412d74e49b2/werk-reel-05.webp",
    badge: "Kanäle",
  },
  {
    title: "Google-Unternehmensprofil",
    description: "Optimierung und Pflege deiner Unternehmensdarstellung bei Google.",
    imageSrc: "https://werk-that-works.lovable.app/__l5e/assets-v1/dc392441-65c0-4c89-887e-e77b4d9f9039/werk-reel-06.webp",
    badge: "Google",
  },
];

const mod = (value: number, total: number) => ((value % total) + total) % total;

const nearestDelta = (index: number, real: number, total: number) => index - (real - Math.round((real - index) / total) * total);

const CardWheelSlider = ({
  items = DEFAULT_ITEMS,
  className = "",
  renderItem,
  renderControls,
  introStagger = 0.08,
  introStart = "top 80%",
  controlsDelay = 0.9,
  carouselLabel = "Karussell",
  slidesLabel = "Folien",
  previousLabel = "Vorheriges Bild",
  nextLabel = "Nächstes Bild",
  showDescription = true,
  centerText = false,
  maskControls = false,
}: CardWheelSliderProps) => {
  const bleedRef = useRef<HTMLDivElement>(null);
  useFullBleed(bleedRef);
  const containerRef = useRef<HTMLDivElement>(null);
  usePreloadImages(containerRef, "150%");
  const trackRef = useRef<HTMLDivElement>(null);
  const proxyRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const introPlayed = useRef(false);
  const indexRef = useRef(0);
  const goRef = useRef<(target: "prev" | "next" | number) => void>(() => {});
  const go = useCallback((target: "prev" | "next" | number) => goRef.current(target), []);
  const [active, setActive] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [layout, setLayout] = useState({ width: 0, step: 18 });

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    let timer: ReturnType<typeof setTimeout>;
    const update = () =>
      setLayout((prev) => (prev.width === window.innerWidth ? prev : { width: window.innerWidth, step: query.matches ? 12 : 18 }));
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(update, 200);
    };
    update();
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const count = items.length;
  const total = Math.ceil(Math.floor(360 / layout.step) / count) * count;

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    const proxy = proxyRef.current;
    const controls = controlsRef.current;
    if (!container || !track || !proxy || !controls || !layout.width) return;

    const ctx = gsap.context(() => {
      const step = layout.step;
      const cards = Array.from(track.children) as HTMLElement[];
      if (!cards.length) return;

      const itemWidth = cards[0].offsetWidth;
      const itemHeight = cards[0].offsetHeight;
      const originY = parseFloat(getComputedStyle(cards[0]).transformOrigin.split(" ")[1]) || itemHeight * 3.75;
      const proxyRadius = Math.max(0, originY - itemHeight / 2) + Math.max(itemWidth, itemHeight) * 0.525;
      const containerRect = container.getBoundingClientRect();
      const trackRect = track.getBoundingClientRect();

      gsap.set(proxy, {
        width: proxyRadius * 2,
        height: proxyRadius * 2,
        left: trackRect.left + trackRect.width / 2 - containerRect.left,
        top: trackRect.top - containerRect.top + originY - proxyRadius,
        xPercent: -50,
        rotation: -indexRef.current * step,
      });

      const setters = cards.map((card) => gsap.quickSetter(card, "rotation", "deg"));
      const getIndex = () => -(gsap.getProperty(proxy, "rotation") as number) / step;
      const spread = { value: introPlayed.current ? 1 : 0 };

      let settled = indexRef.current;
      setActive(mod(settled, count));

      const commit = (index: number) => {
        if (index === settled) return;
        settled = index;
        indexRef.current = index;
        setActive(mod(index, count));
      };

      const render = () => {
        const real = getIndex();
        setters.forEach((set, index) => set(nearestDelta(index, real, total) * step * spread.value));
      };

      const onDrag = () => {
        render();
        const real = getIndex();
        if (Math.abs(real - settled) > 0.6) commit(Math.round(real));
      };

      const tweenTo = (index: number) => {
        commit(index);
        gsap.to(proxy, { rotation: -index * step, duration: DURATION, ease: EASE, onUpdate: render, overwrite: true });
      };

      goRef.current = (target) => {
        if (spread.value < 1 || draggable.isPressed) return;
        if (target === "prev" || target === "next") {
          tweenTo(settled + (target === "next" ? 1 : -1));
          return;
        }
        const delta = mod(target - settled, count);
        tweenTo(settled + (delta > count / 2 ? delta - count : delta));
      };

      const [draggable] = Draggable.create(proxy, {
        type: "rotation",
        trigger: [proxy, ...cards],
        inertia: true,
        throwResistance: 2000,
        dragResistance: 0.05,
        maxDuration: 1,
        minDuration: 0.5,
        edgeResistance: 0.75,
        overshootTolerance: 0,
        snap: (value: number) => Math.round(value / step) * step,
        onDrag,
        onThrowUpdate: () => {
          render();
          commit(Math.round(-draggable.endRotation / step));
        },
        onThrowComplete: () => {
          render();
          commit(Math.round(getIndex()));
        },
        onPress: () => setIsDragging(true),
        onRelease: () => {
          setIsDragging(false);
          if (!draggable.isThrowing) tweenTo(settled);
        },
      });

      render();

      if (!introPlayed.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const panels = cards.map((card) => card.firstElementChild);
        draggable.disable();
        gsap.set(cards, { autoAlpha: 0 });
        gsap.set(panels, { scale: 0.85 });
        gsap.set(controls, { autoAlpha: 0, y: 20 });
        gsap
          .timeline({
            scrollTrigger: { trigger: container, start: introStart, toggleActions: "play none none none" },
            defaults: { ease: "expo.out" },
            onComplete: () => {
              introPlayed.current = true;
              draggable.enable();
            },
          })
          .to(spread, { value: 1, duration: 1.6, ease: "expo.inOut", onUpdate: render })
          .to(cards, { autoAlpha: 1, duration: 0.6, stagger: (index) => Math.abs(nearestDelta(index, 0, total)) * introStagger }, 0)
          .to(panels, { scale: 1, duration: 1.2, stagger: (index) => Math.abs(nearestDelta(index, 0, total)) * introStagger }, 0)
          .to(controls, { autoAlpha: 1, y: 0, duration: 0.8 }, controlsDelay);
      } else {
        spread.value = 1;
        introPlayed.current = true;
        render();
      }

      return () => draggable.kill();
    }, container);

    return () => {
      gsap.killTweensOf(proxy);
      ctx.revert();
    };
  }, [layout, total, count, introStagger, introStart, controlsDelay]);

  const controlsNode = (
    <div ref={controlsRef} className="relative z-10 flex items-center justify-center gap-4 mt-4">
      {renderControls ? (
        // eslint-disable-next-line react-hooks/refs
        renderControls({ prev: () => go("prev"), next: () => go("next"), goTo: (index) => go(index), active, count })
      ) : (
        <>
          <button
            type="button"
            aria-label={previousLabel}
            onClick={() => goRef.current("prev")}
            className="flex items-center justify-center size-10 cursor-pointer rounded-[var(--radius-button)] bg-deep-foreground/10 text-deep-foreground hover:bg-deep-foreground/20 border border-deep-foreground/15 transition-colors"
          >
            <ArrowLeft className="size-5 text-deep-foreground" strokeWidth={1.5} />
          </button>
          <div className="flex items-center gap-2 h-10 px-4 rounded-[var(--radius-button)] bg-deep-foreground/10 border border-deep-foreground/15 backdrop-blur-md">
            {items.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Gehe zu Folie ${index + 1}`}
                aria-current={index === active}
                onClick={() => goRef.current(index)}
                className={cn(
                  "size-2.5 cursor-pointer rounded-full transition-all duration-200",
                  index === active ? "bg-accent w-6" : "bg-deep-foreground/30 hover:bg-deep-foreground/50"
                )}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label={nextLabel}
            onClick={() => goRef.current("next")}
            className="flex items-center justify-center size-10 cursor-pointer rounded-[var(--radius-button)] bg-deep-foreground/10 text-deep-foreground hover:bg-deep-foreground/20 border border-deep-foreground/15 transition-colors"
          >
            <ArrowRight className="size-5 text-deep-foreground" strokeWidth={1.5} />
          </button>
        </>
      )}
    </div>
  );

  const wheel = (
    <div
      ref={containerRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={carouselLabel}
      className={cn(
        "relative flex w-full flex-col items-center gap-8 overflow-hidden pt-8 pb-8 md:pt-24 md:pb-24 antialiased [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] md:[mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent),linear-gradient(to_bottom,black_85%,transparent)] [mask-composite:intersect]",
        isDragging ? "cursor-grabbing" : "cursor-grab",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div ref={proxyRef} className="pointer-events-auto absolute rounded-full opacity-0" />
      </div>
      <div ref={trackRef} role="group" aria-label={slidesLabel} className="relative flex max-w-full touch-pan-y select-none items-center justify-center">
        {Array.from({ length: total }, (_, index) => {
          const item = items[index % count];
          return (
            <div
              key={index}
              aria-hidden={index >= count}
              className={cn("flex-none origin-[50%_475%] md:origin-[50%_375%] will-change-transform", index === 0 ? "relative" : "absolute")}
            >
              {renderItem ? (
                <div className="rounded-[var(--radius-card)] overflow-hidden min-w-0">{renderItem(index % count)}</div>
              ) : (
                <div className="flex w-76 sm:w-88 md:w-96 max-w-[calc(100vw-2.5rem)] flex-col gap-3 xl:gap-4 p-4 md:p-5 card rounded-[var(--radius-card)] bg-[color-mix(in_srgb,var(--deep-foreground)_8%,var(--deep))] border border-deep-foreground/15 text-deep-foreground shadow-2xl backdrop-blur-md min-w-0 overflow-hidden">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-image)] bg-black/20">
                    {item.videoSrc ? (
                      <video src={item.videoSrc} className="absolute inset-0 h-full w-full object-cover" autoPlay loop muted playsInline />
                    ) : item.imageSrc ? (
                      <Media src={item.imageSrc} alt={item.title} draggable={false} className="absolute inset-0 h-full w-full object-cover" />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-accent/10 text-accent font-mono text-sm">
                        {item.badge ?? "Handwerk"}
                      </div>
                    )}
                    {item.badge && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 text-xs font-mono font-semibold rounded-full bg-deep/80 text-deep-foreground backdrop-blur-md border border-deep-foreground/20">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <div className={cn("flex flex-col gap-1.5 px-1 py-1 min-w-0", centerText && "items-center text-center")}>
                    <h3 className="text-[length:var(--text-h3)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] leading-tight tracking-[var(--heading-tracking)] text-deep-foreground min-w-0 break-words [overflow-wrap:anywhere] [word-break:break-word] hyphens-auto">
                      {item.title}
                    </h3>
                    {showDescription && item.description && (
                      <p className="text-xs md:text-sm text-deep-foreground/75 leading-relaxed text-pretty min-w-0 break-words [overflow-wrap:anywhere]">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      {maskControls && controlsNode}
    </div>
  );

  return (
    <div ref={bleedRef} className="relative mx-[calc(50%-50vw+var(--sbw,0px)/2)] w-[calc(100vw-var(--sbw,0px))] max-w-none">
      {maskControls ? (
        wheel
      ) : (
        <div className="relative flex w-full flex-col items-center">
          {wheel}
          {controlsNode}
        </div>
      )}
    </div>
  );
};

export default CardWheelSlider;
