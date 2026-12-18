import { Link } from 'react-router-dom';
import foto from "../../assets/images/bild2.jpg";
import ScrollReveal from "../../components/ScrollReveal";

const SuperQuality = () => {
  return (
    <section className="padding bg-amber-50">
      <div className="max-container flex w-full items-center justify-between gap-10 max-md:flex-col md:gap-12">
        <ScrollReveal className="flex-1">
          <div className="flex justify-center items-center">
          <img
            src={foto}
            alt="Schatzinsel Über Uns - Kennenlernen"
            width={570}
            height={522}
            className="object-contain duration-700 transition-transform transform-gpu hover:scale-110"
            itemProp="image"  
          />
          </div>
        </ScrollReveal>

        <ScrollReveal className="flex flex-1 flex-col" delay={120}>
          <h2 className="font-palanquin text-4xl capitalize font-bold lg:max-w-lg">
            Möchten Sie mich
            <span className="text-coral-red"> kennenlernen</span>?
          </h2>
          <p className="mt-4 lg:max-w-lg info-text">
            Meine Begeisterung für historische Gegenstände und ihre Geschichten
            begann bereits in meiner Kindheit. Aus diesem persönlichen Interesse
            entwickelte sich meine berufliche Leidenschaft. Jedes Objekt ist
            einzigartig und erzählt ein Stück Vergangenheit – genau diese
            Verbindung aus Geschichte, Handwerk und Persönlichkeit fasziniert
            mich bis heute.
          </p>
          <div className='mt-6 flex max-sm:justify-center items-center max-sm:w-full'>
            <Link to="/about">
              <button className="secondary-button mt-6 flex justify-center items-center gap-2 px-7 py-4 border font-montserrat text-lg leading-none bg-coral-red text-white border-coral-red transform transition-transform hover:scale-105 hover:bg-yellow-600 rounded-full">
                Mehr über mich erfahren
              </button>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default SuperQuality;
