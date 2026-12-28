// mailto link with a subject and body, encoded so line breaks and symbols survive
export function buildMailto(to, { subject, body }) {
  const params = new URLSearchParams({ subject, body }).toString().replace(/\+/g, '%20');
  return `mailto:${to}?${params}`;
}

// the email a visitor sends from the contact form
export function enquiryEmail({ name, email, message }) {
  return {
    subject: `Portfolio enquiry from ${name}`,
    body: `${message}\n\n${name}\n${email}`,
  };
}
