import { Mail } from 'lucide-react';

const REMOVAL_ADDRESS = 'support@starnex.company';
const REMOVAL_SUBJECT = 'Remove me from the StarApp waitlist';

// The earlier removal form posted to a service that refused public visitors, so no request could
// be sent (privacy audit, 17 December 2026). An email always reaches the team.
export default function PrivacyRequest() {
  const mailto = `mailto:${REMOVAL_ADDRESS}?subject=${encodeURIComponent(REMOVAL_SUBJECT)}`;
  return (
    <section id="privacy-request" className="privacy-request" aria-labelledby="privacy-request-title" style={{ padding: 24, border: '1px solid #8792a8', borderRadius: 8, marginBlock: 24 }}>
      <h3 id="privacy-request-title">Remove yourself from the waitlist</h3>
      <p>Email <a href={mailto}>{REMOVAL_ADDRESS}</a> from the address you signed up with, with the subject “{REMOVAL_SUBJECT}”. We remove your details from the list within 7 days and reply to confirm.</p>
      <p>You can also use that address to ask what we hold about you, or to correct it.</p>
      <a className="button button-blue form-submit" href={mailto}><Mail size={18} aria-hidden="true" /> Email the StarApp team</a>
    </section>
  );
}
