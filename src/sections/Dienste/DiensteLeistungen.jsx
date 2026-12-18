import { Link } from "react-router-dom";
import ScrollReveal from "../../components/ScrollReveal";
import assessmentImage from "../../assets/images/antik.jpg";
import householdImage from "../../assets/images/haushalstauflösung.jpg";
import searchImage from "../../assets/images/antik2.jpg";
import consultationImage from "../../assets/images/123.jpg";

const services = [
  {
    image: assessmentImage,
    alt: "Antiquitäten einschätzen lassen",
    title: "Einschätzung Ihrer Kostbarkeiten",
    text: "Wenn Sie den Wert Ihrer Objekte kennenlernen möchten, beraten und bewerten wir Ihre Stücke transparent und mit langjähriger Erfahrung.",
    link: "/kontakt",
    linkLabel: "Einschätzung anfragen",
  },
  {
    image: householdImage,
    alt: "Unterstützung bei Haushaltsauflösungen",
    title: "Wir helfen bei Haushaltsauflösungen",
    text: "Wir unterstützen Sie diskret bei der Bewertung, Organisation und dem Verkauf Ihrer Antiquitäten und wertvollen Sammlungen.",
    link: "/kontakt",
    linkLabel: "Besuch vereinbaren",
  },
  {
    image: searchImage,
    alt: "Bestimmte Antiquitäten suchen lassen",
    title: "Suchen Sie ein bestimmtes Objekt?",
    text: "Wir übernehmen Suchaufträge und helfen Ihnen dabei, passende Antiquitäten, Kunstwerke oder besondere Sammlerstücke zu finden.",
    link: "/ankauf",
    linkLabel: "Ankaufbereiche ansehen",
  },
  {
    image: consultationImage,
    alt: "Beratung zu Antiquitäten",
    title: "Wir beraten Sie gerne",
    text: "Ob Ankauf, Erbschaft, Nachlass oder Sammlungsaufbau: Wir unterstützen Sie bei Fragen zu Wert, Pflege und Vermarktung.",
    link: "/kontakt",
    linkLabel: "Beratung anfragen",
  },
];

const DiensteLeistungen = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-amber-50/40 to-white px-4 py-14 sm:px-8 sm:py-20 lg:px-16 lg:py-28">
      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-coral-red/5 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-20 h-96 w-96 rounded-full bg-cyan-950/5 blur-3xl" />
      <div className="max-container">
        <div className="relative mb-10 flex flex-col justify-between gap-6 sm:mb-14 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="font-montserrat text-sm font-semibold uppercase tracking-[0.15em] text-coral-red sm:tracking-[0.2em]">
              Leistungen
            </p>
            <h2 className="mt-3 font-palanquin text-3xl font-bold leading-tight text-dark-blue sm:text-4xl md:text-5xl">
              Persönlich, fair und transparent
            </h2>
            <p className="mt-4 font-montserrat text-base leading-7 text-slate-grey sm:mt-5 sm:text-lg">
              Wählen Sie den Bereich, der zu Ihrer Situation passt. Wir stehen Ihnen
              von der ersten Anfrage bis zum Ankauf mit Rat und Tat zur Seite.
            </p>
          </div>
        </div>

        <div className="relative grid gap-6 md:grid-cols-2 lg:gap-8">
          {services.map((service, index) => (
            <ScrollReveal key={service.title} delay={index * 100}>
              <article className="group overflow-hidden rounded-2xl border border-cyan-950/10 bg-white shadow-lg shadow-cyan-950/5 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl sm:rounded-[24px]">
              <div className="relative overflow-hidden">
                <img
                  src={service.image}
                  alt={service.alt}
                  className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-64"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cyan-950/70 via-transparent to-transparent" />
              </div>
              <div className="p-5 sm:p-8">
                <h3 className="font-palanquin text-2xl font-bold leading-tight text-dark-blue sm:text-3xl">
                  {service.title}
                </h3>
                <p className="mt-3 font-montserrat text-base leading-7 text-dark-blue sm:mt-4 sm:text-lg">
                  {service.text}
                </p>
                <Link
                  to={service.link}
                  className="mt-5 inline-flex w-full justify-center rounded-full bg-coral-red px-5 py-3 text-center font-montserrat font-semibold text-white transition-colors hover:bg-dark-red sm:mt-6 sm:w-auto"
                >
                  {service.linkLabel} <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DiensteLeistungen;
