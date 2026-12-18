import heroImage from '../../assets/images/laden1-sharp.png';

const HeroSection = () => {
  return (
    <section className="relative flex min-h-[520px] w-full items-center justify-center overflow-hidden bg-cover bg-center bg-no-repeat sm:min-h-[620px]" style={{ backgroundImage: `url(${heroImage})`, backgroundPosition: "center" }}>
      <div className="hero-overlay-dark" />
      <div className="relative z-10 w-full px-4 pt-16 text-center animate-slide-in sm:px-6 sm:pt-0">
        <h1 className="mx-auto max-w-5xl break-words font-palanquin text-4xl font-bold leading-tight text-white sm:text-7xl lg:text-8xl">
          <span className="text-coral-red">Persönlich für Sie da</span>
        </h1>
        <p className="primary-text mx-auto mt-5 max-w-3xl text-base leading-7 text-white sm:mt-7 sm:text-2xl sm:leading-relaxed lg:text-3xl">
          Lernen Sie Andreas Brix und seine Leidenschaft für Antiquitäten kennen.
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
