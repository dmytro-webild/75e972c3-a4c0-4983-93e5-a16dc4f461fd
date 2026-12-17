import HeroParticleTruck from "@/components/sections/hero/HeroParticleTruck";
import FeaturesExpandCards from "@/components/sections/features/FeaturesExpandCards";
import GalleryParticleYard from "@/components/sections/gallery/GalleryParticleYard";
import TestimonialParticleRoad from "@/components/sections/testimonial/TestimonialParticleRoad";
import PricingTierCards from "@/components/sections/pricing/PricingTierCards";
import FaqLimeAccordion from "@/components/sections/faq/FaqLimeAccordion";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import ParticleYardStage from "@/components/kit/ParticleYardStage";
import LoaderNotchSplit from "@/components/loaders/LoaderNotchSplit";

export default function HomePage() {
  return (
    <>
      <ParticleYardStage
        introDelay={2.1}
        variant="abstract"
      />

      <LoaderNotchSplit
        brand="SocialBoost Agency"
      />

      <div id="home" data-webild-section="HeroParticleTruck" data-webild-section-id="HeroParticleTruck-1" data-section="home" data-scene>
        <HeroParticleTruck
          label="Social Media Marketing aus Delmenhorst"
          title="Dein Handwerk ist professionell.Dein Social Media sollte es auch sein."
          description="Du lieferst jeden Tag gute Arbeit. Wir sorgen dafür, dass man sie auch online sieht. Mit monatlichen Medientagen, eigenen Videografen und professionellem Social-Media-Management – von der Aufnahme bis zur Veröffentlichung."
          primaryButton={{
            text: "Erstgespräch buchen",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Leistungen sehen",
            href: "#platform"
          }}
          introDelay={2.1}
        />
      </div>

      <div id="platform" data-webild-section="FeaturesExpandCards" data-webild-section-id="FeaturesExpandCards-1" data-section="platform" data-gallery>
        <FeaturesExpandCards
          label="Vollständige Betreuung"
          title=" Ein Komplettpaket. Alles, was dein Social Media professionell macht."
          description="Von der ersten Idee bis zum fertigen Beitrag. Wir übernehmen die operative Umsetzung – abgestimmt auf deinen Betrieb."
          items={[
            {
              label: "Monatliche Medientage",
              title: "Wir kommen zu dir. Nicht nur in deinen E-Mail-Posteingang.",
              description: "Unsere Videografen kommen regelmäßig direkt in deinen Betrieb, auf die Baustelle oder zu deinen Projekten. So entstehen echte Inhalte, die dein Unternehmen glaubwürdig zeigen.",
              imageSrc: "https://img.b2bpic.net/free-photo/bike-shop-with-shop-assistant_23-2148138568.jpg",
              imageAlt: "Bike shop with shop assistant",
              cta: {
                text: "Mehr erfahren",
                href: "#contact"
              }
            },
            {
              label: "Video- und Fotoproduktion",
              title: "Content, der nach deinem Betrieb aussieht.",
              description: "Professionelle Aufnahmen deiner Mitarbeiter, Projekte, Arbeitsabläufe und Leistungen – statt austauschbarer Stockbilder.",
              imageSrc: "https://img.b2bpic.net/free-photo/male-general-manager-looking-mockup-screen-solving-tasks_482257-119557.jpg",
              imageAlt: "Male general manager looking at mockup screen and solving tasks",
              cta: {
                text: "Mehr erfahren",
                href: "#contact"
              }
            },
            {
              label: "Texte und Redaktionsplanung",
              title: "Nicht einfach posten. Mit Konzept kommunizieren.",
              description: "Wir planen passende Themen, formulieren die Beiträge und koordinieren die Veröffentlichung.",
              imageSrc: "https://img.b2bpic.net/free-photo/business-people-checking-appointment-personal-organizer-schedule_53876-132742.jpg",
              imageAlt: "Business people checking appointment on personal organizer schedule",
              cta: {
                text: "Mehr erfahren",
                href: "#contact"
              }
            },
            {
              label: "Facebook und Instagram",
              title: "Dein Betrieb bleibt professionell präsent.",
              description: "Wir übernehmen die redaktionelle Betreuung deiner Social-Media-Kanäle und sorgen für eine strukturierte Umsetzung der vereinbarten Inhalte.",
              imageSrc: "https://img.b2bpic.net/free-photo/business-concept-with-graphic-holography_23-2149160928.jpg",
              imageAlt: "Business concept with graphic holography",
              cta: {
                text: "Mehr erfahren",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="work" data-webild-section="GalleryParticleYard" data-webild-section-id="GalleryParticleYard-1" data-section="work">
        <GalleryParticleYard
          label="Messbare Erfolge"
          title="Ihr Vorsprung durch Sichtbarkeit"
          description="Was wir für Ihr Handwerksunternehmen leisten, um den Unterschied zum Wettbewerb zu machen."
          items={[
            {
              value: 350,
              prefix: "+",
              suffix: "%",
              label: "Mehr Anfragen"
            },
            {
              value: 45,
              prefix: "+",
              label: "Gewonnene Fachkräfte"
            },
            {
              value: 100,
              suffix: "%",
              label: "Regionale Reichweite"
            },
            {
              value: 14,
              suffix: " Tage",
              label: "Bis zum Kampagnenstart"
            }
          ]}
        />
      </div>

      <div id="testimonial-particle-road-1" data-webild-section="TestimonialParticleRoad" data-webild-section-id="TestimonialParticleRoad-1" data-section="testimonial-particle-road-1">
        <TestimonialParticleRoad
          label="Erfolgsgeschichte"
          quote="Die qualifizierten Anfragen und Bewerbungen haben sich in nur drei Monaten verdoppelt."
          name="Stefan Schneider"
          role="Geschäftsführer"
          company="Schneider SHK Technik"
          avatarSrc="https://img.b2bpic.net/free-photo/portrait-young-professional-worker-with-computer-workshop_342744-831.jpg"
        />
      </div>

      <div id="pricing" data-webild-section="PricingTierCards" data-webild-section-id="PricingTierCards-1" data-section="pricing" data-gallery>
        <PricingTierCards
          title="Passende Lösungen für jede Betriebsgröße"
          items={[
            {
              label: "Starter",
              title: "Starter Paket",
              description: "Ideal für erste Schritte im Bereich Employer Branding und Reichweite.",
              price: "1.490 €",
              period: "pro Monat",
              features: [
                "1x Content-Tag pro Monat",
                "Anzeigenmanagement",
                "Monatliches Reporting"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/people-hangout-together-coffee-shop_53876-13958.jpg",
              imageAlt: "People hangout together at coffee shop",
              cta: {
                text: "Anfragen",
                href: "#contact"
              }
            },
            {
              label: "Wachstum",
              title: "Wachstum Paket",
              description: "Das Rundum-sorglos-Paket für professionelle Auftragsakquise und stetiges Branding.",
              price: "2.890 €",
              period: "pro Monat",
              features: [
                "3x Content-Tage pro Monat",
                "Performance-Ads",
                "Social Recruiting inkl.",
                "Direkter Ansprechpartner"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-camera-with-man-talking-recording-himself-vlog-working-from-home-young-content-creator_1268-17415.jpg",
              imageAlt: "Close up of camera with man talking and recording himself in a vlog. Working from home. Young content creator",
              cta: {
                text: "Anfragen",
                href: "#contact"
              }
            },
            {
              label: "Skalierung",
              title: "Skalierung Paket",
              description: "Die volle Kraft für angehende Marktführer und große Handwerksbetriebe.",
              price: "4.490 €",
              period: "pro Monat",
              features: [
                "Wöchentliche Content-Produktion",
                "Umfassendes Ad-Budget Management",
                "Employer & Sales Funnels",
                "Exklusive Strategie-Calls"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/financial-application-ui-pc-screen-showing-company-revenue_482257-119232.jpg",
              imageAlt: "Financial application UI on PC screen showing company revenue",
              cta: {
                text: "Anfragen",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="faq-lime-accordion-1" data-webild-section="FaqLimeAccordion" data-webild-section-id="FaqLimeAccordion-1" data-section="faq-lime-accordion-1">
        <FaqLimeAccordion
          label="Fragen?"
          title="Häufige Fragen"
          description="Alles über die Zusammenarbeit bei Content-Produktion und Social Media."
          contactLabel="Noch unschlüssig?"
          contactTitle="Sprechen Sie direkt mit unseren Social-Media-Experten."
          contactButton={{
            text: "Jetzt anfragen",
            href: "#contact"
          }}
          items={[
            {
              title: "Wie viel Zeit muss mein Betrieb investieren?",
              description: "Der Zeitaufwand ist minimal. Wir planen feste Drehtage vor Ort und benötigen lediglich 1 bis 2 Stunden Ihrer Zeit pro Monat."
            },
            {
              title: "Wann sind erste Ergebnisse bei Anfragen sichtbar?",
              description: "Erste Effekte bei der Generierung von Kundenanfragen und Fachkräften sind meist bereits nach 4 bis 6 Wochen spürbar."
            },
            {
              title: "Gibt es bei Ihnen langfristige Vertragslaufzeiten?",
              description: "Wir arbeiten mit flexiblen Laufzeiten. Wir sind von unserer Content-Qualität überzeugt und setzen auf eine transparente Partnerschaft."
            },
            {
              title: "Übernehmen Sie auch die Schaltung von Anzeigen?",
              description: "Ja, wir kombinieren hochwertige Videoproduktion mit zielgerichteten Ads auf Instagram, Facebook und TikTok für qualifizierte Anfragen."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactDarkFormCardTerminal" data-webild-section-id="ContactDarkFormCardTerminal-1" data-section="contact">
        <ContactDarkFormCardTerminal
          label="Bereit für Wachstum?"
          title="Erstgespräch jetzt vereinbaren"
          description="Vereinbaren Sie Ihr Erstgespräch und lassen Sie uns Ihr volles Potenzial ausschöpfen."
          itemsTitle="Nächste Schritte"
          items={[
            "Wir analysieren Ihren aktuellen Social-Media-Auftritt",
            "Kurzes Strategiegespräch zu Ihren Zielen",
            "Maßgeschneiderter Fahrplan für mehr Anfragen"
          ]}
          note="100% unverbindlich und kostenfrei"
          topics={[
            "Mitarbeitergewinnung",
            "Neukundengewinnung",
            "Content-Produktion",
            "Social Media Ads"
          ]}
          submitText="Gespräch anfragen"
          labels={{
            name: "Vollständiger Name",
            role: "Position im Betrieb",
            phone: "Telefonnummer",
            email: "E-Mail-Adresse",
            company: "Firmenname",
            topic: "Ihr Hauptanliegen"
          }}
          successText="Vielen Dank! Wir melden uns innerhalb von 24 Stunden persönlich bei Ihnen."
          sendingText="Wird gesendet..."
          errorText="Fehler beim Senden. Bitte erneut versuchen."
          placeholders={{
            name: "",
            role: "",
            phone: "",
            email: "",
            company: "",
            topic: ""
          }}
        />
      </div>
    </>
  );
}
