import { useState } from 'react';
import Icon from '../components/Icon';
import SectionHeading from '../components/SectionHeading';
import { profile } from '../data/portfolio';

export default function Contact() {
  const [status, setStatus] = useState(false);
  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `Portfolio enquiry from ${data.get('name')}`;
    const body = `Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus(true);
  }
  return <section id="contact" className="section contact-section"><div className="container contact-layout">
    <div>
      <SectionHeading eyebrow="Get in touch" title="Contact me" description="Have a project or opportunity in mind? Send me a message."/>
      <a className="contact-email" href={`mailto:${profile.email}`}><Icon name="mail"/> {profile.email}</a>
      <p className="inline-location"><Icon name="pin" size={18}/> {profile.location}</p>
    </div>
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row"><label>Your name<input name="name" placeholder="Your name" required maxLength={100}/></label>
      <label>Email address<input name="email" type="email" placeholder="you@example.com" required maxLength={254}/></label></div>
      <label>Message<textarea name="message" placeholder="Tell me about your enquiry" required rows="5" maxLength={3000}/></label>
      <button className="button" type="submit"><Icon name="mail" size={18}/> Send email</button>
      {status && <p className="form-status" role="status">Your email draft is ready in your mail app. Please send it from there.</p>}
    </form>
  </div></section>;
}
