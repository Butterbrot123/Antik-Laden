const ServiceCard = ({ imgURL, label, subtext }) => {
  return (
    <div className="h-full w-full min-w-0 rounded-[20px] shadow-3xl px-6 py-8 lg:px-8 lg:py-10">
      <div className="w-11 h-11 flex justify-center items-center bg-coral-red rounded-full">
        <img src={imgURL} alt={label} width={24} height={24} />
      </div>
      <h3 className="mt-5 font-palanquin text-2xl leading-tight font-bold">
        {label}
      </h3>
      <p className="mt-3 break-words font-montserrat text-lg leading-normal text-slate-gray">
        {subtext}
      </p>
    </div>
  );
};

export default ServiceCard;
