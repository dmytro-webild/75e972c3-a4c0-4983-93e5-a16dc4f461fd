import { Outlet } from "react-router-dom";
import NavbarGlassPlate from "@/components/navbars/NavbarGlassPlate";
import FooterNotchReveal from "@/components/sections/footer/FooterNotchReveal";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="lime" data-card="filled" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarGlassPlate
          brand="SocialBoost"
          navItems={[
            {
              name: "Leistungen",
              href: "#platform"
            },
            {
              name: "Ergebnisse",
              href: "#work"
            },
            {
              name: "Preise",
              href: "#pricing"
            },
            {
              name: "FAQ",
              href: "#faq-lime-accordion-1"
            }
          ]}
          primaryButton={{
            text: "Erstgespräch buchen",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Pakete ansehen",
            href: "#pricing"
          }}
        />
      </header>
      <main className="flex-grow" data-button="lime" data-card="filled" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterNotchReveal
          brand="SocialBoost Agency"
          note="Social Media Marketing & Content-Produktion für Handwerk & Mittelstand. Planbar mehr Aufträge und qualifizierte Fachkräfte."
          columns={[
            {
              title: "Leistungen",
              links: [
                {
                  text: "Employer Branding",
                  href: "#platform"
                },
                {
                  text: "Auftragsakquise",
                  href: "#work"
                },
                {
                  text: "Pakete & Preise",
                  href: "#pricing"
                }
              ]
            },
            {
              title: "Agentur",
              links: [
                {
                  text: "Über uns",
                  href: "#home"
                },
                {
                  text: "Kundenstimmen",
                  href: "#testimonial-particle-road-1"
                },
                {
                  text: "Erstgespräch buchen",
                  href: "#contact"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "LinkedIn",
              href: "#"
            },
            {
              text: "Instagram",
              href: "#"
            }
          ]}
          copyright="© 2026 SocialBoost Agency. Alle Rechte vorbehalten."
          legal="Impressum, Datenschutz, AGB"
        />
      </footer>
    </div>
  );
}
