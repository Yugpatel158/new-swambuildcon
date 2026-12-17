import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiChevronDown, FiMenu, FiX } from "react-icons/fi";
import { navigationLinks } from "./navigationLinks";

const NavigationBar = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileMenuState, setMobileMenuState] = useState({ open: false, path: "" });
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();
  const mobileMenuOpen = mobileMenuState.open && mobileMenuState.path === location.pathname;

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 36;
      setScrolled((prev) => (prev !== next ? next : prev));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenus = () => {
    setMobileMenuState({ open: false, path: location.pathname });
    setMobileDropdownOpen(null);
    setActiveDropdown(null);
  };

  const toggleMobileMenu = () => {
    setMobileMenuState((prev) => {
      const currentlyOpen = prev.open && prev.path === location.pathname;
      return { open: !currentlyOpen, path: location.pathname };
    });
  };

  const toggleMobileDropdown = (id) => {
    setMobileDropdownOpen((prev) => (prev === id ? null : id));
  };

  const isLinkActive = (link) => {
    if (link.path === "/" && location.pathname === "/") return true;
    if (link.path !== "/" && location.pathname.startsWith(link.path)) return true;
    if (
      link.id === 3 &&
      (location.pathname === "/ongoing" ||
        location.pathname === "/completed" ||
        location.pathname === "/signet")
    ) {
      return true;
    }
    if (link.id === 5 && location.pathname.startsWith("/news")) return true;
    if (link.dropdownItems?.some((item) => location.pathname === item.path)) return true;
    return false;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transform-gpu transition-all duration-300 ${
        scrolled || mobileMenuOpen
          ? "bg-navy-950/95 backdrop-blur-md border-b border-white/10 shadow-lg py-3"
          : "bg-gradient-to-b from-navy-950/85 to-transparent py-4 sm:py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            onClick={closeMenus}
            className="flex items-center shrink-0 focus:outline-none"
            aria-label="SWAM Buildcon Home"
          >
            <img
              src="/swambuildcon-logo.png"
              alt="SWAM Buildcon"
              width="708"
              height="178"
              className="h-9 sm:h-11 w-auto object-contain"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-6 xl:gap-8" aria-label="Primary Navigation">
            {navigationLinks.map((link) => {
              const active = isLinkActive(link);

              return (
                <div
                  key={link.id}
                  className="relative py-1"
                  onMouseEnter={() => link.hasDropdown && setActiveDropdown(link.id)}
                  onMouseLeave={() => link.hasDropdown && setActiveDropdown(null)}
                >
                  <Link
                    to={link.path}
                    onClick={closeMenus}
                    className={`flex items-center gap-1 text-sm tracking-wide transition-colors duration-200 ${
                      active
                        ? "text-gold-400 font-medium"
                        : "text-white/85 hover:text-white font-normal"
                    }`}
                  >
                    <span>{link.name}</span>
                    {link.hasDropdown && (
                      <FiChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          activeDropdown === link.id ? "rotate-180 text-gold-400" : "text-white/60"
                        }`}
                      />
                    )}
                  </Link>

                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gold-400" />
                  )}

                  {link.hasDropdown && (
                    <div
                      className={`absolute top-full left-0 pt-3 w-52 transition-all duration-200 transform-gpu ${
                        activeDropdown === link.id
                          ? "opacity-100 visible translate-y-0"
                          : "opacity-0 invisible -translate-y-1 pointer-events-none"
                      }`}
                    >
                      <div className="bg-white text-navy-950 border border-slate-200 rounded-lg shadow-xl py-2 overflow-hidden">
                        {link.dropdownItems.map((subItem) => {
                          const subActive = location.pathname === subItem.path;
                          return (
                            <Link
                              key={subItem.path}
                              to={subItem.path}
                              onClick={closeMenus}
                              className={`block px-4 py-2.5 text-sm transition-colors ${
                                subActive
                                  ? "text-gold-600 bg-slate-50 font-semibold border-l-2 border-gold-500"
                                  : "text-navy-900 hover:bg-slate-50 hover:text-gold-600"
                              }`}
                            >
                              {subItem.name}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              onClick={closeMenus}
              className="hidden sm:inline-flex items-center px-5 py-2 text-xs uppercase tracking-[0.16em] font-semibold rounded-sm bg-gold-400 hover:bg-gold-300 text-navy-950 transition-colors duration-200"
            >
              Enquire Now
            </Link>

            <button
              type="button"
              onClick={toggleMobileMenu}
              className="lg:hidden p-2 text-white hover:text-gold-400 transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden transition-all duration-300 ease-out overflow-hidden ${
          mobileMenuOpen
            ? "max-h-[85vh] opacity-100 border-b border-white/10 bg-navy-950"
            : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 pt-3 pb-6 space-y-1">
          {navigationLinks.map((link) => {
            const active = isLinkActive(link);
            const isDropdownOpen = mobileDropdownOpen === link.id;

            return (
              <div key={link.id} className="border-b border-white/10 last:border-none">
                <div className="flex items-center justify-between">
                  <Link
                    to={link.path}
                    onClick={closeMenus}
                    className={`block py-3 text-base font-normal tracking-wide ${
                      active ? "text-gold-400 font-medium" : "text-white/90"
                    }`}
                  >
                    {link.name}
                  </Link>
                  {link.hasDropdown && (
                    <button
                      type="button"
                      onClick={() => toggleMobileDropdown(link.id)}
                      className="p-2 text-white/60 hover:text-gold-400"
                      aria-label={`Toggle ${link.name} submenu`}
                    >
                      <FiChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isDropdownOpen ? "rotate-180 text-gold-400" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>

                {link.hasDropdown && isDropdownOpen && (
                  <div className="pb-3 pl-4 space-y-1">
                    {link.dropdownItems.map((subItem) => (
                      <Link
                        key={subItem.path}
                        to={subItem.path}
                        onClick={closeMenus}
                        className={`block py-2 px-3 text-sm ${
                          location.pathname === subItem.path
                            ? "text-gold-400 font-medium"
                            : "text-white/75 hover:text-white"
                        }`}
                      >
                        {subItem.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          <div className="pt-4">
            <Link
              to="/contact"
              onClick={closeMenus}
              className="block text-center w-full py-3 text-xs uppercase tracking-[0.18em] font-semibold rounded-sm bg-gold-400 text-navy-950"
            >
              Enquire Now
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default NavigationBar;
