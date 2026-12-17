import { useState, useRef, useEffect, useCallback } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type TestimonialVideo = {
  vimeoId: string;
  title?: string;
  subtitle?: string;
  tag?: string;
};

const DEFAULT_VIDEOS: TestimonialVideo[] = [
  { vimeoId: "1256122888" },
  { vimeoId: "1256122880" },
  { vimeoId: "1256122876" },
  { vimeoId: "1256122852" },
  { vimeoId: "1256122845" },
  { vimeoId: "1256122782" },
  { vimeoId: "1256122780" },
  { vimeoId: "1256122735" },
  { vimeoId: "1256122737" },
  { vimeoId: "1256122734" },
];

type TestimonialParticleRoadProps = {
  videosSectionLabel?: string;
  videosSectionTitle?: string;
  videosSectionDescription?: string;
  videos?: TestimonialVideo[];
  label?: string;
  quote?: string;
  name?: string;
  role?: string;
  company?: string;
  avatarSrc?: string;
  avatarAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const TestimonialParticleRoad = ({
  videosSectionLabel = "BEISPIELVIDEOS & SOCIAL MEDIA",
  videosSectionTitle = "Beispielvideos unserer Social-Media-Arbeit bei Kunden",
  videosSectionDescription = "Sieh selbst, wie Handwerksbetriebe mit unseren Social-Media-Videos Sichtbarkeit aufbauen und authentisch auftreten.",
  videos = DEFAULT_VIDEOS,
  label = "PERSÖNLICH. NICHT AUSTAUSCHBAR.",
  quote = "Wir wollen Handwerksbetriebe so präsentieren, wie sie es verdient haben: mit echten Mitarbeitern, echten Projekten und einer professionellen Außendarstellung.",
  name = "Abdullah Keser",
  role = "Geschäftsführer",
  company = "Marketing Werk GmbH",
  avatarSrc = "https://werk-that-works.lovable.app/__l5e/assets-v1/f7b29f25-4651-4bfc-a691-0267eeb6a7a3/team5.webp",
  avatarAlt = "Abdullah Keser - Geschäftsführer Marketing Werk GmbH",
  ariaLabel,
  className,
}: TestimonialParticleRoadProps) => {
  const reduce = useReducedMotion();
  const { slow, ease, distance } = useKitMotion();
  const text = quote.trim().replace(/^["“”']+|["“”']+$/g, "");
  const meta = [role, company].filter(Boolean).join(", ");

  const scrollRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = useCallback(() => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);

    const children = Array.from(scrollRef.current.children) as HTMLElement[];
    if (children.length > 0) {
      const firstChild = children[0];
      const gap = 24;
      const itemWidth = firstChild.offsetWidth + gap;
      const index = Math.round(scrollLeft / itemWidth);
      setCurrentIndex(Math.min(Math.max(index, 0), videos.length - 1));
    }
  }, [videos.length]);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState]);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const firstChild = container.children[0] as HTMLElement;
    const cardWidth = firstChild?.offsetWidth || 300;
    const scrollAmount = (cardWidth + 24) * (direction === "left" ? -1 : 1);
    container.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  const scrollToIndex = (index: number) => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const firstChild = container.children[0] as HTMLElement;
    const cardWidth = firstChild?.offsetWidth || 300;
    const scrollAmount = (cardWidth + 24) * index;
    container.scrollTo({ left: scrollAmount, behavior: "smooth" });
  };

  return (
    <section
      aria-label={ariaLabel ?? videosSectionTitle ?? "Beispielvideos unserer Social-Media-Arbeit"}
      className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        {/* Videos Header */}
        <div className="flex flex-col items-center text-center">
          {videosSectionLabel && (
            <div className="flex items-center gap-[0.625rem] mb-[clamp(0.5rem,1vw,0.75rem)]">
              <div aria-hidden="true" className="size-[0.5rem] shrink-0 rounded-full bg-accent" />
              <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)] text-muted-foreground [overflow-wrap:anywhere]">
                {videosSectionLabel}
              </p>
            </div>
          )}
          {videosSectionTitle && (
            <TerminalTitleSweep
              text={videosSectionTitle}
              className="mx-auto max-w-[18em] text-balance text-center text-[length:var(--text-h1)] leading-[1] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
            />
          )}
          {videosSectionDescription && (
            <p className="mt-[clamp(1rem,1.8vw,1.5rem)] max-w-2xl text-pretty text-center text-[length:var(--text-body-lg)] leading-[1.4] tracking-[0.02em] text-muted-foreground [overflow-wrap:anywhere]">
              {videosSectionDescription}
            </p>
          )}
        </div>

        {/* Videos Carousel */}
        {videos && videos.length > 0 && (
          <div className="relative w-full mt-[clamp(2rem,4vw,3.5rem)]">
            {/* Top Navigation & Counter Controls */}
            <div className="mb-4 flex items-center justify-between px-2">
              <div className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                <span className="text-foreground">{String(currentIndex + 1).padStart(2, "0")}</span>
                <span className="opacity-40"> / </span>
                <span className="opacity-60">{String(videos.length).padStart(2, "0")}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scroll("left")}
                  disabled={!canScrollLeft}
                  aria-label="Vorheriges Video"
                  className="inline-flex size-10 items-center justify-center rounded-full border border-border/60 bg-card/90 text-foreground transition-all duration-200 hover:bg-accent hover:text-accent-foreground hover:border-accent disabled:opacity-30 disabled:pointer-events-none shadow-sm cursor-pointer"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scroll("right")}
                  disabled={!canScrollRight}
                  aria-label="Nächstes Video"
                  className="inline-flex size-10 items-center justify-center rounded-full border border-border/60 bg-card/90 text-foreground transition-all duration-200 hover:bg-accent hover:text-accent-foreground hover:border-accent disabled:opacity-30 disabled:pointer-events-none shadow-sm cursor-pointer"
                >
                  <ChevronRight className="size-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Track */}
            <div
              ref={scrollRef}
              onScroll={updateScrollState}
              className="flex w-full gap-6 overflow-x-auto pb-6 pt-2 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            >
              {videos.map((video, idx) => (
                <motion.div
                  key={video.vimeoId || idx}
                  initial={reduce ? false : { opacity: 0, y: distance }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                  transition={{ duration: slow, ease, delay: Math.min(idx * 0.05, 0.4) }}
                  className="w-[260px] sm:w-[290px] md:w-[320px] shrink-0 snap-start"
                >
                  <div className="kit-card relative aspect-[9/16] w-full overflow-hidden rounded-[var(--radius-card)] bg-black/90 border border-border/50 shadow-xl transition-all duration-300 hover:border-accent/50 hover:shadow-2xl">
                    <iframe
                      src={`https://player.vimeo.com/video/${video.vimeoId}?badge=0&autopause=0&player_id=0&app_id=58479`}
                      className="absolute inset-0 size-full border-0"
                      allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
                      title={video.title || `Video ${idx + 1}`}
                      allowFullScreen
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Bottom Pagination Dots */}
            {videos.length > 1 && (
              <div className="mt-2 flex items-center justify-center gap-2">
                {videos.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => scrollToIndex(idx)}
                    aria-label={`Gehe zu Video ${idx + 1}`}
                    className={cn(
                      "h-2 rounded-full transition-all duration-300 cursor-pointer",
                      currentIndex === idx
                        ? "w-8 bg-accent"
                        : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/60"
                    )}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Founder Quote */}
        <motion.figure
          initial={reduce ? false : { opacity: 0, y: distance }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
          transition={{ duration: slow, ease, delay: 0.2 }}
          className="kit-card relative mt-[clamp(3rem,6vw,4.5rem)] flex w-full flex-col items-center text-center p-[clamp(2rem,4vw,3.5rem)] overflow-hidden"
        >
          {label && (
            <div className="flex items-center gap-[0.625rem] mb-[clamp(1rem,2vw,1.5rem)]">
              <div aria-hidden="true" className="size-[0.5rem] shrink-0 rounded-full bg-accent" />
              <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)] text-muted-foreground [overflow-wrap:anywhere]">
                {label}
              </p>
            </div>
          )}
          <blockquote className="max-w-[28em]">
            <TerminalTitleSweep
              tag="p"
              text={`“${text}”`}
              className="text-balance text-[length:var(--text-h2)] leading-[1.15] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] text-card-foreground [overflow-wrap:anywhere]"
            />
          </blockquote>
          <figcaption className="mt-[clamp(1.75rem,3vw,2.5rem)] flex w-full max-w-md flex-col items-center justify-center gap-3 border-t border-border/60 pt-[clamp(1.25rem,2vw,1.75rem)] text-center sm:flex-row sm:text-left">
            {avatarSrc && (
              <Media
                src={avatarSrc}
                alt={avatarAlt ?? name}
                loading="lazy"
                decoding="async"
                className="size-[3.25rem] shrink-0 rounded-full border border-border/50 object-cover shadow-sm"
              />
            )}
            <div className="flex min-w-0 flex-col items-center gap-0.5 sm:items-start">
              <p className="text-[length:var(--text-body-lg)] font-medium leading-[1.2] text-card-foreground [overflow-wrap:anywhere]">
                {name}
              </p>
              {meta && (
                <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.3] tracking-[var(--label-tracking)] text-muted-foreground [overflow-wrap:anywhere]">
                  {meta}
                </p>
              )}
            </div>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
};

export default TestimonialParticleRoad;
