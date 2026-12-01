
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import './Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const links = [
    { name: t('home'), href: '#home' },
    { name: t('about'), href: '#about' },
    { name: t('services'), href: '#services' },
    { name: t('gallery'), href: '#gallery' },
    { name: t('contact'), href: '#contact' },
  ];

  return (
    <header className="navbar">
      <a href="#home" className="navbar-logo">
        <span className="logo-name">AURELLE<span>.</span></span>
        <small>{t('brandTagline')}</small>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={t('menuToggle')}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

      <nav
        id="primary-navigation"
        className={menuOpen ? 'nav-links open' : 'nav-links'}
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
          >
            {link.name}
          </a>
        ))}

        <select
          className="language-select"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          aria-label={t('chooseLanguage')}
        >
          <option value="en">EN</option>
          <option value="fr">FR</option>
        </select>

        <a
          href="#booking"
          className="nav-booking"
          onClick={() => setMenuOpen(false)}
        >
          {t('bookNow')}
        </a>
      </nav>
    </header>
  );
}

export default Navbar;
