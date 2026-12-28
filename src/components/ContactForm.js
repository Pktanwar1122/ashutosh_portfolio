'use client';

import { useState } from 'react';
import { buildMailto, enquiryEmail } from '@/lib/mailto';

const fieldClass =
  'w-full border-0 border-b border-dashed border-line bg-transparent pb-3 font-semibold outline-none transition-colors placeholder:text-mute focus:border-fg aria-[invalid=true]:border-red-600';

/**
 * name, email and message. there's no server: submitting opens the visitor's mail app
 * with the enquiry already written, addressed to ashutosh.
 */
function ContactForm({ to }) {
  const [fields, setFields] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});

  function changeHandler(event) {
    const { name, value } = event.target;
    setFields((prevFields) => ({ ...prevFields, [name]: value }));
    setErrors((prevErrors) => ({ ...prevErrors, [name]: undefined }));
  }

  function submitHandler(event) {
    event.preventDefault();
    const nextErrors = {};
    if (!fields.name.trim()) nextErrors.name = 'Please add your name.';
    if (!/^\S+@\S+\.\S+$/.test(fields.email)) nextErrors.email = 'Please add a valid email.';
    if (!fields.message.trim()) nextErrors.message = 'Please add a message.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    window.location.href = buildMailto(to, enquiryEmail(fields));
  }

  return (
    <form onSubmit={submitHandler} noValidate className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
      <Field id="name" label="Full Name" error={errors.name}>
        <input
          id="name"
          name="name"
          autoComplete="name"
          placeholder="Full Name"
          value={fields.name}
          onChange={changeHandler}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'name-error' : undefined}
          className={fieldClass}
        />
      </Field>
      <Field id="email" label="Email" error={errors.email}>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Email"
          value={fields.email}
          onChange={changeHandler}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'email-error' : undefined}
          className={fieldClass}
        />
      </Field>
      <Field id="message" label="Message" error={errors.message} wide>
        <textarea
          id="message"
          name="message"
          rows={6}
          placeholder="Message"
          value={fields.message}
          onChange={changeHandler}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className={`${fieldClass} resize-y`}
        />
      </Field>
      <div className="sm:col-span-2">
        <button
          type="submit"
          className="link-hover font-semibold underline-offset-4 hover:underline"
        >
          Submit Now
        </button>
      </div>
    </form>
  );
}

// visually hidden label (the placeholder shows it) plus an announced error line
function Field({ id, label, error, wide = false, children }) {
  return (
    <div className={wide ? 'sm:col-span-2' : ''}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-[13px] text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export default ContactForm;
