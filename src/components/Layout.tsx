import { Outlet } from "react-router-dom";
import NavbarGlassPlate from "@/components/navbars/NavbarGlassPlate";
import FooterNotchReveal from "@/components/sections/footer/FooterNotchReveal";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="lime" data-card="filled" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarGlassPlate
          brand="Marketing Werk"
          logoSrc="https://werk-that-works.lovable.app/__l5e/assets-v1/640e05ef-d0e8-428c-bd5d-e0dd7586dc9a/marketing-werk-logo.png"
          navItems={[
            {
              name: "Leistungen",
              href: "#platform"
            },
            {
              name: "So arbeiten wir",
              href: "#work"
            },
            {
              name: "Beispielvideos",
              href: "#testimonial-particle-road-1"
            },
            {
              name: "Mehr als Präsenz",
              href: "#pricing"
            },
            {
              name: "FAQ",
              href: "#faq-lime-accordion-1"
            }
          ]}
          primaryButton={{
            text: "Social-Media-Check",
            href: "#contact"
          }}
          secondaryButton={{
            text: "+49 15679 400 850",
            href: "tel:+4915679400850"
          }}
        />
      </header>
      <main className="flex-grow" data-button="lime" data-card="filled" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterNotchReveal
          brand="Marketing Werk GmbH"
          logoSrc="https://werk-that-works.lovable.app/__l5e/assets-v1/640e05ef-d0e8-428c-bd5d-e0dd7586dc9a/marketing-werk-logo.png"
          note="Social-Media-Betreuung speziell für Handwerksbetriebe. Echte Inhalte, eigene Videografen und planbar mehr digitale Sichtbarkeit."
          columns={[
            {
              title: "Leistungen",
              links: [
                {
                  text: "Monatliche Medientage",
                  href: "#platform"
                },
                {
                  text: "Video- & Fotoproduktion",
                  href: "#platform"
                },
                {
                  text: "Redaktionsplanung & Content",
                  href: "#platform"
                },
                {
                  text: "Google-Unternehmensprofil",
                  href: "#platform"
                }
              ]
            },
            {
              title: "Marketing Werk",
              links: [
                {
                  text: "Über uns",
                  href: "#home"
                },
                {
                  text: "Unser Team",
                  href: "#work"
                },
                {
                  text: "Gründer-Statement",
                  href: "#testimonial-particle-road-1"
                },
                {
                  text: "Kostenloser Check",
                  href: "#contact"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "Instagram",
              href: "https://instagram.com"
            },
            {
              text: "Facebook",
              href: "https://facebook.com"
            }
          ]}
          copyright="© 2026 Marketing Werk GmbH · Wissmannstr. 58 · 27755 Delmenhorst"
          legal="Impressum · Datenschutz · Cookie-Einstellungen"
        />
      </footer>
    </div>
  );
}
