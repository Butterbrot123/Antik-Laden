import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { FaEnvelope, FaMapMarkerAlt, FaPhone } from "react-icons/fa";
import shopImage from "../../assets/images/laden2.jpg";

const photoEmail = "mailto:andreasbrix@t-online.de?subject=Fotos%20zur%20Einsch%C3%A4tzung&body=Guten%20Tag%2C%0D%0A%0D%0Aich%20m%C3%B6chte%20Ihnen%20folgende%20St%C3%BCcke%20anbieten%3A%0D%0A%0D%0ABeschreibung%20und%20Zustand%3A%0D%0AMein%20Standort%3A%0D%0ATelefonnummer%20f%C3%BCr%20R%C3%BCckfragen%20(optional)%3A%0D%0A%0D%0AViele%20Gr%C3%BC%C3%9Fe";

const Home = () => (
  <section className="bg-gradient-to-br from-cyan-950 via-cyan-900 to-cyan-950 px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-36 lg:px-12 lg:pb-20 lg:pt-40">
    <Helmet>
      <title>Antiquitäten verkaufen in Glücksburg | Schatzinsel</title>
      <meta name="description" content="Antiquitäten, Schmuck, Münzen und Sammlungen verkaufen: Die Schatzinsel in Glücksburg berät Sie persönlich. Rufen Sie an oder senden Sie Fotos Ihrer Stücke." />
    </Helmet>

    <div className="mx-auto grid max-w-[1280px] items-center gap-10 lg:grid-cols-2 lg:gap-14">
      <div className="min-w-0">
        <p className="font-brand text-[36px] leading-tight text-light-yellow">Die Schatzinsel</p>
        <p className="mt-2 font-montserrat text-sm font-semibold uppercase tracking-[0.14em] text-white/75">Antiquitäten · Glücksburg</p>
        <h1 className="mt-4 break-words font-palanquin text-[36px] font-bold leading-[1.12] text-white sm:text-[48px] lg:text-[56px]">
          Antiquitäten verkaufen in{" "}
          <span className="text-amber-200">Glücksburg und Umgebung</span>
        </h1>
        <p className="mt-6 max-w-xl font-montserrat text-base leading-7 text-white/85 sm:text-lg sm:leading-8">
          Ob Schmuck, Münzen, Postkarten oder eine ganze Sammlung: Wir beraten
          Sie persönlich und besprechen mit Ihnen den möglichen Ankauf Ihrer Stücke.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:items-start">
          <a href="tel:+491621003000" className="inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-full bg-amber-200 px-6 py-4 font-montserrat text-base font-bold text-cyan-950 transition-colors hover:bg-amber-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200 sm:w-auto">
            <FaPhone aria-hidden="true" />
            Jetzt anrufen
          </a>
          <a href={photoEmail} className="inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-full border border-white/60 px-6 py-4 text-center font-montserrat text-base font-semibold leading-6 text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto">
            <FaEnvelope className="shrink-0" aria-hidden="true" />
            Fotos zur Einschätzung senden
          </a>
        </div>
        <p className="mt-3 max-w-md font-montserrat text-xs leading-5 text-white/75">
          Öffnet Ihr E-Mail-Programm. Bitte fügen Sie die Fotos als Anhang hinzu.
        </p>
        <Link to="/kontakt" className="mt-6 inline-flex items-start gap-2 font-montserrat text-sm leading-6 text-light-yellow underline decoration-white/30 underline-offset-4 hover:text-white">
          <FaMapMarkerAlt className="mt-1 shrink-0" aria-hidden="true" />
          Rathausstraße 3 · 24960 Glücksburg
        </Link>
      </div>

      <figure className="min-w-0 overflow-hidden rounded-3xl border border-white/20 bg-cyan-950 shadow-2xl">
        <img src={shopImage} alt="Die Ladenfront der Schatzinsel mit Schaufenster und Antiquitäten in der Rathausstraße 3 in Glücksburg" width="1200" height="900" fetchPriority="high" className="aspect-[4/3] w-full object-cover" />
        <figcaption className="px-5 py-4 font-montserrat text-sm leading-6 text-white/85">
          Antiquitäten mit Geschichte. Persönlich für Sie da in Glücksburg.
        </figcaption>
      </figure>
    </div>
  </section>
);

export default Home;
