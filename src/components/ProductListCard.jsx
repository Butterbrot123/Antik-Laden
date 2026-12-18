import { useState } from 'react';

const ProductListCard = ({ imgURL, name, description }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <article
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-4 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:bg-white/10 hover:shadow-2xl sm:p-5"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img
        src={imgURL}
        alt={name}
        className={`h-56 w-full rounded-2xl object-cover transition duration-500 group-hover:scale-[1.03] cursor-pointer sm:h-64 ${
          isHovered ? 'filter-none' : 'filter-grayscale'
        }`}
      />

      <h3 className="mt-5 text-center font-palanquin text-2xl font-semibold leading-tight text-coral-red">
        {name}
      </h3>

      <p className="mt-3 flex-1 text-center font-montserrat text-sm leading-6 text-light-yellow/80">
        {description}
      </p>
    </article>
  );
};

export default ProductListCard;
