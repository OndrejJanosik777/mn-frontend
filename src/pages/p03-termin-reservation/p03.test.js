import React from 'react';
import { HashRouter } from 'react-router';
import { fireEvent, render, screen } from '@testing-library/react';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import moment from 'moment';
import reservation from '../../app/features/reservationSlice';
import { useBusyQuery, useRequestAppointmentMutation } from '../../app/features/appointmentApi';
import Reservation from './p03';
import language, { LanguageProvider, useLanguage } from '../../app/language';

function SwitchLanguage() {
  const { select } = useLanguage();
  return <button onClick={() => select('pl')}>Polski</button>;
}

jest.mock('../../app/features/appointmentApi', () => ({
  useTreatmentsQuery: () => ({ data: [[2, 'Klassische Massage', 60]] }),
  useHoursQuery: () => ({ data: [['Montag', [[720, 1230]], 0]] }),
  useBusyQuery: jest.fn(), useRequestAppointmentMutation: jest.fn(),
}));

test('Sprachwechsel behält Termin und Eingaben bei', () => {
  jest.spyOn(window, 'scrollTo').mockImplementation(() => {});
  const api = { activeService: 2, activeMoment: moment('2035-01-01') };
  const store = configureStore({ reducer: { language, reservation, api: () => api }, middleware: get => get({ serializableCheck: false }) });
  useBusyQuery.mockReturnValue({ currentData: { now: '2035-01-01 12:30', earliest: '2035-01-01 13:30', busy: [] } });
  useRequestAppointmentMutation.mockReturnValue([jest.fn(), { reset: jest.fn() }]);
  render(<Provider store={store}><LanguageProvider><HashRouter>
    <SwitchLanguage /><Reservation />
  </HashRouter></LanguageProvider></Provider>);
  expect(screen.queryByLabelText(/Mo,.*13:15 Uhr/)).toBeNull();
  fireEvent.click(screen.getByLabelText(/Mo,.*13:30 Uhr/));
  fireEvent.click(screen.getByText('Termin buchen'));
  fireEvent.change(screen.getByLabelText('Vorname'), { target: { value: 'Anna' } });
  fireEvent.click(screen.getByText('Polski'));
  expect(screen.getByLabelText('Imię')).toHaveValue('Anna');
  expect(screen.getByRole('button', { pressed: true, name: /sty.*13:30/ })).toBeInTheDocument();
  expect(screen.getByText('Sprawdź termin →')).toBeInTheDocument();
  localStorage.removeItem('mn_language');
  jest.restoreAllMocks();
});

test('Belegte Zeiten auslassen und erst nach Prüfung die Anfrage schicken', async () => {
  jest.spyOn(window, 'scrollTo').mockImplementation(() => {});
  const api = { activeService: 2, activeMoment: moment('2035-01-01') };
  const store = configureStore({ reducer: { reservation, api: () => api }, middleware: get => get({ serializableCheck: false }) });
  const request = jest.fn().mockResolvedValue({ data: 'Created' });
  useBusyQuery.mockReturnValue({ currentData: { now: '2034-12-31 12:00', busy: [
    { day: '2035-01-01', time: '12:30', finish: '13:30' },
  ] } });
  useRequestAppointmentMutation.mockReturnValue([request, { reset: jest.fn() }]);
  render(<Provider store={store}><HashRouter><Reservation /></HashRouter></Provider>);
  const termsLink = screen.getByRole('link', { name: 'AGB lesen' });
  expect(termsLink.getAttribute('href')).toBe('#/agb');
  expect(termsLink.target).toBe('_blank');
  expect(screen.queryByLabelText(/Mo,.*12:00 Uhr/)).toBeNull();
  fireEvent.click(screen.getByLabelText(/Mo,.*13:30 Uhr/));
  fireEvent.click(screen.getByText('Termin buchen'));
  expect(screen.getByRole('link', { name: /Geschäftsbedingungen/ }).href).toBe(termsLink.href);
  for (const [field, value] of [['Vorname','Test'],['Nachname','Person'],['E-Mail','test@example.org']]) {
    fireEvent.change(screen.getByLabelText(field), { target: { value } });
  }
  const privacy = screen.getByRole('checkbox', { name: /Datenschutzerklärung/ });
  expect(screen.getByRole('link', { name: 'Datenschutzerklärung' })).toHaveAttribute('href', '#/datenschutz');
  const terms = screen.getByRole('checkbox', { name: /AGB/ });
  expect(privacy.checked).toBe(false);
  expect(terms.checked).toBe(false);
  fireEvent.click(privacy);
  fireEvent.click(screen.getByText(/Termin prüfen/));
  expect(screen.queryByText('Anfrage absenden')).toBeNull();
  fireEvent.click(terms);
  fireEvent.click(screen.getByText(/Termin prüfen/));
  fireEvent.click(privacy);
  expect(screen.queryByText('Anfrage absenden')).toBeNull();
  fireEvent.click(privacy);
  fireEvent.click(screen.getByText(/Termin prüfen/));
  expect(request).not.toHaveBeenCalled();
  fireEvent.click(screen.getByText('Anfrage absenden'));
  await screen.findByRole('button', { name: 'Termin buchen', expanded: false });
  expect(request).toHaveBeenCalledWith({
    privacyRead: true, termsAccepted: true,
    day: '2035-01-01', time: '13:30', service: 2, name: 'Test Person', email: 'test@example.org',
  });
  jest.restoreAllMocks();
});
