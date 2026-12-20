import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import admin from '../../app/features/adminSlice';
import Admin from './p06';

jest.mock('../../app/features/appointmentApi', () => ({
  useTreatmentsQuery: () => ({ data: [[2, 'Klassische Massage', 60]] }),
  appointmentApi: { util: { invalidateTags: () => ({ type: 'appointments/invalidateTags' }) } },
}));

test('Anfrage bestätigen, Woche anzeigen und abmelden', async () => {
  const original = global.fetch;
  const row = { id: 7, version: 1, name: 'Test Person', email: 'test@example.org',
    service: 2, status: 'pending', day: '2035-01-02', time: '08:00', finish: '09:00' };
  global.fetch = jest.fn()
    .mockResolvedValueOnce({ ok: true, json: async () => [row] })
    .mockResolvedValueOnce({ ok: true })
    .mockResolvedValueOnce({ ok: true, json: async () => [{ ...row, status: 'confirmed', mail_status: 'Von Resend angenommen' }] });
  const store = configureStore({ reducer: { admin } });
  try {
    render(<Provider store={store}><Admin /></Provider>);
    document.cookie = 'csrftoken=test-token';

    fireEvent.click(await screen.findByText('Bestätigen'));
    await screen.findByText('Bestätigt');
    expect(screen.getByText('E-Mail: Von Resend angenommen')).toBeTruthy();
    expect(global.fetch.mock.calls[1][0]).toBe('/api/appointments/admin/7');
    expect(JSON.parse(global.fetch.mock.calls[1][1].body).status).toBe('confirmed');
    expect(global.fetch.mock.calls[2][0]).toContain('week=2035-01-01');
    expect(global.fetch.mock.calls[1][1].headers['X-CSRFToken']).toBe('test-token');
    global.fetch.mockResolvedValueOnce({ ok: true });
    fireEvent.click(screen.getByText('Abmelden'));
    await screen.findByText('Sie sind abgemeldet.');
    expect(global.fetch.mock.calls[3][0]).toBe('/admin/logout/');
    expect(store.getState().admin.rows).toBeNull();
  } finally { global.fetch = original; }
});
