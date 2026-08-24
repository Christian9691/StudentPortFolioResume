import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section className="page page--contact">
      <p className="eyebrow"></p>
      <h1 className="display">Contact</h1>
      <p className="lede">
        Reach me directly, or send a note below -- it's stored in this
        component's state, not submitted anywhere.
      </p>

      <div className="contact-grid">
        <ul className="contact-list">
          <li>
            <span className="contact-list__label">Email</span>
            <a href="mailto:fabrigacj15@gmail.com">fabrigacj@gmail.com</a>
          </li>
          <li>
            <span className="contact-list__label">GitHub</span>
            <a href="https://github.com/Christian9691" target="_blank" rel="noopener noreferrer">
            github.com/Christian9691
            </a>
          </li>
          <li>
            <span className="contact-list__label">LinkedIn</span>
            <a href="https://linkedin.com/in/your-username" target="_blank" rel="noopener noreferrer">
              linkedin.com/in/your-username
            </a>
          </li>
        </ul>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input type="text" name="name" value={form.name} onChange={handleChange} required />
          </label>
          <label>
            Email
            <input type="email" name="email" value={form.email} onChange={handleChange} required />
          </label>
          <label>
            Message
            <textarea name="message" rows={5} value={form.message} onChange={handleChange} required />
          </label>
          <button type="submit" className="btn btn--primary">
            Send message
          </button>
          {sent && (
            <p className="contact-form__status" role="status">
              Thanks, {form.name || 'friend'} -- this is a demo form, so nothing was actually sent.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}