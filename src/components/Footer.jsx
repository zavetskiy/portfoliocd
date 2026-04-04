import { useState, useEffect } from 'react';
import { CONTACT_EMAIL } from '../constants';
import { useApp } from '../context/AppContext.jsx';
import { t } from '../i18n/translations.js';

export default function Footer() {
  const [year, setYear] = useState(new Date().getFullYear());
  const { lang } = useApp();

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer id="contact" className="footer">
      <div className="container footer-inner">
        <h3 className="footer-title">{t(lang, 'footer.title')}</h3>
        <p className="footer-desc">{t(lang, 'footer.desc')}</p>
        <a
          href={`mailto:${CONTACT_EMAIL}?subject=Portfolio Contact`}
          className="btn btn-primary footer-mail-link"
        >
          {t(lang, 'contact.email')}
        </a>
        <p className="footer-copy">
          © <span>{year}</span> {t(lang, 'footer.copyright')}
        </p>
      </div>
    </footer>
  );
}
