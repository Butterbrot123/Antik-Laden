import { services } from "../../constants";
import ServiceCard from "../../components/ServiceCard";
import ScrollReveal from "../../components/ScrollReveal";

const Services = () => {
  return (
    <div className="bg-white  ">
      <section id="services" className="max-container max-sm:mt-12 padding overflow-x-hidden">
        <div className="flex flex-col justify-start padding gap-5">
          <h2 className="text-4xl text-black font-palanquin font-bold">
            Ihr <span className="text-coral-red">Antiquitätenankauf</span> mit Erfahrung
          </h2>

          <p className="lg:max-w-lg mt-2 font-montserrat text-slate-grey">
            Ob aus Glücksburg, der Region Flensburg oder von weiter her: Wir begleiten
            Sie persönlich beim Verkauf Ihrer Antiquitäten und Sammlerstücke.
          </p>
        </div>
        <section className="max-container flex justify-center flex-wrap gap-9">
          {services.map((service, index) => (
            <ScrollReveal key={service.label} delay={index * 100}>
              <ServiceCard {...service} />
            </ScrollReveal>
          ))}
        </section>
      </section>
    </div>
  );
};

export default Services;
