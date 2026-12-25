import { useState } from 'react';
import Icon from '../components/Icon';
import SectionHeading from '../components/SectionHeading';
import { profile } from '../data/portfolio';

export default function Contact() {
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const sending = status === 'sending';

  async function handleSubmit(event) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const body = new URLSearchParams({ 'form-name': 'contact' });
    const fields = ['name', 'email', 'message'];
    fields.forEach((field) => body.set(field, String(data.get(field) ?? '').trim()));
    if (fields.some((field) => !body.get(field))) {
      setError('Please complete all fields.');
      setStatus('error');
      return;
    }
    setError('');
    setStatus('sending');
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
      if (!response.ok) throw new Error('Submission failed');
      form.reset();
      setStatus('success');
    } catch {
      setError('Your message could not be sent. Please try again.');
      setStatus('error');
    }
  }

  function handleReset() {
    setStatus('idle');
    setError('');
  }

  return <section id="contact" className="section contact-section"><div className="container contact-layout">
    <div>
      <SectionHeading eyebrow="Get in touch" title="Contact me" description="Have a project or opportunity in mind? Send me a message."/>
      <a className="contact-email" href={`mailto:${profile.email}`}><Icon name="mail"/> {profile.email}</a>
      <p className="inline-location"><Icon name="pin" size={18}/> {profile.location}</p>
    </div>
    <form className="contact-form" name="contact" method="POST" onSubmit={handleSubmit} onReset={handleReset} aria-busy={sending}>
      <fieldset className="contact-fields" disabled={sending}>
        <div className="form-row"><label>Your name<input name="name" placeholder="Your name" required maxLength={100}/></label>
        <label>Email address<input name="email" type="email" placeholder="you@example.com" required maxLength={254}/></label></div>
        <label className="message-field">Message<textarea name="message" placeholder="Tell me about your enquiry" required rows="5" maxLength={3000}/></label>
        <div className="form-actions">
          <button className="button" type="submit" disabled={sending}><Icon name="mail" size={18}/> {sending ? 'Sending…' : 'Send email'}</button>
          <button className="button button-outline" type="reset" disabled={sending}>Reset</button>
        </div>
      </fieldset>
      {status === 'success' && <p className="form-status" role="status">Your message was sent successfully.</p>}
      {status === 'error' && <p className="form-status form-error" role="alert">{error}</p>}
    </form>
  </div></section>;
}
