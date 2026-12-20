import { LanguageProvider, useLanguage } from './app/language';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, HashRouter, Routes, Route } from 'react-router-dom';
import { apiOrigin } from './app/apiOrigin';
import { Provider } from 'react-redux';
import store from './app/store/store.js';


import C01_NAV_BAR from './components/c01-nav-bar/c01.js';
import CookieNotice from './components/cookie-notice/CookieNotice';
import reportWebVitals from './reportWebVitals';
// impoting pages
import TreatmentPage from './pages/p05-treatment/p05';
import { treatments, treatmentUrl } from './app/treatments';
import P00_PLAYGROUND from './pages/p00-playground/p00.js';
import P01_WELCOME from './pages/p01-welcome/p01.js';
import P02_ABOUT_ME from './pages/p02-about-me/p02.js';
import P03_TERMIN_RESERVATION from './pages/p03-termin-reservation/p03.js';
import P04_CONTACT from './pages/p04-contact/p04.js';
import Admin from './pages/p06-admin/p06';
import Terms from './pages/p07-agb/Terms';
import Privacy from './pages/p08-privacy/Privacy';
// importing styles
import './index.scss';

function AdminPage() {
  const { t } = useLanguage();
  return apiOrigin ? <a href={apiOrigin + '/admin/'}>{t('Zur Praxisverwaltung')}</a> : <Admin />;
}

const Router = apiOrigin ? HashRouter : BrowserRouter;
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  // <React.StrictMode>
  <Provider store={store}>
    <LanguageProvider>
      <Router>
        <CookieNotice />
        <C01_NAV_BAR />
        <Routes>
          <Route path="/" element={<P01_WELCOME />} />
          {process.env.NODE_ENV === 'development' && (
            <Route path="/playground" element={<P00_PLAYGROUND />} />
          )}
          <Route path="/welcome" element={<P01_WELCOME />} />
          <Route path="/ueber-mich" element={<P02_ABOUT_ME />} />
          <Route path="/about-me" element={<P02_ABOUT_ME />} />
          <Route path="/termin-reservation" element={<P03_TERMIN_RESERVATION />} />
          <Route path="/kontakt" element={<P04_CONTACT />} />
          <Route path="/agb" element={<Terms />} />
          <Route path="/datenschutz" element={<Privacy />} />
          <Route path="/verwaltung" element={<AdminPage />} />
          {treatments.map(([title, slug]) => (
            <Route key={slug} path={treatmentUrl(slug)} element={<TreatmentPage key={slug} slug={slug} title={title} />} />
          ))}
        </Routes>
      </Router>
    </LanguageProvider>
  </Provider>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
