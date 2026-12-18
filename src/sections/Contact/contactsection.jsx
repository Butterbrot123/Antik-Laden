import {
  FaClock,
  FaEnvelope,
  FaMapMarkerAlt,
  FaMapMarkedAlt,
  FaPhoneAlt,
} from "react-icons/fa";

const googleMapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Rathausstraße+3,+24960+Glücksburg";

const ContactItem = ({ icon, title, children }) => (
  <div className="flex gap-4 rounded-2xl bg-white/10 p-4">
    <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-coral-red text-white">
      {icon}
    </div>
    <div className="min-w-0">
      <h3 className={title === "Öffnungszeiten" ? "font-handwritten-bold text-white" : "font-montserrat font-semibold text-white"}>{title}</h3>
      <div className="mt-1 break-words font-montserrat leading-7 text-white/85">{children}</div>
    </div>
  </div>
);

const ContactSection = () => {
  return (
    <section className="bg-dark-red padding">
      <div className="max-container grid items-center gap-8 md:grid-cols-[1.1fr_0.9fr] md:gap-6 lg:gap-12">
        <div>
          <p className="font-montserrat font-semibold uppercase tracking-[0.2em] text-coral-red">
            Kontakt
          </p>
          <h2 className="mt-3 font-palanquin text-4xl font-bold text-white md:text-5xl">
            Wie Sie uns erreichen
          </h2>
          <p className="mt-5 max-w-2xl info-text text-white/85">
            Sie möchten Antiquitäten anbieten, eine Einschätzung erhalten oder
            einen Besuch vereinbaren? Rufen Sie uns gerne an oder schreiben Sie
            uns direkt.
          </p>

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <ContactItem icon={<FaPhoneAlt />} title="Telefon">
              <a className="block whitespace-nowrap hover:text-coral-red" href="tel:+491621003000">
                0162 1003000
              </a>
              <a className="block whitespace-nowrap hover:text-coral-red" href="tel:+494631444955">
                04631 444955
              </a>
            </ContactItem>

            <ContactItem icon={<FaEnvelope />} title="E-Mail">
              <a className="break-words hover:text-coral-red" href="mailto:andreasbrix@t-online.de">
                andreasbrix@t-online.de
              </a>
            </ContactItem>

            <ContactItem icon={<FaMapMarkerAlt />} title="Adresse">
              <address className="not-italic">
                Rathausstraße 3<br />
                24960 Glücksburg
              </address>
            </ContactItem>

            <ContactItem icon={<FaClock />} title="Öffnungszeiten">
              <div className="font-handwritten">
                Montag: 9:00–20:00<br />
                Donnerstag: 9:00–20:00<br />
                Samstag: 9:00–15:00
              </div>
            </ContactItem>
          </div>

          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-coral-red px-6 py-3 font-montserrat font-semibold text-white transition-colors hover:bg-white hover:text-dark-red"
          >
            <FaMapMarkedAlt />
            Route in Google Maps öffnen
          </a>
        </div>

        <div className="overflow-hidden rounded-3xl border-4 border-white/20 shadow-xl">
          <iframe
            title="Schatzinsel auf Google Maps"
            src="https://www.google.com/maps?q=Rathausstraße+3,+24960+Glücksburg&output=embed"
            className="h-[320px] w-full min-w-[280px] md:h-[360px] lg:h-[420px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
