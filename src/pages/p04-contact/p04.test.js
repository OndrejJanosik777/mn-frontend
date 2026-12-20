import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import contact from '../../app/features/contactSlice';
import Contact from './p04';

test('Kontaktformular verlangt Name, gültige Adresse und Nachricht', () => {
  jest.spyOn(window, 'scrollTo').mockImplementation(() => {});
  render(<Provider store={configureStore({ reducer: { contact } })}><Contact /></Provider>);
  const form = screen.getByRole('button', { name: 'Senden' }).form;
  expect(form.checkValidity()).toBe(false);
  const fill = (label, value) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
  fill('Ihr Name', 'Anna Beispiel');
  fill('Ihre E-Mail-Adresse', 'anna@example.org');
  fill('Ihre Nachricht', '   ');
  expect(form.checkValidity()).toBe(false);
  fill('Ihre Nachricht', 'Wann ist die Praxis geöffnet?');
  expect(form.checkValidity()).toBe(true);
  fill('Ihre E-Mail-Adresse', 'anna');
  expect(form.checkValidity()).toBe(false);
  jest.restoreAllMocks();
});

test('Nachricht bleibt bei Fehler erhalten und wird nach Annahme geleert', async () => {
  jest.spyOn(window, 'scrollTo').mockImplementation(() => {});
  const previous = global.fetch;
  global.fetch = jest.fn().mockResolvedValueOnce({ status: 503 }).mockResolvedValueOnce({ status: 204 });
  try {
    render(<Provider store={configureStore({ reducer: { contact } })}><Contact /></Provider>);
    const button = screen.getByRole('button', { name: 'Senden' });
    const name = screen.getByLabelText('Ihr Name');
    const email = screen.getByLabelText('Ihre E-Mail-Adresse');
    const message = screen.getByLabelText('Ihre Nachricht');
    fireEvent.change(name, { target: { value: 'Anna Beispiel' } });
    fireEvent.change(email, { target: { value: 'anna@example.org' } });
    fireEvent.change(message, { target: { value: 'Hallo!' } });
    fireEvent.click(button);
    expect(button.disabled).toBe(true);
    fireEvent.click(button);
    expect(global.fetch).toHaveBeenCalledTimes(1);
    const [url, request] = global.fetch.mock.calls[0];
    expect(url).toBe('/api/contact');
    expect(request.method).toBe('POST');
    expect(JSON.parse(request.body)).toEqual({
      name: 'Anna Beispiel', email: 'anna@example.org', message: 'Hallo!',
    });
    await screen.findByText(/noch nicht eingerichtet/);
    expect(name.value).toBe('Anna Beispiel');
    expect(email.value).toBe('anna@example.org');
    expect(message.value).toBe('Hallo!');
    fireEvent.click(button);
    await screen.findByText(/angenommen/);
    expect(name.value).toBe('');
    expect(email.value).toBe('');
    expect(message.value).toBe('');
  } finally {
    global.fetch = previous;
    jest.restoreAllMocks();
  }
});
