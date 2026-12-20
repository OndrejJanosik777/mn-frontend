import { createContext, useContext, useEffect } from 'react';
import { createSlice } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import english from './languages/en.json';
import polish from './languages/pl.json';

export const languages = { de: 'Deutsch', en: 'English', pl: 'Polski' };
const dictionaries = { de: {}, en: english, pl: polish };
const known = code => Object.hasOwn(languages, code);
const language = createSlice({
  name: 'language',
  initialState: () => {
    try {
      const saved = localStorage.getItem('mn_language');
      if (known(saved)) return saved;
    } catch { /* Storage may be disabled. */ }
    return 'de';
  },
  reducers: {
    selectLanguage: (state, { payload }) => known(payload) ? payload : state,
  },
});

export default language.reducer;
const Language = createContext({ code: 'de', t: text => text });
export const useLanguage = () => useContext(Language);

export function LanguageProvider({ children }) {
  const code = useSelector(state => state.language);
  const dispatch = useDispatch();
  const select = value => {
    dispatch(language.actions.selectLanguage(value));
    try { localStorage.setItem('mn_language', value); } catch { /* Keep it for this visit. */ }
  };
  useEffect(() => {
    document.documentElement.lang = code === 'de' ? 'de-CH' : code;
  }, [code]);
  const t = text => dictionaries[code][text] ?? text;
  return <Language.Provider value={{ code, select, t }}>{children}</Language.Provider>;
}
