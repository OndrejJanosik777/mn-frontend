import React from 'react';
import { render, fireEvent, screen, within } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { treatments, treatmentUrl } from '../../app/treatments';
import api from '../../app/features/apiSlice';
import language, { LanguageProvider } from '../../app/language';

jest.mock('../../app/features/appointmentApi', () => ({
  useTreatmentsQuery: () => ({ data: require('../../app/services.json') }),
  useHoursQuery: () => ({ data: [] }),
}));

global.TextEncoder = require('util').TextEncoder;
// CRA's Jest resolver cannot load the react-router/dom subpath.
jest.mock('react-router-dom', () => jest.requireActual('react-router'));
const { MemoryRouter, Routes, Route } = require('react-router-dom');
const Nav = require('../../components/c01-nav-bar/c01').default;
const TreatmentPage = require('./p05').default;

beforeEach(() => jest.spyOn(window, 'scrollTo').mockImplementation(() => {}));
afterEach(() => jest.restoreAllMocks());

test('Sprachwahl übersetzt Menü und Behandlungen und bleibt gespeichert', () => {
  const makeStore = () => configureStore({ reducer: { language } });
  const store = makeStore();
  render(<Provider store={store}><LanguageProvider><MemoryRouter><Nav /></MemoryRouter></LanguageProvider></Provider>);
  const select = screen.getByRole('combobox', { name: 'Sprache' });
  fireEvent.change(select, { target: { value: 'en' } });
  expect(screen.getByText('About me')).toBeInTheDocument();
  expect(screen.getByText('Classical massage')).toBeInTheDocument();
  expect(document.documentElement.lang).toBe('en');
  fireEvent.change(select, { target: { value: 'pl' } });
  expect(screen.getByText('Umów wizytę')).toBeInTheDocument();
  expect(screen.getByText('Masaż klasyczny')).toBeInTheDocument();
  expect(makeStore().getState().language).toBe('pl');
  fireEvent.change(select, { target: { value: 'de' } });
  expect(screen.getByText('Startseite')).toBeInTheDocument();
  localStorage.removeItem('mn_language');
});

test('Hauptnavigation zeigt deutsche Seitennamen', () => {
  render(<MemoryRouter><Nav /></MemoryRouter>);
  expect(screen.getByRole('link', { name: 'Startseite' })).toHaveAttribute('href', '/');
  expect(screen.getByRole('link', { name: 'Über mich' })).toHaveAttribute('href', '/ueber-mich');
  expect(screen.getByRole('link', { name: 'Termin buchen' })).toHaveAttribute('href', '/termin-reservation');
});

test.each(treatments)('%s ist über das Menü erreichbar', (title, slug) => {
  const store = configureStore({ reducer: { api }, middleware: get => get({ serializableCheck: false }) });
  render(
    <Provider store={store}>
      <MemoryRouter>
        <Nav />
        <Routes>
          <Route path="/" element={<div />} />
          <Route path={treatmentUrl(slug)} element={<TreatmentPage slug={slug} title={title} />} />
          <Route path="/termin-reservation" element={<h1>Reservierung</h1>} />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
  fireEvent.click(screen.getByText('Angebot'));
  fireEvent.click(screen.getByRole('link', { name: title }));
  const main = within(screen.getByRole('main'));
  expect(main.getByRole('heading', { level: 1 }).textContent).toBeTruthy();
  fireEvent.click(main.getAllByRole('link', { name: /Termin buchen/ })[0]);
  expect(screen.getByText('Reservierung')).toBeTruthy();
  expect(store.getState().api.activeService).toBeGreaterThan(0);
});
