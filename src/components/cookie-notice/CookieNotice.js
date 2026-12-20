import { useLanguage } from '../../app/language';
import { useDispatch, useSelector } from 'react-redux';
import { acceptCookies } from '../../app/features/cookieNoticeSlice';
import './CookieNotice.scss';

export default function CookieNotice() {
  const { t } = useLanguage();
  const visible = useSelector(state => state.cookieNotice);
  const dispatch = useDispatch();
  if (!visible) return null;

  return (
    <aside className="cookie-notice" aria-label={t('Cookie-Hinweis')}>
      <p>
        <strong>{t('Cookies auf dieser Website')}</strong>
        {t('Wir verwenden Cookies für die sichere Anmeldung in der Praxisverwaltung. Mit «Einverstanden» speichern wir Ihre Zustimmung für 180 Tage in diesem Browser.')}
      </p>
      <button type="button" onClick={() => dispatch(acceptCookies())}>{t('Einverstanden')}</button>
    </aside>
  );
}
