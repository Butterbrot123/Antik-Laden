import bild2 from "../../assets/images/car3.jpg";
import { Link } from "react-router-dom";

const SpecialOffer = () => {
  return (
    <div className="home-container flex flex-col items-center bg-dark-red md:flex-row">
      <section className="max-container flex items-center justify-wrap gap-10 padding max-md:flex-col-reverse md:gap-12">
        <div className="flex-1">
          <img
            src={bild2}
            alt="Antikes Auto auf einer Straße"
            width={600}
            height={400}
            className="object-contain w-full duration-700 transition-transform transform-gpu hover:scale-110"
            itemProp="image"
          />
        </div>

        <div className="flex flex-1 flex-col">
          <h2 className="font-palanquin text-4xl capitalize text-white font-bold lg:max-w-lg">
            Kein <span className="text-coral-red">Weg</span> ist zu{" "}
            <span className="text-coral-red">Weit</span> für uns
          </h2>

          <p className="mt-4 lg:max-w-lg info-text text-white">
            Von Glücksburg aus sind wir in ganz Schleswig-Holstein und darüber
            hinaus unterwegs – auf Auktionen und auf der Suche nach besonderen
            Antiquitäten. Wenn Sie antike Schätze oder einen Nachlass anbieten möchten,
            sprechen Sie uns gerne an.
          </p>
          <div className="mt-11 flex flex-wrap gap-4">
            <div className="flex max-sm:justify-center items-center max-sm:w-full">
              <Link to="/kontakt">
                <button className="secondary-button mt-6 flex justify-center items-center gap-2 px-7 py-4 border font-montserrat text-lg leading-none bg-coral-red text-white border-coral-red transform transition-transform hover:scale-105 hover:bg-yellow-600 rounded-full">
                  Kontakt aufnehmen
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SpecialOffer;
