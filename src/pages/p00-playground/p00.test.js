import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import counter from '../../app/features/counterSlice';
import contact from '../../app/features/contactSlice';
import Playground from './p00';

test('nur der Testbutton sendet und verhindert Doppelklicks', async () => {
  const originalFetch = global.fetch;
  global.fetch = jest.fn().mockResolvedValue({ status: 204 });
  try {
    render(<Provider store={configureStore({ reducer: { counter, contact } })}><Playground /></Provider>);
    fireEvent.click(screen.getByText('Erhöhen'));
    expect(global.fetch).not.toHaveBeenCalled();
    const button = screen.getByRole('button', { name: 'Test-E-Mail senden' });
    fireEvent.click(button);
    expect(button.disabled).toBe(true);
    fireEvent.click(button);
    await screen.findByText(/angenommen/);
    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect(global.fetch).toHaveBeenCalledWith('/api/contact', expect.objectContaining({ method: 'POST' }));
  } finally {
    global.fetch = originalFetch;
  }
});
