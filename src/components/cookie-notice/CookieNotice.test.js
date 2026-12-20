import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import cookieNotice from '../../app/features/cookieNoticeSlice';
import CookieNotice from './CookieNotice';

function visit() {
  const store = configureStore({ reducer: { cookieNotice } });
  return render(<Provider store={store}><CookieNotice /></Provider>);
}

afterEach(() => {
  document.cookie = 'mn_cookie_notice=; Path=/; Max-Age=0';
});

test('shows the notice until accepted and remembers acceptance across visits', () => {
  const first = visit();
  expect(document.cookie).not.toContain('mn_cookie_notice=');
  fireEvent.click(screen.getByRole('button', { name: 'Einverstanden' }));
  expect(screen.queryByText('Einverstanden')).toBeNull();
  expect(document.cookie).toContain('mn_cookie_notice=accepted');
  first.unmount();
  visit();
  expect(screen.queryByText('Einverstanden')).toBeNull();
});
