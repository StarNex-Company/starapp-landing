import PrivacyRequest from '../components/PrivacyRequest';
import type { Metadata } from 'next';
import { sitePath } from '../../lib/site-paths';

export const metadata: Metadata = { title: 'Privacy notice — StarApp', description: 'How the StarApp early-access page handles your signup information.', alternates: {canonical:'/privacy'} };
export default function PrivacyPage() {
 return <div className="legal-page"><a className="skip-link" href="#main">Skip to content</a><header className="legal-header container"><a href={sitePath('/')} className="brand"><img src={sitePath('/assets/brand-mark-blue.svg')} width="35" height="35" alt="" /><span>StarApp<span className="brand-dot">.</span></span></a><a href={sitePath('/')}>Back to StarApp ↗</a></header><main id="main" className="legal-content"><div className="eyebrow">STARAPP EARLY ACCESS</div><h1>A little clarity<br />about your privacy.</h1>
  <p>This notice covers the StarApp prelaunch website and its early-access list. It does not describe the StarApp app or an app account, which have their own privacy policy. Last updated 17 December 2026.</p>
  <h2>Who we are</h2>
  <p>This website and its list are run by StarNex Company, which is building StarApp, in Nigeria. For anything about your information, email <a href="mailto:support@starnex.company">support@starnex.company</a>.</p>
  <h2>Who can join</h2>
  <p>The early-access list is for people aged 18 or over. Please do not join if you are under 18. If we learn that someone under 18 has joined, we remove their details.</p>
  <h2>What the signup saves</h2>
  <p>When you join, the website sends your name, email address, whether you are interested as a creator or a brand/scout, your chosen talent category, and your consent to the StarApp team’s Google Form. Google Forms records each response and its time. The talent category is optional; an unselected category is sent as “Other”.</p>
  <h2>Why we collect it</h2>
  <p>We use these details, with your consent, to organise the early-access community and to email you about StarApp’s launch and the beta you asked about. Signing up does not create an app account, start a paid subscription, enter a competition, or guarantee an invitation. We do not sell your details or use them for advertising.</p>
  <h2>Where your information is held</h2>
  <p>The website is hosted on GitHub Pages. When you submit the form, your answers go to the StarApp team’s Google Form; you stay on the StarApp website. Google may hold them outside Nigeria. Any signups collected by an earlier version of this page are held in a database on Cloudflare. We never publish the list.</p>
  <h2>How long we keep it</h2>
  <p>We keep your details until StarApp has launched and early access has ended, and no later than 31 December 2027, unless you ask us to remove them sooner. Then we delete them.</p>
  <h2>Website preferences and abuse prevention</h2>
  <p>The site sets no cookies and uses no analytics or advertising tools. If you pause the animations, that choice is saved in your browser so the site remembers it. The form has a hidden field that filters out automated submissions. GitHub, Google and Cloudflare may process technical information, including IP addresses, to run and secure their services.</p>
  <h2>Your rights</h2>
  <p>You can ask us for a copy of the details we hold about you, ask us to correct them, or ask us to remove them. You can withdraw your consent at any time, and we will stop emailing you. Joining is optional, and leaving costs nothing.</p>
  <p>If you are not happy with how we handle your information, you can complain to the Nigeria Data Protection Commission.</p>
  <PrivacyRequest />
  <h2>About the images</h2>
  <p>The StarApp campaign images show a product vision. Profiles, follower counts, prizes and screens shown in them are illustrations, not real members, current results or promised outcomes.</p>
  <p><a href={sitePath('/#waitlist')}>Back to the early-access list →</a></p>
 </main></div>;
}
