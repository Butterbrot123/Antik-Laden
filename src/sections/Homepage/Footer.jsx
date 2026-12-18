import { copyrightSign } from "../../assets/icons";
import { Link } from "react-router-dom";
import { footerLinks } from "../../constants";
import { FaArrowRight, FaMapMarkerAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="max-container text-white">
      <div className="grid gap-10 border-b border-white/15 pb-14 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr] lg:gap-12">
        <div>
          <Link
            to="/"
            className="flex items-center font-headline brand-lettering text-3xl"
          >
            <span className="mr-2 text-3xl text-coral-red">
              <ion-icon name="logo-ionic"></ion-icon>
            </span>
            Schatzinsel
          </Link>
          <p className="mt-5 max-w-sm font-montserrat leading-7 text-white/70">
            Wir kaufen antike Schätze und sind immer auf der Suche nach
            besonderen Objekten mit Geschichte.
          </p>
          <Link
            to="/kontakt"
            className="mt-7 inline-flex items-center gap-3 rounded-full bg-coral-red px-5 py-3 font-montserrat font-semibold transition-colors hover:bg-white hover:text-cyan-950"
          >
            Kontakt aufnehmen <FaArrowRight className="text-sm" />
          </Link>
        </div>

        {footerLinks.slice(0, 2).map((section) => (
          <div key={section.title}>
            <h4 className={section.title === "Öffnungszeiten" ? "mb-5 font-handwritten-bold text-lg text-white" : "mb-5 font-montserrat text-lg font-bold text-white"}>
              {section.title}
            </h4>
            <ul className="space-y-3">
              {section.links.map((link) => (
                <li
                  key={link.name}
                  className={section.title === "Öffnungszeiten" ? "font-handwritten text-base leading-7 text-white/80" : "font-montserrat text-sm leading-6 text-white/65 transition-colors hover:text-coral-red"}
                >
                  {link.link ? <Link to={link.link}>{link.name}</Link> : link.name}
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h4 className="mb-5 font-montserrat text-lg font-bold text-white">
            Besuchen Sie uns
          </h4>
          <div className="rounded-2xl border border-white/15 bg-white/5 p-5">
            <FaMapMarkerAlt className="text-xl text-coral-red" />
            <address className="mt-3 font-montserrat text-sm not-italic leading-6 text-white/70">
              Rathausstraße 3<br />
              24960 Glücksburg
            </address>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Rathausstraße+3,+24960+Glücksburg"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-block font-montserrat text-sm font-semibold text-coral-red hover:text-white"
            >
              Route anzeigen <FaArrowRight className="ml-1 inline text-xs" />
            </a>
          </div>
        </div>
      </div>

      <div className="flex justify-between gap-6 py-7 font-montserrat text-sm text-white/50 max-sm:flex-col max-sm:items-start">
        <div className="flex items-center gap-2">
          <img src={copyrightSign} alt="" width={18} height={18} />
          <p>Copyright. Alle Rechte vorbehalten.</p>
        </div>
        <Link to="/kontakt" className="hover:text-white">
          Fragen? Wir helfen gerne.
        </Link>
      </div>
    </footer>
  );
};

export default Footer;
