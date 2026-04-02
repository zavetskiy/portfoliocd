import { useState, useEffect } from 'react';
import { CONTACT_EMAIL } from '../constants';

export default function Footer() {
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer id="contact" className="footer">
      <div className="container footer-inner">
        <h3 className="footer-title">Связь со мной</h3>
        <p className="footer-desc">Напишите мне на почту — с радостью отвечу</p>
        <a
          href={`mailto:${CONTACT_EMAIL}?subject=Портфолио — обратная связь`}
          className="btn btn-primary footer-mail-link"
        >
          Написать на почту
        </a>
        <p className="footer-copy">
          © <span>{year}</span> Цой Даниил. Все права защищены.
        </p>
      </div>
    </footer>
  );
}
