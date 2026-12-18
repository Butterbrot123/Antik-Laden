const Button = ({
  label,
  iconURL,
  backgroundColor = "bg-coral-red",
  textColor = "text-white",
  borderColor = "border-coral-red",
  fullWidth,
  type = "button",
  onClick,
  disabled = false,
  className = "",
}) => {
  const buttonClasses = [
    "flex justify-center items-center gap-2 px-7 py-4 border font-montserrat text-lg leading-none rounded-full",
    backgroundColor,
    textColor,
    borderColor,
    fullWidth && "w-full",
    disabled && "opacity-50 cursor-not-allowed",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type={type}
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled}
    >
      {label}
      {iconURL && (
        <img
          src={iconURL}
          alt=""
          aria-hidden="true"
          className="ml-2 rounded-full w-5 h-5"
        />
      )}
    </button>
  );
};

export default Button;


