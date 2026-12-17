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
        brand="Marketing Werk"
      />

      <div id="home" data-webild-section="HeroParticleTruck" data-webild-section-id="HeroParticleTruck-1" data-section="home" data-scene>
        <HeroParticleTruck
          label="SOCIAL-MEDIA-BETREUUNG FÜR HANDWERKSBETRIEBE"
          title="Deine Arbeit ist Premium. Warum sieht dein Social Media nicht so aus?"
          description="Wir übernehmen das. Zeig potenziellen Kunden und Bewerbern, was wirklich in deinem Betrieb steckt – mit professionellen Aufnahmen, hochwertigen Reels und einem einheitlichen Außenauftritt."
          primaryButton={{
            text: "Meinen Auftritt verbessern",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Leistungen ansehen",
            href: "#platform"
          }}
          introDelay={2.1}
        />
      </div>

      <div id="platform" data-webild-section="FeaturesExpandCards" data-webild-section-id="FeaturesExpandCards-1" data-section="platform" data-gallery>
        <FeaturesExpandCards
          label="VON DER ERSTEN IDEE BIS ZUM FERTIGEN BEITRAG"
          title="Ein Komplettpaket. Alles, was dein Social Media professionell macht."
          description="Ein klarer Ablauf. Weniger Aufwand für dich. "
          items={[
            {
              label: "Stelle uns deine unverbindliche Anfrage",
              title: "Kennenlernen & Strategie",
              description: "Wir lernen deinen Betrieb, deine Leistungen, Mitarbeiter und Ziele kennen und definieren passende Contentthemen.",
              imageSrc: "https://images.pexels.com/photos/7096341/pexels-photo-7096341.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&id=7096341&_wi=1",
              imageAlt: "Monatlicher Medientag vor Ort im Handwerksbetrieb",
              cta: {
                text: "Kostenlose Anfrage stellen",
                href: "#contact"
              }
            },
            {
              label: "Video- und Fotoproduktion",
              title: "Monatlicher Medientag",
              description: "Unsere Videografen kommen zu dir und produzieren echte Aufnahmen aus deinem Arbeitsalltag.",
              imageSrc: "https://images.pexels.com/photos/7096341/pexels-photo-7096341.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&id=7096341&_wi=2",
              imageAlt: "Foto und Videoproduktion vor Ort auf der Baustelle",
              cta: {
                text: "Kostenlose Anfrage stellen",
                href: "#contact"
              }
            },
            {
              label: "Reels, Beiträge und Karussells",
              title: "Produktion",
              description: "Unser Team erstellt aus dem Material professionelle Reels, Bilder, Beiträge und Karussells.",
              imageSrc: "https://images.pexels.com/photos/11553189/pexels-photo-11553189.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&id=11553189",
              imageAlt: "High-End Social Media Reels und Karussells",
              cta: {
                text: "Kostenlose Anfrage stellen",
                href: "#contact"
              }
            },
            {
              label: "Texte und Redaktionsplanung",
              title: "Planung & Veröffentlichung",
              description: "Wir koordinieren die Inhalte und kümmern uns um die vereinbarte Veröffentlichung auf deinen Kanälen.",
              imageSrc: "https://images.pexels.com/photos/41550563/pexels-photo-41550563.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&id=41550563",
              imageAlt: "Strukturierte Redaktionsplanung und Texterstellung",
              cta: {
                text: "Kostenlose Anfrage stellen",
                href: "#contact"
              }
            },
            {
              label: "Facebook und Instagram",
              title: "Laufende Betreuung",
              description: "Wir stimmen uns mit dir ab und entwickeln die Inhalte entlang deiner Ziele und Erfahrungen weiter.",
              imageSrc: "https://images.pexels.com/photos/16229745/pexels-photo-16229745.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&id=16229745",
              imageAlt: "Professioneller Auftritt auf Facebook und Instagram",
              cta: {
                text: "Kostenlose Anfrage stellen",
                href: "#contact"
              }
            },
            {
              label: "Google-Unternehmensprofil",
              title: "Auch bei Google professionell auftreten.",
              description: "Wir optimieren und pflegen im Komplettpaket dein Google-Unternehmensprofil, damit Informationen und Unternehmensdarstellung aktuell, vollständig und überzeugend sind.",
              imageSrc: "https://images.pexels.com/photos/15406292/pexels-photo-15406292.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&id=15406292",
              imageAlt: "Optimiertes Google Unternehmensprofil",
              cta: {
                text: "Kostenlose Anfrage stellen",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="work" data-webild-section="GalleryParticleYard" data-webild-section-id="GalleryParticleYard-1" data-section="work">
        <GalleryParticleYard
          label="KEINE ONE-MAN-SHOW"
          title="Ein eingespieltes Team für deinen Auftritt."
          description="Marketing von Menschen, die das Handwerk verstehen. Hinter deiner Betreuung steht ein festangestelltes Team mit unterschiedlichen Kompetenzen."
          items={[
            {
              value: 3,
              label: "Festangestellte Videografen für Foto- & Videoaufnahmen"
            },
            {
              value: 2,
              label: "Festangestellte Social-Media-Manager für Strategie & Texting"
            },
            {
              value: 1,
              suffix: "×",
              label: "Medientag jeden Monat direkt bei dir vor Ort"
            },
            {
              value: 100,
              suffix: "%",
              label: "Spezialisiert auf die Anforderungen von Handwerksbetrieben"
            }
          ]}
        />
      </div>

      <div id="testimonial-particle-road-1" data-webild-section="TestimonialParticleRoad" data-webild-section-id="TestimonialParticleRoad-1" data-section="testimonial-particle-road-1">
        <TestimonialParticleRoad
          videosSectionLabel="BEISPIELVIDEOS & SOCIAL MEDIA"
          videosSectionTitle="Beispielvideos unserer Social-Media-Arbeit bei Kunden"
          videosSectionDescription="Sieh selbst, wie Handwerksbetriebe mit unseren Social-Media-Videos Sichtbarkeit aufbauen und authentisch auftreten."
          videos={[
            {
              vimeoId: "1256122888",
              title: "Beispielvideo Handwerksbetrieb",
              subtitle: "Einblicke in unsere Social-Media-Betreuung",
              tag: "Beispielvideo"
            },
            {
              vimeoId: "1256122880",
              title: "Fallstudie & Praxis-Einblick",
              subtitle: "Monatliche Medientage & Veröffentlichung",
              tag: "Social Media"
            },
            {
              vimeoId: "1256122876",
              title: "Praxisbericht Handwerk",
              subtitle: "Authentische Videoaufnahmen vor Ort",
              tag: "Beispielvideo"
            },
            {
              vimeoId: "1256122852",
              title: "Projekt-Einblick vor Ort",
              subtitle: "Authentischer Content auf der Baustelle",
              tag: "Social Media"
            },
            {
              vimeoId: "1256122845",
              title: "Mitarbeiter-Gewinnung & Recruiting",
              subtitle: "Qualifizierte Bewerber durch Social Media",
              tag: "Recruiting"
            },
            {
              vimeoId: "1256122782",
              title: "Social-Media-Video vor Ort",
              subtitle: "Nachhaltiges Wachstum & Markenaufbau",
              tag: "Beispielvideo"
            },
            {
              vimeoId: "1256122780",
              title: "Erfolgsstory Handwerk",
              subtitle: "Sichtbarkeit in der Region steigern",
              tag: "Social Media"
            },
            {
              vimeoId: "1256122735",
              title: "Social Media im Alltag",
              subtitle: "Professionelle Betreuung & Content-Erstellung",
              tag: "Social Media"
            },
            {
              vimeoId: "1256122737",
              title: "Unternehmensporträt Video",
              subtitle: "Einblick in Team & Arbeitsweise",
              tag: "Beispielvideo"
            },
            {
              vimeoId: "1256122734",
              title: "Praxisbeispiel Handwerksleistung",
              subtitle: "Moderne Präsentation traditionellen Handwerks",
              tag: "Social Media"
            }
          ]}
          label="PERSÖNLICH. NICHT AUSTAUSCHBAR."
          quote="Wir wollen Handwerksbetriebe so präsentieren, wie sie es verdient haben: mit echten Mitarbeitern, echten Projekten und einer professionellen Außendarstellung."
          name="Abdullah Keser"
          role="Geschäftsführer"
          company="Marketing Werk GmbH"
          avatarSrc="https://werk-that-works.lovable.app/__l5e/assets-v1/f7b29f25-4651-4bfc-a691-0267eeb6a7a3/team5.webp"
          avatarAlt="Abdullah Keser - Geschäftsführer Marketing Werk GmbH"
        />
      </div>

      <div id="pricing" data-webild-section="PricingTierCards" data-webild-section-id="PricingTierCards-1" data-section="pricing" data-gallery>
        <PricingTierCards
          title="Mehr als Präsenz. Social Media, das Ergebnisse liefert."
          items={[
            {
              label: "Vertrauen",
              title: "Echter Einblick für deine Kunden",
              description: "Interessenten bekommen einen realistischen Einblick in deine Arbeit und lernen dein Unternehmen bereits vor der Kontaktaufnahme kennen.",
              features: [
                "Echte Baustellen- und Werkstatt-Einblicke",
                "Mitarbeiter und Projekte im Fokus",
                "Glaubwürdige Außendarstellung ohne Stockfotos"
              ],
              imageSrc: "https://werk-that-works.lovable.app/__l5e/assets-v1/4dc7dc15-476f-4f56-af2f-fb7f0c51d06b/pain-unanswered.webp?_wi=2",
              imageAlt: "Authentische Einblicke in Handwerksprojekte",
              cta: {
                text: "Jetzt anfragen",
                href: "#contact"
              }
            },
            {
              label: "Sichtbarkeit",
              title: "Regionale Präsenz in deiner Umgebung",
              description: "Regelmäßige, hochwertige Inhalte helfen dir, deinen Betrieb auf allen relevanten digitalen Plattformen dauerhaft präsent zu halten.",
              features: [
                "Planmäßige Redaktionsplanung",
                "Betreuung von Instagram & Facebook",
                "Pflege des Google-Unternehmensprofils"
              ],
              imageSrc: "https://werk-that-works.lovable.app/__l5e/assets-v1/6231e7ad-e5eb-4c2b-b6aa-7eb972ab2dd8/pain-sidelined.webp?_wi=2",
              imageAlt: "Regionale Online-Präsenz für Handwerksbetriebe",
              cta: {
                text: "Jetzt anfragen",
                href: "#contact"
              }
            },
            {
              label: "Arbeitgebermarke",
              title: "Gewinne qualifizierte Mitarbeiter",
              description: "Potenzielle Mitarbeiter sehen, wie ihr arbeitet, wer zum Team gehört und was deinen Betrieb als guten Arbeitgeber ausmacht.",
              features: [
                "Gezieltes Employer Branding",
                "Moderne Videoclips aus dem Alltag",
                "Einblick in Unternehmenskultur & Team"
              ],
              imageSrc: "https://werk-that-works.lovable.app/__l5e/assets-v1/02a714c0-7e2d-4da8-bf92-9a667599416d/pain-no-strategy.webp?_wi=2",
              imageAlt: "Mitarbeitergewinnung und Employer Branding im Handwerk",
              cta: {
                text: "Jetzt anfragen",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="faq-lime-accordion-1" data-webild-section="FaqLimeAccordion" data-webild-section-id="FaqLimeAccordion-1" data-section="faq-lime-accordion-1">
        <FaqLimeAccordion
          label="GUT ZU WISSEN"
          title="Noch Fragen? Lass uns Klartext reden."
          description="Eine gute Zusammenarbeit beginnt mit klaren Erwartungen. Hier findest du Antworten auf die häufigsten Fragen."
          contactLabel="Lieber persönlich sprechen?"
          contactTitle="Ruf uns gerne an unter +49 15679 400 850 oder erstelle deine Anfrage."
          contactButton={{
            text: "Kostenlosen Check anfragen",
            href: "#contact"
          }}
          items={[
            {
              title: "Wie viel Zeit muss mein Betrieb selbst investieren?",
              description: "Der Zeitaufwand für dich ist minimal. Nach der Erstabstimmung kommen unsere Videografen einmal im Monat zu dir. Du musst dich weder um Videoaufnahmen noch um Schnitt oder Postings kümmern."
            },
            {
              title: "Muss ich die Videos selbst aufnehmen?",
              description: "Nein. Unsere festangestellten Videografen begleiten dich und dein Team vor Ort auf der Baustelle oder im Betrieb. Wir leiten euch entspannt an, damit alles authentisch wirkt."
            },
            {
              title: "Was kostet die Social-Media-Betreuung?",
              description: "Alle Leistungen werden individuell im persönlichen Erstgespräch auf den Bedarf deines Betriebs abgestimmt. Konkrete Contentmengen und Konditionen ergeben sich aus dem vereinbarten Angebot."
            },
            {
              title: "Betreut ihr auch unser Google-Unternehmensprofil?",
              description: "Ja, im Komplettpaket optimieren und pflegen wir auch dein Google-Unternehmensprofil, damit Kundenseite und Unternehmensdarstellung stets aktuell und vollständig sind."
            },
            {
              title: "Was passiert, wenn ich bereits einen Freelancer habe?",
              description: "Ein eingespieltes Team bietet zusätzliche Strukturen, Kapazitäten und Vertretungen. Wir ergänzen oder übernehmen bestehende Abläufe nahtlos, ohne dass Content liegenbleibt."
            },
            {
              title: "Ist die Betreuung auch für kleinere Betriebe geeignet?",
              description: "Ja, egal ob 5 oder 50 Mitarbeiter – wir passen das Betreuungskonzept exakt an deine Betriebsgröße, deine Ziele und das vorhandene Budget an."
            },
            {
              title: "Sind Werbeanzeigen im Betreuungspaket enthalten?",
              description: "Organischer Content und die kontinuierliche Kanalbetreuung sind die Basis. Gezielte Werbekampagnen und Recruiting-Schaltungen bieten wir bei Bedarf separat an."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactDarkFormCardTerminal" data-webild-section-id="ContactDarkFormCardTerminal-1" data-section="contact">
        <ContactDarkFormCardTerminal
          label="DEIN KOSTENLOSER SOCIAL-MEDIA-CHECK"
          title="Du machst bereits Social Media? Lass uns anschauen, was noch möglich ist."
          description="Wir werfen gemeinsam einen Blick auf deinen aktuellen Auftritt, sprechen über deine Herausforderungen und zeigen dir, wie eine professionelle Betreuung für deinen Handwerksbetrieb aussehen könnte."
          itemsTitle="Was dich erwartet:"
          items={[
            "Persönliche Ersteinschätzung deines aktuellen Auftritts",
            "Austausch über deine Herausforderungen und Ziele",
            "Erste Ansatzpunkte für deine Contentstrategie",
            "Einschätzung, ob wir als Betreuungspartner passen"
          ]}
          note="Unverbindlich · Persönlich · Ohne Kaufverpflichtung"
          topics={[
            "SHK / Heizung / Sanitär",
            "Elektro & Gebäudetechnik",
            "Dach / Zimmerei",
            "Photovoltaik & Solar",
            "Maler / Fliesen / Ausbau",
            "Metallbau & Fertigung",
            "Kfz & Nutzkraftfahrzeuge",
            "Anderes Handwerk"
          ]}
          submitText="Kostenlosen Social-Media-Check anfragen"
          labels={{
            name: "Vollständiger Name",
            role: "Position im Betrieb",
            phone: "Telefonnummer",
            email: "E-Mail-Adresse",
            company: "Name des Handwerksbetriebs",
            topic: "In welcher Branche ist dein Betrieb tätig?"
          }}
          successText="Vielen Dank! Wir haben deine Angaben erhalten und melden uns innerhalb von 24 Stunden persönlich bei dir."
          sendingText="Wird gesendet..."
          errorText="Fehler beim Senden. Bitte erneut versuchen."
          placeholders={{
            name: "Max Mustermann",
            role: "Geschäftsführer / Inhaber",
            phone: "+49 15679 400 850",
            email: "",
            company: "Mustermann Handwerk GmbH",
            topic: "Bitte wählen Sie Ihr Gewerk..."
          }}
        />
      </div>
    </>
  );
}
