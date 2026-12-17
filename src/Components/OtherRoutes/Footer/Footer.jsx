import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { FiMapPin, FiPhone, FiMail } from "react-icons/fi";
import { navigationLinks } from "../../NavigationBar/navigationLinks";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 lg:col-span-4">
            <Link to="/" className="inline-block mb-5">
              <img
                src="/swambuildcon-logo.png"
                alt="SWAM Buildcon"
                width="708"
                height="178"
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="text-slate-300 font-light text-sm leading-relaxed mb-6 max-w-sm">
              Creating timeless residential and commercial landmarks rooted in structural
              reliability, natural light, and enduring quality across Ahmedabad.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/swam.buildcon/"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full border border-white/20 hover:border-gold-400 text-white/80 hover:text-gold-400 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <FaInstagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61590444792395"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full border border-white/20 hover:border-gold-400 text-white/80 hover:text-gold-400 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <FaFacebookF className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation & Projects */}
          <div className="md:col-span-3 lg:col-span-4 grid grid-cols-2 gap-6">
            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-gold-400 mb-5">
                Navigation
              </h4>
              <ul className="space-y-3 text-sm">
                {navigationLinks.map((link) => (
                  <li key={link.id}>
                    <Link
                      to={link.path}
                      className="text-slate-300 hover:text-gold-300 transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-gold-400 mb-5">
                Developments
              </h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link to="/projects/signet" className="text-slate-300 hover:text-gold-300 transition-colors">
                    Signet
                  </Link>
                </li>
                <li>
                  <Link to="/projects/swam-symphony" className="text-slate-300 hover:text-gold-300 transition-colors">
                    Swam Symphony
                  </Link>
                </li>
                <li>
                  <Link to="/projects/shypram-hights" className="text-slate-300 hover:text-gold-300 transition-colors">
                    Shypram Heights
                  </Link>
                </li>
                <li>
                  <Link to="/completed" className="text-slate-300 hover:text-gold-300 transition-colors">
                    Completed Landmarks
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Office */}
          <div className="md:col-span-4 lg:col-span-4">
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-gold-400 mb-5">
              Corporate Office
            </h4>
            <div className="space-y-3.5 text-sm text-slate-300 font-light">
              <div className="flex items-start gap-2.5">
                <FiMapPin className="w-4 h-4 text-gold-400 shrink-0 mt-1" />
                <span>
                  Survey No. 61, Signet, Opp. Khodiyar Temple, Kaligam Road, New Ranip,
                  Ahmedabad - 382470
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <FiPhone className="w-4 h-4 text-gold-400 shrink-0" />
                <a href="tel:+917927592000" className="hover:text-gold-300 transition-colors">
                  +91 79 2759 2000
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <FiMail className="w-4 h-4 text-gold-400 shrink-0" />
                <a
                  href="mailto:info@swambuildcon.com"
                  className="text-gold-400 hover:text-gold-300 hover:underline transition-colors"
                >
                  info@swambuildcon.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>© {currentYear} SWAM Buildcon. All rights reserved.</div>
          <div className="flex items-center gap-2">
            <span>Crafted by</span>
            <a
              href="https://www.blisssolution.in/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center opacity-80 hover:opacity-100 transition-opacity"
            >
              <img src="/BlissWhiteLogo.png" alt="Bliss Solution" className="h-4 w-auto object-contain" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
