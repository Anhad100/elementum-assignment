import { useState } from 'react';
import './Footer.css';

const columns = [
  {
    title: 'Company',
    links: ['Home', 'Studio', 'Service', 'Blog'],
  },
  {
    title: 'Terms & Policies',
    links: ['Privacy Policy', 'Terms & Conditions', 'Explore', 'Accessibility'],
  },
  {
    title: 'Follow Us',
    links: ['Instagram', 'LinkedIn', 'Youtube', 'Twitter'],
  },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail('');
    setTimeout(() => setSubmitted(false), 3000);
  }

  return (
    <footer className="site-footer" id="contact">
      <span className="site-footer__deco site-footer__deco--circle" />
      <span className="site-footer__deco site-footer__deco--purple" />

      <div className="container">
        <div className="newsletter">
          <h2 className="newsletter__heading">Subscribe to our newsletter</h2>
          <p className="newsletter__sub">
            To make your stay special and even more memorable
          </p>

          <form className="newsletter__form" onSubmit={handleSubmit}>
            <input
              type="email"
              className="newsletter__input"
              placeholder="you@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Email address"
            />
            <button type="submit" className="newsletter__button">
              {submitted ? 'Subscribed!' : 'Subscribe Now'}
            </button>
          </form>
        </div>

        <div className="site-footer__divider" />

        <div className="site-footer__columns">
          {columns.map((col) => (
            <div className="site-footer__col" key={col.title}>
              <h3 className="site-footer__col-title">{col.title}</h3>
              <ul>
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#top">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="site-footer__col">
            <h3 className="site-footer__col-title">Get in Touch</h3>
            <address className="site-footer__address">
              1498w Fluton ste, STE 2D
              <br />
              Chicago, IL 63867.
              <br />
              (123) 456789000
              <br />
              info@elementum.com
            </address>
          </div>
        </div>

        <p className="site-footer__copyright">
          ©2026 Elementum. All rights reserved
        </p>
      </div>
    </footer>
  );
}
