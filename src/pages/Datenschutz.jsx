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
          <p>{"Soweit nachstehend keine anderen Angaben gemacht werden, ist die Bereitstellung Ihrer personenbezogenen Daten weder gesetzlich oder vertraglich vorgeschrieben, noch für einen Vertragsabschluss erforderlich. Sie sind zur Bereitstellung der Daten nicht verpflichtet. Eine Nichtbereitstellung hat keine Folgen. Dies gilt nur soweit bei den nachfolgenden Verarbeitungsvorgängen keine anderweitige Angabe gemacht wird."}</p>
          <p className="mt-4">{"\"Personenbezogene Daten\" sind alle Informationen, die sich auf eine identifizierte oder identifizierbare natürliche Person beziehen."}</p>
        </section>

        <section>
          <h2 className="font-palanquin text-3xl font-bold text-dark-blue">{"Server-Logfiles"}</h2>
          <p className="mt-4">{"Sie können unsere Webseiten besuchen, ohne Angaben zu Ihrer Person zu machen."}</p>
          <p className="mt-4">{"Bei jedem Zugriff auf unsere Website werden an uns oder unseren Webhoster / IT-Dienstleister Nutzungsdaten durch Ihren Internet Browser übermittelt und in Protokolldaten (sog. Server-Logfiles) gespeichert. Zu diesen gespeicherten Daten gehören z.B. der Name der aufgerufenen Seite, Datum und Uhrzeit des Abrufs, die IP-Adresse, die übertragene Datenmenge und der anfragende Provider."}</p>
          <p className="mt-4">{"Die Verarbeitung erfolgt auf Grundlage des Art. 6 Abs. 1 lit. f DSGVO aus unserem überwiegenden berechtigten Interesse an der Gewährleistung eines störungsfreien Betriebs unserer Website sowie zur Verbesserung unseres Angebotes."}</p>
        </section>

        <section>
          <h2 className="font-palanquin text-3xl font-bold text-dark-blue">{"Kontakt"}</h2>
          <h3 className="mt-6 text-xl font-bold text-dark-blue">{"Verantwortlicher"}</h3>
          <p className="mt-4">{"Kontaktieren Sie uns auf Wunsch. Verantwortlicher für die Datenverarbeitung ist: Andreas Brix , Rathausstraße 3, 24960 Glücksburg Deutschland, 046314449555, "}<a href={"mailto:andreasbrix@t-online.de"} className="break-words text-coral-red hover:underline [overflow-wrap:anywhere]">{"andreasbrix@t-online.de"}</a></p>
          <h3 className="mt-6 text-xl font-bold text-dark-blue">{"Datenverarbeitung bei Nutzung des Meldesystems nach TCO-Verordnung (Verordnung (EU) 2021/784) und Digital Services Act (Verordnung (EU) 2022/2065)"}</h3>
          <p className="mt-4">{"Sofern Sie uns per E-Mail, per Kontaktformular oder über sonstige von uns zur Verfügung gestellte elektronische Kommunikationsmittel Informationen hinsichtlich mutmaßlicher terroristischer Inhalte oder sonstiger rechtswidriger Inhalte übermitteln, erheben wir Ihre personenbezogenen Daten (E-Mail-Adresse, Name, Nachrichtentext) nur in dem von Ihnen zur Verfügung gestellten Umfang. Die Datenverarbeitung dient dem Zweck der Durchführung eines den genannten Verordnungen entsprechenden Meldeverfahrens."}</p>
          <p className="mt-4">{"Die Datenverarbeitung erfolgt zur Erfüllung einer rechtlichen Verpflichtung auf Grundlage des Art. 6 Abs. 1 lit. c DSGVO iVm Art. 15 TCO-VO sowie Art. 6 Abs. 1 lit. c DSGVO iVm Art. 11, 12 und 16 des Digital Services Act."}</p>
          <p className="mt-4">{"Ihre Daten werden anschließend unter Beachtung gesetzlicher Aufbewahrungsfristen gelöscht."}</p>
          <h3 className="mt-6 text-xl font-bold text-dark-blue">{"Initiativ-Kontaktaufnahme des Kunden per E-Mail"}</h3>
          <p className="mt-4">{"Wenn Sie per E-Mail initiativ mit uns in Geschäftskontakt treten, erheben wir Ihre personenbezogenen Daten (Name, E-Mail-Adresse, Nachrichtentext) nur in dem von Ihnen zur Verfügung gestellten Umfang. Die Datenverarbeitung dient der Bearbeitung und Beantwortung Ihrer Kontaktanfrage."}</p>
          <p className="mt-4">{"Wenn die Kontaktaufnahme der Durchführung vorvertraglichen Maßnahmen (bspw. Beratung bei Kaufinteresse, Angebotserstellung) dient oder einen bereits zwischen Ihnen und uns geschlossenen Vertrag betrifft, erfolgt diese Datenverarbeitung auf Grundlage des Art. 6 Abs. 1 lit. b DSGVO."}</p>
          <p className="mt-4">{"Erfolgt die Kontaktaufnahme aus anderen Gründen, erfolgt diese Datenverarbeitung auf Grundlage des Art. 6 Abs. 1 lit. f DSGVO aus unserem überwiegenden berechtigten Interesse an der Bearbeitung und Beantwortung Ihrer Anfrage. In diesem Fall haben Sie das Recht, aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit dieser auf Art. 6 Abs. 1 lit. f DSGVO beruhenden Verarbeitungen Sie betreffender personenbezogener Daten zu widersprechen."}</p>
          <p className="mt-4">{"Ihre E-Mail-Adresse nutzen wir nur zur Bearbeitung Ihrer Anfrage. Ihre Daten werden anschließend unter Beachtung gesetzlicher Aufbewahrungsfristen gelöscht, sofern Sie der weitergehenden Verarbeitung und Nutzung nicht zugestimmt haben."}</p>
          <h3 className="mt-6 text-xl font-bold text-dark-blue">{"Erhebung und Verarbeitung bei Nutzung des Kündigungsbuttons"}</h3>
          <p className="mt-4">{"Wenn Sie einen über unsere Onlinepräsenz abgeschlossenen Abonnement-Vertrag über die gesetzlich vorgeschriebene Kündigungsschaltfläche (\"Kündigungsbutton\") kündigen, verarbeiten wir dabei die von Ihnen in der Bestätigungsmaske eingegebenen Daten. Bei der Nutzung der Kündigungsschaltfläche erheben wir Ihre personenbezogenen Daten (Name, E-Mail-Adresse, gegebenenfalls Ihre Telefonnummer, Angaben zur Identifizierung des Vertrages, den Sie kündigen möchten sowie den Zeitpunkt (Datum und Uhrzeit) der Absendung der Kündigungserklärung) nur in dem von Ihnen zur Verfügung gestellten Umfang. Die Datenverarbeitung dient dem Zweck, Ihnen die gesetzlich vorgeschriebene Möglichkeit zur Kündigung Ihres Dauerschuldverhältnisses zur Verfügung zu stellen sowie der ordnungsgemäßen Bearbeitung Ihrer Kündigung."}</p>
          <p className="mt-4">{"Wenn die Kontaktaufnahme einen bereits zwischen Ihnen und uns geschlossenen Vertrag betrifft, erfolgt diese Datenverarbeitung auf Grundlage des Art. 6 Abs. 1 lit. b DSGVO. Ansonsten erfolgt die Datenverarbeitung auf Grundlage des Art. 6 Abs. 1 lit. c DSGVO, da wir gesetzlich dazu verpflichtet sind, Ihnen eine Kündigungsschaltfläche auf unserer Onlinepräsenz zur Verfügung zu stellen."}</p>
          <p className="mt-4">{"Ihre E-Mail-Adresse nutzen wir nur zur Bearbeitung Ihrer Kündigungserklärung. Ihre Daten werden anschließend unter Beachtung gesetzlicher Aufbewahrungsfristen gelöscht, sofern Sie der weitergehenden Verarbeitung und Nutzung nicht zugestimmt haben."}</p>
        </section>

        <section>
          <h2 className="font-palanquin text-3xl font-bold text-dark-blue">WhatsApp Business</h2>
          <p className="mt-4">Wenn Sie per WhatsApp mit uns in Geschäftskontakt treten, nutzen wir WhatsApp Business der WhatsApp Ireland Limited (4 Grand Canal Square, Grand Canal Harbour, Dublin 2, Irland). Hierzu verarbeiten wir Ihre bei WhatsApp hinterlegte Mobilfunknummer, gegebenenfalls Ihren Namen sowie weitere von Ihnen bereitgestellte Daten.</p>
          <p className="mt-4">Daten können an Server der Meta Platforms Inc. in den USA übermittelt werden. Für die USA besteht ein Angemessenheitsbeschluss der EU-Kommission (Trans-Atlantic Data Privacy Framework). Die Verarbeitung erfolgt je nach Zweck auf Grundlage von Art. 6 Abs. 1 lit. b oder lit. f DSGVO. Weitere Informationen finden Sie in den <a href="https://www.whatsapp.com/legal/#terms-of-service" target="_blank" rel="noreferrer" className="text-coral-red hover:underline">Nutzungsbedingungen</a> und der <a href="https://www.whatsapp.com/legal/#privacy-policy" target="_blank" rel="noreferrer" className="text-coral-red hover:underline">Datenschutzerklärung</a> von WhatsApp.</p>
        </section>

        <section>
          <h2 className="font-palanquin text-3xl font-bold text-dark-blue">{"Cookies"}</h2>
          <p className="mt-4">{"Unsere Website verwendet Cookies. Cookies sind kleine Textdateien, die im Internetbrowser bzw. vom Internetbrowser auf dem Computersystem eines Nutzers gespeichert werden. Ruft ein Nutzer eine Website auf, so kann ein Cookie auf dem Betriebssystem des Nutzers gespeichert werden. Dieser Cookie enthält eine charakteristische Zeichenfolge, die eine eindeutige Identifizierung des Browsers beim erneuten Aufrufen der Website ermöglicht."}</p>
          <p className="mt-4">{"Cookies werden auf Ihrem Rechner gespeichert. Daher haben Sie die volle Kontrolle über die Verwendung von Cookies. Durch die Auswahl entsprechender technischer Einstellungen in Ihrem Internetbrowser können Sie vor dem Setzen von Cookies benachrichtigt werden und über die Annahme einzeln entscheiden sowie die Speicherung der Cookies und Übermittlung der enthaltenen Daten verhindern. Bereits gespeicherte Cookies können jederzeit gelöscht werden. Wir weisen Sie jedoch darauf hin, dass Sie dann gegebenenfalls nicht sämtliche Funktionen dieser Website vollumfänglich nutzen können."}</p>
          <p className="mt-4">{"Unter den nachstehenden Links können Sie sich informieren, wie Sie die Cookies bei den wichtigsten Browsern verwalten (u.a. auch deaktivieren) können:"}</p>
          <ul className="mt-4 list-disc space-y-2 pl-6">
            <li>{"Chrome: "}<a href={"https://support.google.com/accounts/answer/61416?hl=de"} target="_blank" rel="noreferrer" className="break-words text-coral-red hover:underline [overflow-wrap:anywhere]">{"https://support.google.com/accounts/answer/61416?hl=de"}</a></li>
            <li>{"Microsoft Edge: "}<a href={"https://support.microsoft.com/de-de/microsoft-edge/cookies-in-microsoft-edge-lB6schen-63947406-40ac-c3b8-57b9-2a946a29ae09"} target="_blank" rel="noreferrer" className="break-words text-coral-red hover:underline [overflow-wrap:anywhere]">{"https://support.microsoft.com/de-de/microsoft-edge/cookies-in-microsoft-edge-lB6schen-63947406-40ac-c3b8-57b9-2a946a29ae09"}</a></li>
            <li>{"Mozilla Firefox: "}<a href={"https://support.mozilla.org/de/kb/cookies-erlauben-und-ablehnen"} target="_blank" rel="noreferrer" className="break-words text-coral-red hover:underline [overflow-wrap:anywhere]">{"https://support.mozilla.org/de/kb/cookies-erlauben-und-ablehnen"}</a></li>
            <li>{"Safari: "}<a href={"https://support.apple.com/de-de/guide/safari/manage-cookies-and-website-data-sfri11471/mac"} target="_blank" rel="noreferrer" className="break-words text-coral-red hover:underline [overflow-wrap:anywhere]">{"https://support.apple.com/de-de/guide/safari/manage-cookies-and-website-data-sfri11471/mac"}</a></li>
          </ul>
          <h3 className="mt-6 text-xl font-bold text-dark-blue">{"Technisch notwendige Cookies"}</h3>
          <p className="mt-4">{"Soweit nachstehend in der Datenschutzerklärung keine anderen Angaben gemacht werden setzen wir nur diese technisch notwendigen Cookies zu dem Zweck ein, unser Angebot nutzerfreundlicher, effektiver und sicherer zu machen. Des Weiteren ermöglichen Cookies unseren Systemen, Ihren Browser auch nach einem Seitenwechsel zu erkennen und Ihnen Services anzubieten. Einige Funktionen unserer Internetseite können ohne den Einsatz von Cookies nicht angeboten werden. Für diese ist es erforderlich, dass der Browser auch nach einem Seitenwechsel wiedererkannt wird."}</p>
          <p className="mt-4">{"Die Nutzung von Cookies oder vergleichbarer Technologien erfolgt auf Grundlage des § 25 Abs. 2 TDDDG. Die Verarbeitung Ihrer personenbezogenen Daten erfolgt auf Grundlage des Art. 6 Abs. 1 lit. f DSGVO aus unserem überwiegenden berechtigten Interesse an der Gewährleistung der optimalen Funktionalität der Website sowie einer nutzerfreundlichen und effektiven Gestaltung unseres Angebots."}</p>
          <p className="mt-4">{"Sie haben das Recht aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit dieser Verarbeitung Sie betreffender personenbezogener Daten zu widersprechen."}</p>
        </section>

        <section>
          <h2 className="font-palanquin text-3xl font-bold text-dark-blue">{"Plug-ins und Sonstiges"}</h2>
          <h3 className="mt-6 text-xl font-bold text-dark-blue">{"Verwendung von GoogleMaps"}</h3>
          <p className="mt-4">{"Wir verwenden auf unserer Website die Funktion zur Einbettung von GoogleMaps-Karten der Google Ireland Limited (Gordon House, Barrow Street, Dublin 4, Irland, \"Google\")."}</p>
          <p className="mt-4">{"Die Funktion ermöglicht die visuelle Darstellung von geographischen Informationen und interaktiven Landkarten. Dabei werden von Google bei Aufrufen der Seiten, in die GoogleMaps-Karten eingebunden sind, auch Daten der Besucher der Websites erhoben, verarbeitet und genutzt."}</p>
          <p className="mt-4">{"Ihre Daten werden dabei gegebenenfalls auch in die USA übermittelt. Für die USA ist ein Angemessenheitsbeschluss der EU-Kommission vorhanden, das Trans-Atlantic Data Privacy Framework (TADPF). Google hat sich nach dem TADPF zertifiziert und damit verpflichtet, europäische Datenschutzgrundsätze einzuhalten."}</p>
          <p className="mt-4">{"Die Nutzung von Cookies oder vergleichbarer Technologien erfolgt mit Ihrer Einwilligung auf Grundlage des § 25 Abs. 1 S. 1 TDDDG i.V.m. Art. 6 Abs. 1 lit. a DSGVO. Die Verarbeitung Ihrer personenbezogenen Daten erfolgt mit Ihrer Einwilligung auf Grundlage des Art. 6 Abs. 1 lit. a DSGVO. Sie können die Einwilligung jederzeit widerrufen, ohne dass die Rechtmäßigkeit der aufgrund der Einwilligung bis zum Widerruf erfolgten Verarbeitung berührt wird."}</p>
          <p className="mt-4">{"Nähere Informationen zur Erhebung und Nutzung der Daten durch Google finden Sie in den Datenschutzhinweisen von Google unter "}<a href={"https://www.google.com/privacypolicy.html"} target="_blank" rel="noreferrer" className="break-words text-coral-red hover:underline [overflow-wrap:anywhere]">{"https://www.google.com/privacypolicy.html"}</a>{". Dort haben Sie auch im Datenschutzcenter die Möglichkeit Ihre Einstellungen zu verändern, so dass Sie Ihre von Google verarbeiteten Daten verwalten und schützen können."}</p>
        </section>

        <section>
          <h2 className="font-palanquin text-3xl font-bold text-dark-blue">{"Betroffenenrechte und Speicherdauer"}</h2>
          <h3 className="mt-6 text-xl font-bold text-dark-blue">{"Dauer der Speicherung"}</h3>
          <p className="mt-4">{"Die Daten werden unter Berücksichtigung gesetzlicher Aufbewahrungsfristen gespeichert und dann nach Fristablauf gelöscht, sofern Sie der weitergehenden Verarbeitung und Nutzung nicht zugestimmt haben."}</p>
          <h3 className="mt-6 text-xl font-bold text-dark-blue">{"Rechte der betroffenen Person"}</h3>
          <p className="mt-4">{"Ihnen stehen bei Vorliegen der gesetzlichen Voraussetzungen folgende Rechte nach Art. 15 bis 20 DSGVO zu: Recht auf Auskunft, auf Berichtigung, auf Löschung, auf Einschränkung der Verarbeitung, auf Datenübertragbarkeit."}</p>
          <p className="mt-4">{"Außerdem steht Ihnen nach Art. 21 Abs. 1 DSGVO ein Widerspruchsrecht gegen die Verarbeitungen zu, die auf Art. 6 Abs. 1 f DSGVO beruhen, sowie gegen die Verarbeitung zum Zwecke von Direktwerbung."}</p>
        </section>

        <section>
          <h2 className="font-palanquin text-3xl font-bold text-dark-blue">{"Beschwerderecht bei der Aufsichtsbehörde"}</h2>
          <p className="mt-4">{"Sie haben gemäß Art. 77 DSGVO das Recht, sich bei der Aufsichtsbehörde zu beschweren, wenn Sie der Ansicht sind, dass die Verarbeitung Ihrer personenbezogenen Daten nicht rechtmäßig erfolgt."}</p>
          <p className="mt-4">{"Eine Beschwerde können Sie unter anderem bei der für uns zuständigen Aufsichtsbehörde einlegen, die Sie unter folgenden Kontaktdaten erreichen:"}</p>
          <p className="mt-4">{"Unabhängiges Landeszentrum für Datenschutz Schleswig-Holstein"}<br />{"Holstenstraße 98"}<br />{"24103 Kiel"}<br />{"Tel.: +49 431 9881200"}<br />{"Fax: +49 431 9881223"}<br />{"E-Mail: "}<a href={"mailto:mail@datenschutzzentrum.de"} className="break-words text-coral-red hover:underline [overflow-wrap:anywhere]">{"mail@datenschutzzentrum.de"}</a></p>
        </section>

        <section>
          <h2 className="font-palanquin text-3xl font-bold text-dark-blue">{"Widerspruchsrecht"}</h2>
          <p className="mt-4">{"Beruhen die hier aufgeführten personenbezogenen Datenverarbeitungen auf Grundlage unseres berechtigten Interesses nach Art. 6 Abs. 1 lit. f DSGVO, haben Sie das Recht aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit diesen Verarbeitungen mit Wirkung für die Zukunft zu widersprechen."}</p>
          <p className="mt-4">{"Nach erfolgtem Widerspruch wird die Verarbeitung der betroffenen Daten beendet, es sei denn, wir können zwingende schutzwürdige Gründe für die Verarbeitung nachweisen, die Ihren Interessen, Rechten und Freiheiten überwiegen, oder wenn die Verarbeitung der Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen dient."}</p>
        </section>
      </article>
    </main>
    <section className="bg-gradient-to-r from-cyan-950 to-cyan-900 padding-x padding-t pb-8"><Footer /></section>
  </div>
);

export default Datenschutz;
