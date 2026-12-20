import { createSlice } from '@reduxjs/toolkit';

const cookie = 'mn_cookie_notice=accepted';

const notice = createSlice({
  name: 'cookieNotice',
  initialState: () => {
    try {
      return !document.cookie.split(/;\s*/).includes(cookie);
    } catch {
      return true;
    }
  },
  reducers: { dismiss: () => false },
});

export const acceptCookies = () => dispatch => {
  try {
    const secure = window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = cookie + '; Path=/; Max-Age=15552000; SameSite=Lax' + secure;
  } catch {
    // The notice can still be dismissed if browser storage is disabled.
  }
  dispatch(notice.actions.dismiss());
};

export default notice.reducer;
