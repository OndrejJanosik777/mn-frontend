import { render, screen } from '@testing-library/react';
import App from './App';

test('zeigt den Link zum React-Kurs', () => {
  render(<App />);
  const linkElement = screen.getByText(/react lernen/i);
  expect(linkElement).toBeInTheDocument();
});
