import { services } from "../../constants";
import ServiceCard from "../../components/ServiceCard";
import ScrollReveal from "../../components/ScrollReveal";
import { Link } from "react-router-dom";

const steps = [
  { title: "Fotos schicken", text: "Senden Sie uns Fotos Ihrer Stücke per E-Mail. Angaben zu Zustand und Standort helfen uns bei der ersten Einschätzung." },
  { title: "Einschätzung erhalten", text: "Wir besprechen Ihre Stücke mit Ihnen und klären offene Fragen. Falls nötig, vereinbaren wir eine Besichtigung." },
  { title: "Ankauf vereinbaren", text: "Wenn ein Ankauf infrage kommt, besprechen wir den Preis und vereinbaren gemeinsam die Übergabe." },
];

const Services = () => (
  <div className="mx-auto max-w-[1280px]">
    <section aria-labelledby="selling-process-heading" className="rounded-3xl bg-amber-50 px-5 py-10 sm:px-10 sm:py-14">
      <p className="font-montserrat text-sm font-semibold uppercase tracking-[0.14em] text-dark-red">Einfach Kontakt aufnehmen</p>
      <h2 id="selling-process-heading" className="mt-3 font-palanquin text-[30px] font-bold leading-tight text-dark-blue sm:text-[40px]">
        So verkaufen Sie Ihre Antiquitäten
      </h2>
      <ol className="mt-8 grid gap-8 md:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title}>
            <span aria-hidden="true" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-cyan-950 font-montserrat text-base font-bold text-white">{index + 1}</span>
            <h3 className="mt-4 font-palanquin text-2xl font-bold text-dark-blue">{step.title}</h3>
            <p className="mt-3 font-montserrat text-base leading-7 text-slate-600">{step.text}</p>
          </li>
        ))}
      </ol>
      <Link to="/kontakt" className="mt-8 inline-flex min-h-[48px] items-center justify-center rounded-full bg-cyan-950 px-6 py-3 font-montserrat text-base font-semibold text-white transition-colors hover:bg-cyan-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-950">
        Kontakt aufnehmen
      </Link>
    </section>

    <section aria-labelledby="service-benefits-heading" className="py-12 sm:py-16">
      <div className="mb-8 max-w-2xl">
        <h2 id="service-benefits-heading" className="font-palanquin text-[30px] font-bold leading-tight text-dark-blue sm:text-[40px]">
          Persönlich beraten, fair verkaufen
        </h2>
        <p className="mt-4 font-montserrat text-base leading-7 text-slate-600">
          Vom einzelnen Fundstück bis zur Sammlung: Wir nehmen uns Zeit für
          Ihre Fragen und besprechen jeden Schritt des Ankaufs mit Ihnen.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {services.map((service, index) => (
          <ScrollReveal key={service.label} delay={index * 100} className="h-full">
            <ServiceCard {...service} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  </div>
);

export default Services;
