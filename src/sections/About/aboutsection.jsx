import foto from "../../assets/images/bild2.jpg";

const AboutSection = () => {
  return (
    <div className="bg-dark-red padding ">
      <div
        id="about-us"
        className="flex w-full items-center justify-between gap-10 overflow-x-hidden max-md:flex-col md:gap-12"
        style={{ margin: 0 }}
      >
        <div className="flex flex-1 flex-col">
          <h2 className="font-palanquin text-4xl text-white capitalize font-bold lg:max-w-lg">
            Wer
            <span className="text-coral-red"> ich </span>
            bin!
          </h2>
          <p className="mt-4 lg:max-w-lg info-text text-white">
            Mein großes Interesse an antiken Gegenständen begann schon früh als
            Hobby. Diese Leidenschaft habe ich schließlich zu meinem Beruf
            gemacht. Antike Schätze sind für mich mehr als nur Gegenstände: Ihre
            Besitzer verbinden damit Erinnerungen und persönliche Geschichten.
            Deshalb ist es mir wichtig, Ihnen mit Verständnis und Respekt zu
            begegnen und Ihre Wünsche zu berücksichtigen. Wenn ich Sie besuche,
            schaue ich mir Ihre Stücke genau an und berate Sie persönlich über
            deren Wert.
          </p>
        </div>

        <div className="flex-1 flex justify-center items-center transition-transform transform-gpu duration-700 hover:scale-90">
          <img
            src={foto}
            alt="Schatzinsel - Kennenlernen"
            width={570}
            height={522}
            className="object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default AboutSection;

