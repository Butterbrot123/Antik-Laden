import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const Nav = () => {
  const links = [
    { name: "Startseite", link: "/" },
    { name: "Über Uns", link: "/about" },
    { name: "Dienste", link: "/dienste" },
    { name: "Ankauf", link: "/ankauf" },
    { name: "Kontakt", link: "/kontakt" },
  ];
  const [open, setOpen] = useState(false);

  const closeNavbar = () => {
    setOpen(false);
  };

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-cyan-950/95 shadow-xl backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-4 sm:px-6 lg:px-10">
        <Link
          to="/"
          onClick={closeNavbar}
          className="flex items-center font-headline brand-lettering text-2xl tracking-tight text-white"
        >
          <span className="mr-2 text-3xl text-coral-red">
            <ion-icon name="logo-ionic"></ion-icon>
          </span>
          Schatzinsel
        </Link>

        <div
          onClick={() => setOpen(!open)}
          role="button"
          tabIndex={0}
          aria-label={open ? "Menü schließen" : "Menü öffnen"}
          aria-expanded={open}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") setOpen(!open);
          }}
          className="cursor-pointer text-3xl text-white lg:hidden"
        >
          <ion-icon name={open ? "close" : "menu"}></ion-icon>
        </div>

        <ul
          className={`absolute left-0 top-full w-full border-t border-white/10 bg-cyan-950 px-4 py-5 transition-all duration-300 sm:px-6 lg:static lg:flex lg:w-auto lg:items-center lg:gap-2 lg:border-0 lg:bg-transparent lg:p-0 ${
            open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0 lg:pointer-events-auto lg:translate-y-0 lg:opacity-100"
          }`}
        >
          {links.map((link) => (
            <li key={link.name}>
              <NavLink
                to={link.link}
                end={link.link === "/"}
                onClick={closeNavbar}
                className={({ isActive }) =>
                  `block rounded-full px-4 py-2 font-montserrat text-base font-semibold transition-colors duration-300 ${
                    isActive
                      ? "bg-coral-red text-white"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};

export default Nav;
