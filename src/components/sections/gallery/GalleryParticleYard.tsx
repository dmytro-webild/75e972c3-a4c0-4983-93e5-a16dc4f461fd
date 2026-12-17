import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import NickhoOdometer from "@/components/kit/NickhoOdometer";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import CardWheelSlider, { type CardWheelSliderItem } from "@/components/animation/CardWheelSlider";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Stat = { value: number | string; prefix?: string; suffix?: string; label: string };

type GalleryParticleYardProps = {
  label?: string;
  title?: string;
  description?: string;
  items?: Stat[];
  galleryItems?: CardWheelSliderItem[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_GALLERY_ITEMS: CardWheelSliderItem[] = [
  {
    title: "Monatliche Medientage",
    description: "Unsere Videografen kommen regelmäßig direkt in deinen Betrieb oder auf die Baustelle.",
    imageSrc: "https://werk-that-works.lovable.app/__l5e/assets-v1/89b9a9ea-351b-4032-8348-92fd6ed539dc/content.webp?_wi=1",
    badge: "Vor Ort",
  },
  {
    title: "Video- & Fotoproduktion",
    description: "Professionelle Aufnahmen deiner Mitarbeiter, Projekte und Arbeitsabläufe.",
    imageSrc: "https://werk-that-works.lovable.app/__l5e/assets-v1/7882a696-32d3-426c-83a1-e3905b64cbbf/werk-reel-01.webp?_wi=1",
    badge: "High-End",
  },
  {
    title: "Reels & Karussells",
    description: "Kurzvideos und Beiträge, die deinen Handwerksbetrieb professionell präsentieren.",
    imageSrc: "https://werk-that-works.lovable.app/__l5e/assets-v1/d32ef3fa-b6be-41b0-9dac-b1de45aaa1e1/werk-reel-02.webp?_wi=1",
    badge: "Social Media",
  },
  {
    title: "Redaktionsplanung & Texte",
    description: "Passende Themen und formulierte Beiträge mit klarem Konzept.",
    imageSrc: "https://werk-that-works.lovable.app/__l5e/assets-v1/1de86e79-2c90-4c2d-93cc-85949aa6b07f/werk-reel-04.webp?_wi=1",
    badge: "Strategie",
  },
  {
    title: "Facebook & Instagram",
    description: "Strukturierte Betreuung deiner Social-Media-Kanäle.",
    imageSrc: "https://werk-that-works.lovable.app/__l5e/assets-v1/00efbc80-e6f5-43e0-892e-3412d74e49b2/werk-reel-05.webp?_wi=1",
    badge: "Kanäle",
  },
  {
    title: "Google-Unternehmensprofil",
    description: "Optimierung und Pflege deiner Unternehmensdarstellung bei Google.",
    imageSrc: "https://werk-that-works.lovable.app/__l5e/assets-v1/dc392441-65c0-4c89-887e-e77b4d9f9039/werk-reel-06.webp?_wi=1",
    badge: "Google",
  },
  {
    title: "Authentische Einblicke",
    description: "Interessenten bekommen einen realistischen Einblick in deine Arbeit.",
    imageSrc: "https://werk-that-works.lovable.app/__l5e/assets-v1/4dc7dc15-476f-4f56-af2f-fb7f0c51d06b/pain-unanswered.webp?_wi=1",
    badge: "Einblicke",
  },
  {
    title: "Regionale Präsenz",
    description: "Regelmäßige, hochwertige Inhalte halten deinen Betrieb dauerhaft präsent.",
    imageSrc: "https://werk-that-works.lovable.app/__l5e/assets-v1/6231e7ad-e5eb-4c2b-b6aa-7eb972ab2dd8/pain-sidelined.webp?_wi=1",
    badge: "Sichtbarkeit",
  },
  {
    title: "Mitarbeitergewinnung",
    description: "Potenzielle Mitarbeiter sehen, wie ihr arbeitet und wer zum Team gehört.",
    imageSrc: "https://werk-that-works.lovable.app/__l5e/assets-v1/02a714c0-7e2d-4da8-bf92-9a667599416d/pain-no-strategy.webp?_wi=1",
    badge: "Employer Branding",
  },
];

const columns = (count: number) => {
  if (count <= 1) return "grid-cols-1";
  if (count === 2) return "grid-cols-1 sm:grid-cols-2";
  if (count === 4) return "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4";
  return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
};

const GalleryParticleYard = ({
  label = "KEINE ONE-MAN-SHOW",
  title = "Ein eingespieltes Team für deinen Auftritt.",
  description = "Marketing von Menschen, die das Handwerk verstehen. Hinter deiner Betreuung steht ein festangestelltes Team mit unterschiedlichen Kompetenzen.",
  items = [],
  galleryItems = DEFAULT_GALLERY_ITEMS,
  ariaLabel,
  className,
}: GalleryParticleYardProps) => {
  const listRef = useRef<HTMLUListElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const play = useInView(listRef, { once: true, amount: 0.3 });

  return (
    <section data-particle="overview" aria-label={ariaLabel ?? title} className={cn("relative z-[1] overflow-clip py-[var(--section-space)] text-deep-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col items-center">
        <div className="mx-auto flex max-w-[56rem] flex-col items-center text-center mb-6 md:mb-10">
          {label && <p className="text-[length:var(--text-body-lg)] leading-[1.3] text-[color-mix(in_srgb,var(--deep-foreground)_65%,var(--deep))] font-mono uppercase tracking-[var(--label-tracking)]">{label}</p>}
          <TerminalTitleSweep
            text={title}
            from="color-mix(in srgb, var(--deep-foreground) 22%, var(--deep))"
            final="var(--deep-foreground)"
            className={cn("max-w-[18em] text-balance text-[length:var(--text-h1)] leading-[1] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]", label && "mt-[clamp(0.75rem,1.4vw,1.25rem)]")}
          />
          {description && (
            <p className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[40rem] text-pretty text-[length:var(--text-body)] leading-[1.4] tracking-[0.02em] text-[color-mix(in_srgb,var(--deep-foreground)_65%,var(--deep))]">{description}</p>
          )}
        </div>

        {/* Card Wheel Slider */}
        <div className="w-full relative my-4">
          <CardWheelSlider
            items={galleryItems}
            carouselLabel="Galerie-Rad"
            slidesLabel="Arbeiten und Einblicke"
            previousLabel="Vorherige Arbeit"
            nextLabel="Nächste Arbeit"
          />
        </div>

        {items.length > 0 && (
          <ul ref={listRef} className={cn("grid gap-x-[var(--gap)] gap-y-[clamp(1.75rem,3vw,2.5rem)] w-full mt-12 md:mt-16", columns(items.length))}>
            {items.map((item, index) => (
              <li key={`${index}-${item.label}`} className="flex min-w-0 flex-col gap-3 border-t border-deep-foreground/15 pt-[clamp(1.25rem,2vw,1.75rem)] [container-type:inline-size]">
                <NickhoOdometer
                  value={item.value}
                  prefix={item.prefix}
                  suffix={item.suffix}
                  play={play}
                  duration={1.2}
                  delay={0.15 + index * 0.1}
                  className="font-mono text-[length:min(var(--text-h2),15cqi)] tracking-[-0.02em]"
                />
                <motion.p
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={play || reduce ? { opacity: 1, y: 0 } : undefined}
                  transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 + index * 0.06 }}
                  className="text-balance text-[length:var(--text-body)] leading-[1.4] text-deep-foreground/70 [overflow-wrap:anywhere]"
                >
                  {item.label}
                </motion.p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

export default GalleryParticleYard;
