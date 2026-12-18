import { products } from "../../constants";
import ProductListCard from "../../components/ProductListCard";
import ScrollReveal from "../../components/ScrollReveal";

const PopularProducts = () => {
  return (
    <div className="bg-dark-red">
    <section id="products" className="max-container min-h-screen overflow-x-hidden padding">
      <div className="max-w-3xl">
        <p className="font-montserrat text-sm font-semibold uppercase tracking-[0.2em] text-coral-red">
          Unsere Ankaufbereiche
        </p>
        <h2 className="mt-3 font-palanquin text-4xl font-bold leading-tight text-light-yellow sm:text-5xl">
          Was
          <span className="text-coral-red"> Kaufen</span> wir gerne ein?
        </h2>
        <p className="mt-5 max-w-2xl font-montserrat text-base leading-7 text-light-yellow/80 sm:text-lg">
        Unsere Leidenschaft liegt vor allem im Ankauf von Postkarten, Orden, alten Fotos und anderen bezaubernden Schätzen. 
        Zudem sind wir kontinuierlich auf der Suche nach weiteren einzigartigen Fundstücken von ästhetischem Wert.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product, index) => (
          <ScrollReveal key={product.name} delay={index * 70}>
            <ProductListCard {...product} />
          </ScrollReveal>
        ))}
      </div>
    </section>

    </div>
   
   
  );
};

export default PopularProducts;

