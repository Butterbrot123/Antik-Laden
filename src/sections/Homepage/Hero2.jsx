import { Link } from 'react-router-dom';
import BannerImage from '../../assets/images/compass.png';
import { useEffect } from 'react';
import { Helmet } from 'react-helmet';

const Home = () => {
  useEffect(() => {
    const textSection = document.querySelector('.home-text-section');
    textSection.classList.add('animate-slide-in');
  }, []);

  return (
    <div className="home-container flex min-h-screen flex-col items-center justify-center overflow-x-hidden bg-gradient-to-r from-cyan-950 via-cyan-900 to-cyan-950 px-4 py-4 md:flex-row md:px-8">
      <Helmet>
        <title>Antiquitäten verkaufen in Glücksburg | Schatzinsel</title>
        <meta
          name="description"
          content="Sie möchten Antiquitäten in Glücksburg oder Flensburg verkaufen? Die Schatzinsel kauft Sammlerstücke, Schmuck, Uhren, Postkarten und ganze Nachlässe an."
        />
      </Helmet>
      <div className="home-banner-container max-w-full text-center md:w-1/2 md:text-left lg:mt-16">
        <div className="home-text-section p-8 animate-slide-in">
          <h1 className="mt-2 break-words font-palanquin text-4xl font-bold leading-tight text-light-yellow sm:text-5xl lg:mt-8 lg:mb-4 lg:text-6xl xl:text-7xl">
            Antiquitäten verkaufen{" "}
            <span className="block text-coral-red">in Glücksburg</span>
          </h1>
          <p className="font-handwritten primary-text mt-5 max-w-2xl text-base leading-7 text-light-yellow sm:mt-7 sm:text-2xl sm:leading-relaxed lg:text-2xl">
           Die Schatzinsel ist Ihr Ansprechpartner für den Ankauf von Antiquitäten, Sammlerstücken und ganzen Nachlässen in Glücksburg, Flensburg und Umgebung. Bieten Sie uns Ihre Schätze an!
          </p>
          <div className="mt-6 flex max-sm:justify-center items-center max-sm:w-full">
            <Link to="/kontakt">
              <button className="secondary-button mt-6 flex justify-center items-center gap-2 px-7 py-4 border font-montserrat text-lg leading-none bg-dark-red text-white border-dark-red transform transition-transform hover:scale-105 hover:bg-yellow-600 hover:border-yellow-600 rounded-full">
                Antiquitäten anbieten
              </button>
            </Link>
          </div>
        </div>
      </div>
      <div className="home-image-section mt-10 hidden md:mt-16 md:block md:w-1/2">
        <img
          src={BannerImage}
          alt="Antiker Kompass – Schatzinsel Glücksburg"
          className="w-90 h-auto max-w-md mx-auto  transition-transform transform-gpu duration-700 hover:scale-110"
          width="800"
          height="533"
        />
      </div>
    </div>
  );
};

export default Home;
