import { useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { Icon } from './Icons.jsx';
import { person } from '../data/portfolio.js';
import { EMAILJS_PUBLIC_KEY, EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID } from '../config/site.js';

emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });

const empty = { name: '', email: '', subject: '', message: '' };

export default function ContactForm() {
  const [form, setForm] = useState(empty);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });
  const hideTimer = useRef(null);

  useEffect(() => () => clearTimeout(hideTimer.current), []);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      setStatus({ type: 'error', text: '✕ Please fill in your name, email, and message.' });
      return;
    }

    setSending(true);
    setStatus({ type: '', text: '' });

    try {
      const result = await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        to_email: person.email,
        from_name: name,
        from_email: email,
        subject: subject || `Portfolio Contact: ${name}`,
        message,
        reply_to: email,
      });
      console.log('EmailJS success:', result);
      setStatus({ type: 'success', text: "✓ Message sent! I'll get back to you soon." });
      setForm(empty);
    } catch (err) {
      console.error('EmailJS error:', err);
      const detail = err && (err.text || err.message || JSON.stringify(err));
      setStatus({
        type: 'error',
        text: `✕ Send failed (${detail || 'unknown error'}). Email me at ${person.email}`,
      });
    } finally {
      setSending(false);
      clearTimeout(hideTimer.current);
      hideTimer.current = setTimeout(() => setStatus({ type: '', text: '' }), 9000);
    }
  }

  return (
    <form id="contact-form" noValidate onSubmit={onSubmit}>
      <div className="form-group">
        <input type="text" id="name" name="name" className="form-input" placeholder=" " required autoComplete="name" value={form.name} onChange={onChange} />
        <label htmlFor="name" className="form-label">Your Name</label>
      </div>
      <div className="form-group">
        <input type="email" id="email" name="email" className="form-input" placeholder=" " required autoComplete="email" value={form.email} onChange={onChange} />
        <label htmlFor="email" className="form-label">Email Address</label>
      </div>
      <div className="form-group">
        <input type="text" id="subject" name="subject" className="form-input" placeholder=" " value={form.subject} onChange={onChange} />
        <label htmlFor="subject" className="form-label">Subject</label>
      </div>
      <div className="form-group">
        <textarea id="message" name="message" className="form-input" rows={4} placeholder=" " required value={form.message} onChange={onChange} />
        <label htmlFor="message" className="form-label">Your Message</label>
      </div>
      <button type="submit" className="submit-btn" id="submit-btn" disabled={sending}>
        <Icon name="send" size={17} />
        <span>{sending ? 'Sending...' : 'Send Message'}</span>
      </button>
      <div className={`form-status${status.type ? ` ${status.type}` : ''}`} role="status">
        {status.text}
      </div>
    </form>
  );
}
