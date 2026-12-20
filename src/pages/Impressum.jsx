import Meta from "../components/meta";
import Footer from "../sections/Homepage/Footer";

const Impressum = () => {
  return (
    <div className="bg-light-yellow pt-28">
      <Meta
        description="Impressum der Schatzinsel in Glücksburg. Kontaktdaten und rechtliche Informationen."
        title="Impressum - Schatzinsel"
      />

      <main className="max-container padding">
        <p className="font-montserrat font-semibold uppercase tracking-[0.2em] text-coral-red">
          Rechtliche Informationen
        </p>
        <h1 className="mt-3 font-palanquin text-5xl font-bold text-dark-blue">
          Impressum
        </h1>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <section className="rounded-3xl bg-white p-8 shadow-lg">
            <h2 className="font-palanquin text-3xl font-bold text-dark-blue">
              Anbieter
            </h2>
            <address className="mt-5 font-montserrat not-italic leading-8 text-slate-grey">
              Andreas Brix
              <br />
              Rathausstraße 3
              <br />
              24960 Glücksburg
              <br />
              Deutschland
            </address>
          </section>

          <section className="rounded-3xl bg-white p-8 shadow-lg">
            <h2 className="font-palanquin text-3xl font-bold text-dark-blue">
              Kontakt
            </h2>
            <div className="mt-5 font-montserrat leading-8 text-slate-grey">
              Telefon: <a href="tel:+491621003000" className="hover:text-coral-red">0162 1003000</a>
              <br />
              Telefon: <a href="tel:+4946314449555" className="hover:text-coral-red">04631 4449555</a>
              <br />
              E-Mail: <a href="mailto:andreasbrix@t-online.de" className="hover:text-coral-red">andreasbrix@t-online.de</a>
            </div>
          </section>

          <section className="rounded-3xl bg-white p-8 shadow-lg lg:col-span-2">
            <h2 className="font-palanquin text-3xl font-bold text-dark-blue">
              Verantwortlich für den Inhalt
            </h2>
            <p className="mt-5 font-montserrat leading-8 text-slate-grey">
              Verantwortlich für die Inhalte dieser Website ist Andreas Brix,
              unter der oben genannten Anschrift.
            </p>
          </section>

          <section className="rounded-3xl bg-white p-8 shadow-lg">
            <h2 className="font-palanquin text-3xl font-bold text-dark-blue">
              Umsatzsteuer-ID
            </h2>
            <p className="mt-5 font-montserrat leading-8 text-slate-grey">
              Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG:
              <br />
              DE235159299
            </p>
          </section>

          <section className="rounded-3xl bg-white p-8 shadow-lg">
            <h2 className="font-palanquin text-3xl font-bold text-dark-blue">
              Verbraucherstreitbeilegung
            </h2>
            <p className="mt-5 font-montserrat leading-8 text-slate-grey">
              Wir sind nicht bereit und nicht verpflichtet, an
              Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle
              teilzunehmen.
            </p>
            <p className="mt-4 font-montserrat leading-8 text-slate-grey">
              Allgemeine Informationen zur außergerichtlichen Verbraucherstreitbeilegung finden Sie bei der{" "}
              <a
                href="https://www.universalschlichtungsstelle.de/"
                target="_blank"
                rel="noreferrer"
                className="text-coral-red underline hover:text-dark-red"
              >
                Universalschlichtungsstelle des Bundes
              </a>.
            </p>
          </section>
        </div>
      </main>

      <section className="bg-gradient-to-r from-cyan-950 to-cyan-900 padding-x padding-t pb-8">
        <Footer />
      </section>
    </div>
  );
};

export default Impressum;
