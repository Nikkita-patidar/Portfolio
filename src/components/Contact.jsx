import { useState } from 'react';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import Icon from './Icon';
import { contactConfig, personal, socials } from '../data/portfolioData';
import { validateContact } from '../utils/validateContact';

const EMPTY = { name: '', email: '', subject: '', message: '' };

/** "https://www.linkedin.com/in/name/" → "linkedin.com/in/name" (shorter to display) */
const displayUrl = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

/**
 * Contact form with client-side validation.
 *
 * Sending works in two modes (configured in portfolioData.js → contactConfig):
 *  1. formEndpoint set  → POSTs JSON to that URL (e.g. Formspree or your own
 *                         Spring Boot endpoint) and shows a success message.
 *  2. formEndpoint ""   → opens the visitor's email app with the message
 *                         pre-filled (mailto). Works with zero setup.
 */
export default function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    setValues(next);
    // Re-validate live once the user has interacted with a field.
    if (touched[name]) setErrors(validateContact(next));
  };

  const handleBlur = (e) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }));
    setErrors(validateContact(values));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    setTouched({ name: true, email: true, subject: true, message: true });

    if (Object.keys(found).length > 0) {
      // Move keyboard focus to the first invalid field (accessibility).
      const first = Object.keys(found)[0];
      document.getElementById(`contact-${first}`)?.focus();
      setStatus({ type: 'error', message: 'Please fix the highlighted fields.' });
      return;
    }

    if (!contactConfig.formEndpoint) {
      const body = `Hi ${personal.name},\n\n${values.message}\n\n— ${values.name} (${values.email})`;
      window.location.href = `mailto:${socials.email}?subject=${encodeURIComponent(
        values.subject
      )}&body=${encodeURIComponent(body)}`;
      setStatus({ type: 'success', message: 'Your email app should open with the message ready to send.' });
      return;
    }

    try {
      setStatus({ type: 'sending', message: 'Sending…' });
      const res = await fetch(contactConfig.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
      setValues(EMPTY);
      setTouched({});
      setErrors({});
      setStatus({ type: 'success', message: 'Thank you! Your message has been sent.' });
    } catch {
      setStatus({
        type: 'error',
        message: `Sorry, the message could not be sent. Please email me directly at ${socials.email}.`,
      });
    }
  };

  const fieldProps = (name) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    onChange: handleChange,
    onBlur: handleBlur,
    'aria-invalid': touched[name] && errors[name] ? 'true' : 'false',
    'aria-describedby': errors[name] && touched[name] ? `contact-${name}-error` : undefined,
    className: `input ${touched[name] && errors[name] ? 'input--error' : ''}`,
  });

  const errorText = (name) =>
    touched[name] && errors[name] ? (
      <p id={`contact-${name}-error`} className="field__error">
        <Icon name="alert" size={14} /> {errors[name]}
      </p>
    ) : null;

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeader
          id="contact-title"
          eyebrow="Contact Me"
          title="Let's Work Together"
          subtitle="Have an opportunity, a project idea or just want to say hi? My inbox is open."
        />

        <div className="contact__grid">
          <Reveal className="contact__info">
            <div className="card glass contact-card">
              <span className="icon-badge"><Icon name="mail" size={20} /></span>
              <div>
                <h3 className="card__title">Email</h3>
                <a href={`mailto:${socials.email}`} className="text-link">{socials.email}</a>
              </div>
            </div>
            <div className="card glass contact-card">
              <span className="icon-badge"><Icon name="linkedin" size={20} /></span>
              <div>
                <h3 className="card__title">LinkedIn</h3>
                <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-link">
                  {displayUrl(socials.linkedin)}
                </a>
              </div>
            </div>
            <div className="card glass contact-card">
              <span className="icon-badge"><Icon name="github" size={20} /></span>
              <div>
                <h3 className="card__title">GitHub</h3>
                <a href={socials.github} target="_blank" rel="noopener noreferrer" className="text-link">
                  {displayUrl(socials.github)}
                </a>
              </div>
            </div>
            <div className="card glass contact-card">
              <span className="icon-badge"><Icon name="mapPin" size={20} /></span>
              <div>
                <h3 className="card__title">Location</h3>
                <p className="muted">{personal.location}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form className="card glass contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="field">
                  <label htmlFor="contact-name">Name</label>
                  <input type="text" autoComplete="name" placeholder="Your name" {...fieldProps('name')} />
                  {errorText('name')}
                </div>
                <div className="field">
                  <label htmlFor="contact-email">Email</label>
                  <input type="email" autoComplete="email" placeholder="you@example.com" {...fieldProps('email')} />
                  {errorText('email')}
                </div>
              </div>
              <div className="field">
                <label htmlFor="contact-subject">Subject</label>
                <input type="text" placeholder="What is this about?" {...fieldProps('subject')} />
                {errorText('subject')}
              </div>
              <div className="field">
                <label htmlFor="contact-message">Message</label>
                <textarea rows="6" placeholder="Write your message…" {...fieldProps('message')} />
                {errorText('message')}
              </div>

              <button type="submit" className="btn btn--primary btn--block" disabled={status.type === 'sending'}>
                <Icon name="send" size={18} /> {status.type === 'sending' ? 'Sending…' : 'Send Message'}
              </button>

              <p
                className={`form-status form-status--${status.type}`}
                role={status.type === 'error' ? 'alert' : 'status'}
                aria-live="polite"
              >
                {status.message}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
