import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type TestimonialVideo = {
  vimeoId: string;
  title: string;
  subtitle?: string;
  tag?: string;
};

const DEFAULT_VIDEOS: TestimonialVideo[] = [
  {
    vimeoId: "1256122888",
    title: "Kundenstimme Handwerksbetrieb",
    subtitle: "Erfahrungen mit unserer Social-Media-Betreuung",
    tag: "Kundenstimme",
  },
  {
    vimeoId: "1256122880",
    title: "Fallstudie & Praxis-Einblick",
    subtitle: "Monatliche Medientage & Veröffentlichung",
    tag: "Fallstudie",
  },
  {
    vimeoId: "1256122876",
    title: "Praxisbericht Handwerk",
    subtitle: "Authentische Videoaufnahmen vor Ort",
    tag: "Kundenstimme",
  },
  {
    vimeoId: "1256122852",
    title: "Projekt-Einblick vor Ort",
    subtitle: "Authentischer Content auf der Baustelle",
    tag: "Fallstudie",
  },
  {
    vimeoId: "1256122845",
    title: "Mitarbeiter-Gewinnung & Recruiting",
    subtitle: "Qualifizierte Bewerber durch Social Media",
    tag: "Recruiting",
  },
  {
    vimeoId: "1256122782",
    title: "Kunden-Erfahrungsbericht",
    subtitle: "Nachhaltiges Wachstum & Markenaufbau",
    tag: "Kundenstimme",
  },
  {
    vimeoId: "1256122780",
    title: "Erfolgsstory Handwerk",
    subtitle: "Sichtbarkeit in der Region steigern",
    tag: "Erfolgsstory",
  },
  {
    vimeoId: "1256122735",
    title: "Social Media im Alltag",
    subtitle: "Professionelle Betreuung & Content-Erstellung",
    tag: "Fallstudie",
  },
  {
    vimeoId: "1256122737",
    title: "Unternehmensporträt",
    subtitle: "Einblick in Team & Arbeitsweise",
    tag: "Kundenstimme",
  },
  {
    vimeoId: "1256122734",
    title: "Praxisbeispiel Handwerksleistung",
    subtitle: "Moderne Präsentation traditionellen Handwerks",
    tag: "Fallstudie",
  },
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
  videosSectionLabel = "KUNDENSTIMMEN & FALLSTUDIEN",
  videosSectionTitle = "Echte Ergebnisse & Praxisberichte unserer Kunden",
  videosSectionDescription = "Sieh selbst, wie Handwerksbetriebe mit unserer Social-Media-Betreuung Sichtbarkeit aufbauen und neue Ergebnisse erzielen.",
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

  return (
    <section aria-label={ariaLabel ?? videosSectionTitle ?? "Kundenstimmen und Fallstudien"} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        {/* Videos Header & Grid */}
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

          {/* Videos Grid */}
          {videos && videos.length > 0 && (
            <div className="mt-[clamp(2.5rem,5vw,4rem)] grid w-full grid-cols-1 gap-[var(--gap)] sm:grid-cols-2 lg:grid-cols-3">
              {videos.map((video, idx) => (
                <motion.article
                  key={video.vimeoId || idx}
                  initial={reduce ? false : { opacity: 0, y: distance }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                  transition={{ duration: slow, ease, delay: idx * 0.1 }}
                  className="kit-card @container flex h-full flex-col p-[clamp(1.25rem,2vw,1.5rem)]"
                >
                  <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[calc(var(--radius-card)-0.5rem)] bg-black/90 border border-border/40 shadow-md">
                    <iframe
                      src={`https://player.vimeo.com/video/${video.vimeoId}?badge=0&autopause=0&player_id=0&app_id=58479`}
                      className="absolute inset-0 size-full border-0"
                      allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
                      title={video.title}
                      allowFullScreen
                    />
                  </div>
                  <div className="flex min-w-0 flex-col gap-2 pt-4 text-left">
                    {video.tag && (
                      <div className="flex">
                        <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-button)] bg-accent/15 px-2.5 py-0.5 font-mono text-[0.75rem] font-semibold uppercase tracking-[var(--label-tracking)] text-accent-foreground border border-accent/25">
                          <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-accent" />
                          {video.tag}
                        </span>
                      </div>
                    )}
                    <h3 className="text-[length:var(--text-body-lg)] font-[family:var(--font-heading)] font-[var(--heading-weight)] leading-[1.35] tracking-[-0.01em] text-card-foreground [overflow-wrap:anywhere]">
                      {video.title}
                    </h3>
                    {video.subtitle && (
                      <p className="text-[length:var(--text-body)] leading-[1.4] tracking-[0.01em] text-muted-foreground [overflow-wrap:anywhere]">
                        {video.subtitle}
                      </p>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>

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
