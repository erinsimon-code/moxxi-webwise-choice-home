'use client';

import { useState } from 'react';
import { inputStyle, labelStyle } from '@/lib/theme';

// Front-end only: nothing is sent or stored anywhere. No phone field and no SMS checkbox.
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.currentTarget.reset();
    setSent(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="contact-name" className="block mb-1.5" style={labelStyle}>Name</label>
        <input id="contact-name" name="name" type="text" required autoComplete="name" style={inputStyle} />
      </div>
      <div>
        <label htmlFor="contact-email" className="block mb-1.5" style={labelStyle}>Email</label>
        <input id="contact-email" name="email" type="email" required autoComplete="email" style={inputStyle} />
      </div>
      <div>
        <label htmlFor="contact-message" className="block mb-1.5" style={labelStyle}>Message</label>
        <textarea id="contact-message" name="message" required rows={5} style={inputStyle} />
      </div>
      <button type="submit" className="btn-primary w-full py-4 rounded-full text-base">Send message</button>
      {sent && (
        <p role="status" className="px-4 py-3 rounded-xl text-sm" style={{ background: 'var(--wh-paper)', border: '1px solid var(--wh-border)', borderLeft: '4px solid var(--wh-amber)', color: 'var(--wh-ink)' }}>
          Thanks, we received your message.
        </p>
      )}
    </form>
  );
}
