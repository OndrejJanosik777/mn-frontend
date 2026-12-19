import React from 'react';
import { NavLink } from 'react-router-dom';
import './c01.scss';

export default function C01_NAV_BAR() {
  return (
    <nav className="c01-nav-bar" aria-label="Hauptnavigation">
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M12 20Q5 13 12 3Q19 13 12 20ZM10 20Q3 18 3 7L8 10M14 20Q21 18 21 7L16 10M4 13L1 14Q4 21 10 21M20 13L23 14Q20 21 14 21" />
      </svg>
      <div>
        <NavLink to="/welcome">Welcome</NavLink>
        <NavLink to="/about-me">About me</NavLink>
        <NavLink to="/termin-reservation">Termin Reservation</NavLink>
      </div>
    </nav>
  );
}
