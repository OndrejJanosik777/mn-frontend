import { useLanguage, languages } from '../../app/language';
import React, { useEffect, useRef } from 'react';
import { treatments, treatmentUrl } from '../../app/treatments';
import { NavLink } from 'react-router-dom';
import './c01.scss';

export default function C01_NAV_BAR() {
  const { t, code, select } = useLanguage();
  const menu = useRef(null);

  useEffect(() => {
    const details = menu.current;
    function closeOutside(event) {
      if (!details.contains(event.target)) details.open = false;
    }
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('focusin', closeOutside);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('focusin', closeOutside);
    };
  }, []);

  function handleEscape(event) {
    if (event.key === 'Escape' && menu.current.open) {
      menu.current.open = false;
      menu.current.querySelector('summary').focus();
    }
  }

  return (
    <nav className="c01-nav-bar" aria-label={t('Hauptnavigation')}>
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M12 20Q5 13 12 3Q19 13 12 20ZM10 20Q3 18 3 7L8 10M14 20Q21 18 21 7L16 10M4 13L1 14Q4 21 10 21M20 13L23 14Q20 21 14 21" />
      </svg>
      <div>
        <NavLink to="/">{t('Startseite')}</NavLink>
        <details ref={menu} onKeyDown={handleEscape}>
          <summary>{t('Angebot')}</summary>
          <ul>
            {treatments.map(([title, slug]) => (
              <li key={slug}>
                <NavLink to={treatmentUrl(slug)} onClick={() => { menu.current.open = false; }}>{t(title)}</NavLink>
              </li>
            ))}
          </ul>
        </details>
        <NavLink to="/ueber-mich">{t('Über mich')}</NavLink>
        <NavLink to="/termin-reservation">{t('Termin buchen')}</NavLink>
      </div>
      <select className="language-select" value={code} aria-label={t('Sprache')}
        onChange={event => select(event.target.value)}>
        {Object.entries(languages).map(([key, name]) => (
          <option key={key} value={key} lang={key}>{name}</option>
        ))}
      </select>
    </nav>
  );
}
