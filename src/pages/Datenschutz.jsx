import Meta from "../components/meta";
import Footer from "../sections/Homepage/Footer";

const Datenschutz = () => (
  <div className="bg-light-yellow pt-28">
    <Meta
      description="Datenschutzerklärung der Schatzinsel in Glücksburg. Informationen zum Umgang mit personenbezogenen Daten."
      title="Datenschutz - Schatzinsel"
    />
    <main className="max-container padding">
      <p className="font-montserrat font-semibold uppercase tracking-[0.2em] text-coral-red">Rechtliche Informationen</p>
      <h1 className="mt-3 font-palanquin text-5xl font-bold text-dark-blue">Datenschutzerklärung</h1>

      <article className="mt-10 max-w-4xl space-y-8 rounded-3xl bg-white p-8 font-montserrat leading-8 text-slate-grey shadow-lg">
        <section>
          <p>Soweit nachstehend keine anderen Angaben gemacht werden, ist die Bereitstellung Ihrer personenbezogenen Daten weder gesetzlich oder vertraglich vorgeschrieben, noch für einen Vertragsabschluss erforderlich. Sie sind zur Bereitstellung der Daten nicht verpflichtet. Eine Nichtbereitstellung hat keine Folgen. Dies gilt, soweit bei den nachfolgenden Verarbeitungsvorgängen keine anderweitige Angabe gemacht wird.</p>
          <p className="mt-4">„Personenbezogene Daten“ sind alle Informationen, die sich auf eine identifizierte oder identifizierbare natürliche Person beziehen.</p>
        </section>

        <section>
          <h2 className="font-palanquin text-3xl font-bold text-dark-blue">Server-Logfiles</h2>
          <p className="mt-4">Sie können unsere Webseiten besuchen, ohne Angaben zu Ihrer Person zu machen. Bei jedem Zugriff auf unsere Website werden an uns oder unseren Webhoster / IT-Dienstleister Nutzungsdaten durch Ihren Internetbrowser übermittelt und in Protokolldaten (sog. Server-Logfiles) gespeichert. Dazu gehören z. B. der Name der aufgerufenen Seite, Datum und Uhrzeit des Abrufs, IP-Adresse, übertragene Datenmenge und anfragender Provider.</p>
          <p className="mt-4">Die Verarbeitung erfolgt auf Grundlage des Art. 6 Abs. 1 lit. f DSGVO aus unserem überwiegenden berechtigten Interesse an einem störungsfreien Betrieb und der Verbesserung unseres Angebotes.</p>
        </section>

        <section>
          <h2 className="font-palanquin text-3xl font-bold text-dark-blue">Kontakt</h2>
          <h3 className="mt-4 text-xl font-bold text-dark-blue">Verantwortlicher</h3>
          <p className="mt-2">Andreas Brix, Rathausstraße 3, 24960 Glücksburg<br />Telefon: 0162 1003000<br />E-Mail: <a href="mailto:andreasbrix@t-online.de" className="text-coral-red hover:underline">andreasbrix@t-online.de</a></p>
          <h3 className="mt-6 text-xl font-bold text-dark-blue">Initiativ-Kontaktaufnahme per E-Mail</h3>
          <p className="mt-2">Wenn Sie per E-Mail initiativ mit uns in Geschäftskontakt treten, erheben wir Name, E-Mail-Adresse und Nachrichtentext nur in dem von Ihnen zur Verfügung gestellten Umfang. Die Datenverarbeitung dient der Bearbeitung und Beantwortung Ihrer Anfrage.</p>
          <p className="mt-4">Dient die Kontaktaufnahme vorvertraglichen Maßnahmen oder einem Vertrag, erfolgt die Verarbeitung auf Grundlage des Art. 6 Abs. 1 lit. b DSGVO. In allen anderen Fällen erfolgt sie auf Grundlage des Art. 6 Abs. 1 lit. f DSGVO. In diesem Fall können Sie aus Gründen Ihrer besonderen Situation jederzeit widersprechen. Ihre Daten werden unter Beachtung gesetzlicher Aufbewahrungsfristen gelöscht.</p>
        </section>

        <section>
          <h2 className="font-palanquin text-3xl font-bold text-dark-blue">WhatsApp Business</h2>
          <p className="mt-4">Wenn Sie per WhatsApp mit uns in Geschäftskontakt treten, nutzen wir WhatsApp Business der WhatsApp Ireland Limited (4 Grand Canal Square, Grand Canal Harbour, Dublin 2, Irland). Hierzu verarbeiten wir Ihre bei WhatsApp hinterlegte Mobilfunknummer, gegebenenfalls Ihren Namen sowie weitere von Ihnen bereitgestellte Daten.</p>
          <p className="mt-4">Daten können an Server der Meta Platforms Inc. in den USA übermittelt werden. Für die USA besteht ein Angemessenheitsbeschluss der EU-Kommission (Trans-Atlantic Data Privacy Framework). Die Verarbeitung erfolgt je nach Zweck auf Grundlage von Art. 6 Abs. 1 lit. b oder lit. f DSGVO. Weitere Informationen finden Sie in den <a href="https://www.whatsapp.com/legal/#terms-of-service" target="_blank" rel="noreferrer" className="text-coral-red hover:underline">Nutzungsbedingungen</a> und der <a href="https://www.whatsapp.com/legal/#privacy-policy" target="_blank" rel="noreferrer" className="text-coral-red hover:underline">Datenschutzerklärung</a> von WhatsApp.</p>
        </section>

        <section>
          <h2 className="font-palanquin text-3xl font-bold text-dark-blue">Cookies</h2>
          <p className="mt-4">Unsere Website verwendet Cookies. Cookies sind kleine Textdateien, die im Internetbrowser gespeichert werden und eine Wiedererkennung des Browsers ermöglichen. Sie können Cookies in den Einstellungen Ihres Browsers blockieren oder löschen. Dadurch können gegebenenfalls nicht sämtliche Funktionen verfügbar sein.</p>
        </section>

        <section>
          <h2 className="font-palanquin text-3xl font-bold text-dark-blue">Technisch notwendige Cookies</h2>
          <p className="mt-4">Wir setzen technisch notwendige Cookies ein, um unser Angebot nutzerfreundlicher, effektiver und sicherer zu machen. Die Nutzung erfolgt auf Grundlage des § 25 Abs. 2 TDDDG; die Verarbeitung personenbezogener Daten erfolgt auf Grundlage des Art. 6 Abs. 1 lit. f DSGVO.</p>
        </section>

        <section>
          <h2 className="font-palanquin text-3xl font-bold text-dark-blue">Google Maps</h2>
          <p className="mt-4">Wir verwenden Google-Maps-Karten der Google Ireland Limited (Gordon House, Barrow Street, Dublin 4, Irland). Beim Aufrufen eingebundener Karten können Daten erhoben und gegebenenfalls in die USA übermittelt werden. Die Nutzung erfolgt mit Ihrer Einwilligung auf Grundlage des § 25 Abs. 1 S. 1 TDDDG und Art. 6 Abs. 1 lit. a DSGVO. Sie können Ihre Einwilligung jederzeit widerrufen. Weitere Informationen finden Sie in der <a href="https://www.google.com/privacypolicy.html" target="_blank" rel="noreferrer" className="text-coral-red hover:underline">Datenschutzerklärung von Google</a>.</p>
        </section>

        <section>
          <h2 className="font-palanquin text-3xl font-bold text-dark-blue">Betroffenenrechte und Speicherdauer</h2>
          <p className="mt-4">Die Daten werden unter Berücksichtigung gesetzlicher Aufbewahrungsfristen gespeichert und danach gelöscht, sofern keine weitergehende Zustimmung vorliegt. Ihnen stehen bei Vorliegen der gesetzlichen Voraussetzungen die Rechte auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit nach Art. 15 bis 20 DSGVO zu. Außerdem können Sie Verarbeitungen nach Art. 6 Abs. 1 lit. f DSGVO widersprechen.</p>
        </section>

        <section>
          <h2 className="font-palanquin text-3xl font-bold text-dark-blue">Beschwerderecht bei der Aufsichtsbehörde</h2>
          <p className="mt-4">Sie haben gemäß Art. 77 DSGVO das Recht, sich bei einer Aufsichtsbehörde zu beschweren. Zuständig ist unter anderem das Unabhängige Landeszentrum für Datenschutz Schleswig-Holstein, Holstenstraße 98, 24103 Kiel.<br />Tel.: +49 431 9881200<br />Fax: +49 431 9881223<br />E-Mail: <a href="mailto:mail@datenschutzzentrum.de" className="text-coral-red hover:underline">mail@datenschutzzentrum.de</a></p>
        </section>

        <section>
          <h2 className="font-palanquin text-3xl font-bold text-dark-blue">Widerspruchsrecht</h2>
          <p className="mt-4">Beruhen Verarbeitungen auf unserem berechtigten Interesse nach Art. 6 Abs. 1 lit. f DSGVO, können Sie aus Gründen Ihrer besonderen Situation jederzeit mit Wirkung für die Zukunft widersprechen. Die Verarbeitung wird dann beendet, sofern keine zwingenden schutzwürdigen Gründe oder Rechtsansprüche entgegenstehen.</p>
        </section>
      </article>
    </main>
    <section className="bg-gradient-to-r from-cyan-950 to-cyan-900 padding-x padding-t pb-8"><Footer /></section>
  </div>
);

export default Datenschutz;
