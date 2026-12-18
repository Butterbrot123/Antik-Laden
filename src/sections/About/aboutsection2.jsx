import laden2 from "../../assets/images/laden2.jpg";

const AboutSection2 = () => {
  return (
    <div className="bg-light-yellow padding ">
    <section
      id="about-us"
      className="max-container flex items-center justify-between gap-10 padding max-md:flex-col md:gap-12"
    >
      <div className="flex flex-1 justify-center items-center duration-700 transition-transform transform-gpu hover:scale-105">
        <img
          src={laden2}
          alt="Innenansicht des Ladens - Bereich 2"
          width={570}
          height={522}
          className="w-full max-w-xl rounded-2xl object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col">
        <h2 className="font-palanquin text-4xl capitalize text-dark-blue font-bold lg:max-w-lg">
          Wir haben auch einen 
          <span className="text-coral-red"> Laden!</span>  
        </h2>
        <p className="mt-4 lg:max-w-lg text-dark-blue info-text">
        Bei uns können Sie in unserem Geschäft in der straße in Glücksburg stöbern. 
        Kommen Sie doch vorbei, wenn sie in der Nähe sind und machen Sie sich unverbindlich ein Bild von uns! 
        Somit können Sie uns vorab einmal kennen lernen und sich vergewissern, dass Sie uns Ihre Antiquitäten mit gutem Gewissen überlassen können. 
        Gerne können Sie auch Ihre Antiquitäten zu uns ins Geschäft bringen und sich vor Ort beraten lassen.
        </p>
      </div>
    </section>
     </div>
  );
};

export default AboutSection2;
