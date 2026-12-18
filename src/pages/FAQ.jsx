import { useState } from "react";
import Meta from "../components/meta";
import Footer from "../sections/Homepage/Footer";

const questions = [
  {
    question: "Welche Antiquitäten kaufen Sie an?",
    answer:
      "Wir interessieren uns unter anderem für Postkarten, Orden, alte Fotos, Schmuck, Uhren, Münzen, Bestecke, Sammlungen und weitere besondere Einzelstücke.",
  },
  {
    question: "Kaufen Sie auch komplette Nachlässe oder Sammlungen?",
    answer:
      "Ja. Wir besprechen Nachlässe und Sammlungen persönlich und prüfen gemeinsam, welche Stücke für einen Ankauf infrage kommen.",
  },
  {
    question: "Kommen Sie zur Einschätzung auch zu mir nach Hause?",
    answer:
      "Nach Absprache besuchen wir Sie gerne vor Ort. So können wir auch größere Objekte, umfangreiche Sammlungen oder komplette Nachlässe direkt einschätzen.",
  },
  {
    question: "Wie kann ich Ihnen meine Stücke anbieten?",
    answer:
      "Rufen Sie uns an oder schreiben Sie eine E-Mail. Beschreiben Sie kurz, worum es geht. Fotos und erste Informationen helfen uns bei der Vorbereitung.",
  },
  {
    question: "Wo befindet sich Ihr Geschäft?",
    answer:
      "Sie finden uns in der Rathausstraße 3 in 24960 Glücksburg. Eine Route können Sie direkt über unsere Kontaktseite in Google Maps öffnen.",
  },
];

const FAQ = () => {
  const [openQuestion, setOpenQuestion] = useState(0);

  return (
    <div className="bg-light-yellow pt-28">
      <Meta
        description="Häufige Fragen zum Ankauf von Antiquitäten, Sammlungen und Nachlässen."
        title="FAQ - Schatzinsel"
      />

      <main className="max-container padding">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-montserrat text-sm font-semibold uppercase tracking-[0.2em] text-coral-red">
            Häufige Fragen
          </p>
          <h1 className="mt-3 font-palanquin text-5xl font-bold text-dark-blue">
            FAQ
          </h1>
          <p className="mt-5 font-montserrat text-lg leading-8 text-slate-grey">
            Hier finden Sie Antworten auf die wichtigsten Fragen rund um den
            Ankauf und unsere Beratung.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-4xl space-y-4">
          {questions.map((item, index) => {
            const isOpen = openQuestion === index;

            return (
              <article key={item.question} className="overflow-hidden rounded-2xl bg-white shadow-md">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenQuestion(isOpen ? -1 : index)}
                  className="flex w-full items-center justify-between gap-6 p-6 text-left font-montserrat font-semibold text-dark-blue transition-colors hover:bg-amber-50 sm:p-7"
                >
                  <span>{item.question}</span>
                  <span className="shrink-0 text-2xl text-coral-red" aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div className="border-t border-slate-200 px-6 pb-6 pt-5 font-montserrat leading-7 text-slate-grey sm:px-7 sm:pb-7">
                    {item.answer}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </main>

      <section className="bg-gradient-to-r from-cyan-950 to-cyan-900 padding-x padding-t pb-8">
        <Footer />
      </section>
    </div>
  );
};

export default FAQ;
