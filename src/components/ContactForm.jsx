import { useState } from 'react';
import { ArrowRight, CircleCheck, LoaderCircle } from 'lucide-react';
import { contact, contactSection } from '../content/site.js';

const initial = { name: '', phone: '', email: '', projectType: '', location: '', message: '', botcheck: false };

function validate(v) {
  const errors = {};
  if (!v.name.trim()) errors.name = 'Please enter your name.';
  if (!/^[+\d][\d\s()-]{6,}$/.test(v.phone.trim())) errors.phone = 'Please enter a valid phone number.';
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) errors.email = 'Please check the email address.';
  if (!v.message.trim()) errors.message = 'Please tell us a little about your project.';
  return errors;
}

function buildMailto(v) {
  const body = [
    `Name: ${v.name}`,
    `Phone: ${v.phone}`,
    v.email && `Email: ${v.email}`,
    v.projectType && `Project type: ${v.projectType}`,
    v.location && `Site location: ${v.location}`,
    '',
    v.message,
  ]
    .filter((l) => l !== false && l !== undefined && l !== '')
    .join('\n');
  const subject = `Project enquiry${v.projectType ? ` · ${v.projectType}` : ''} · ${v.name}`;
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function ContactForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const accessKey = contact.web3formsAccessKey;

  const update = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  async function onSubmit(e) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      e.currentTarget.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }

    // No form service configured yet: hand the enquiry to the visitor's email app.
    if (!accessKey) {
      window.location.href = buildMailto(values);
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New enquiry: ${values.projectType || 'Project'} – ${values.location || values.name}`,
          from_name: 'BQu Builders – Website Enquiry',
          name: values.name,
          phone: values.phone,
          email: values.email || undefined,
          project_type: values.projectType || 'Not specified',
          site_location: values.location || 'Not specified',
          message: values.message,
          botcheck: values.botcheck,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) throw new Error(data.message || 'Request failed');
      setStatus('success');
      setValues(initial);
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="form-success" role="status">
        <CircleCheck size={40} strokeWidth={1.4} aria-hidden="true" />
        <h3>Thank you. Your enquiry has been sent.</h3>
        <p>Our team will contact you shortly to discuss your project and arrange a site visit.</p>
        <button type="button" className="btn btn--ghost" onClick={() => setStatus('idle')}>
          Send another enquiry
        </button>
      </div>
    );
  }

  const field = (name, label, props = {}, required = false) => (
    <div className={`field ${props.wide ? 'field--wide' : ''}`}>
      <label htmlFor={`f-${name}`}>
        {label}
        {required ? <span aria-hidden="true"> *</span> : <span className="field__optional"> (optional)</span>}
      </label>
      {props.as === 'textarea' ? (
        <textarea
          id={`f-${name}`}
          name={name}
          rows={5}
          value={values[name]}
          onChange={update(name)}
          aria-invalid={errors[name] ? 'true' : undefined}
          aria-describedby={errors[name] ? `e-${name}` : undefined}
          required={required}
          placeholder={props.placeholder}
        />
      ) : props.as === 'select' ? (
        <select id={`f-${name}`} name={name} value={values[name]} onChange={update(name)}>
          <option value="">Select a project type</option>
          {contactSection.projectTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      ) : (
        <input
          id={`f-${name}`}
          name={name}
          type={props.type || 'text'}
          autoComplete={props.autoComplete}
          inputMode={props.inputMode}
          value={values[name]}
          onChange={update(name)}
          aria-invalid={errors[name] ? 'true' : undefined}
          aria-describedby={errors[name] ? `e-${name}` : undefined}
          required={required}
          placeholder={props.placeholder}
        />
      )}
      {errors[name] && (
        <p id={`e-${name}`} className="field__error">
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="form__grid">
        {field('name', 'Your name', { autoComplete: 'name' }, true)}
        {field('phone', 'Phone / WhatsApp', { type: 'tel', autoComplete: 'tel', inputMode: 'tel', placeholder: '+91' }, true)}
        {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
        {field('projectType', 'Project type', { as: 'select' })}
        {field('location', 'Site location', { wide: true, placeholder: 'e.g. Kozhikode, Vadakara, Kuttiady…' })}
        {field('message', 'About your project', { as: 'textarea', wide: true, placeholder: 'Plot size, number of floors, budget, timeline…' }, true)}
      </div>

      {/* Honeypot for spam bots */}
      <input type="checkbox" name="botcheck" className="sr-only" tabIndex={-1} autoComplete="off" checked={values.botcheck} onChange={update('botcheck')} aria-hidden="true" />

      {status === 'error' && (
        <p className="form__alert" role="alert">
          Sorry, the message could not be sent. Please call us or email{' '}
          <a href={`mailto:${contact.email}`}>{contact.email}</a>.
        </p>
      )}

      <div className="form__foot">
        <button type="submit" className="btn btn--accent" disabled={status === 'sending'}>
          {status === 'sending' ? (
            <>
              <LoaderCircle size={18} className="spin" aria-hidden="true" /> Sending…
            </>
          ) : (
            <>
              Send enquiry <ArrowRight size={18} aria-hidden="true" />
            </>
          )}
        </button>
        <p className="form__note">
          {accessKey
            ? 'We usually respond within one working day.'
            : 'Submitting opens your email app with the enquiry ready to send.'}
        </p>
      </div>
    </form>
  );
}
