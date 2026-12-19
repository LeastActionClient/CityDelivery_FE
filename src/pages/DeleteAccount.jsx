import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Loader2, Mail, Send, ShieldCheck } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import SEO, { breadcrumbSchema, businessSchema, webPageSchema, websiteSchema } from '../components/SEO.jsx';
import Field from '../components/form/Field.jsx';
import { ApiError, submitContactMessage } from '../services/api.js';
import { SITE } from '../utils/config.js';

const INITIAL = { name: '', email: '', mobile: '', riderId: '', reason: '', website: '' };

export default function DeleteAccount() {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState('');
  const [formError, setFormError] = useState('');
  const set = (key) => (event) => {
    setForm((current) => ({ ...current, [key]: event.target.value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const submit = async (event) => {
    event.preventDefault();
    if (sending) return;
    const nextErrors = {};
    if (form.name.trim().length < 2) nextErrors.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) nextErrors.email = 'Please enter a valid email address.';
    if (!form.mobile.trim() && !form.riderId.trim()) nextErrors.account = 'Enter your registered mobile number or Rider ID.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setSending(true);
    setFormError('');
    const message = [
      'Account deletion request',
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Mobile: ${form.mobile.trim() || 'Not provided'}`,
      `Rider ID: ${form.riderId.trim() || 'Not provided'}`,
      `Reason: ${form.reason.trim() || 'Not provided'}`,
      'Please verify this request and delete or anonymise the associated account data, subject to legally required retention.',
    ].join('\n');
    try {
      const response = await submitContactMessage({
        name: form.name.trim(),
        email: form.email.trim(),
        subject: 'Account deletion request',
        message,
        website: form.website,
      });
      setDone(response.message || 'Your deletion request has been received.');
      setForm(INITIAL);
    } catch (error) {
      setFormError(error instanceof ApiError ? error.message : 'Could not send your request. Please try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <SEO
        title="Delete Account | City Delivery Services"
        description="Request deletion of your City Delivery Services rider account and associated personal data."
        path="/delete-account"
        noindex
        structuredData={[businessSchema(), websiteSchema(), webPageSchema({ path: '/delete-account', name: 'Delete Account', description: 'Request deletion of your City Delivery Services account.', breadcrumb: true }), breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Delete Account', path: '/delete-account' }], '/delete-account')]}
      />
      <PageHero eyebrow="Account controls" title="Delete your account" description="Submit a request to delete your City Delivery Services rider account and associated personal information." />
      <main className="bg-brand-light px-4 pb-24 sm:px-8">
        <div className="container-x grid gap-8 lg:grid-cols-12">
          <section className="lg:col-span-7">
            <div className="rounded-4xl bg-white p-6 shadow-soft ring-1 ring-black/5 sm:p-9">
              {done ? (
                <div className="py-10 text-center">
                  <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-brand-green text-white"><CheckCircle2 size={42} /></span>
                  <h2 className="mt-6 text-3xl font-extrabold text-brand-dark">Request received</h2>
                  <p className="mx-auto mt-3 max-w-md leading-relaxed text-brand-muted">{done} Our team may contact you to verify ownership before completing deletion.</p>
                </div>
              ) : (
                <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
                  <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true"><label htmlFor="website">Leave empty</label><input id="website" value={form.website} onChange={set('website')} tabIndex={-1} autoComplete="off" /></div>
                  <Field id="name" label="Your name" required error={errors.name}><input id="name" value={form.name} onChange={set('name')} className="field" autoComplete="name" maxLength={80} /></Field>
                  <Field id="email" label="Email address" required error={errors.email}><input id="email" type="email" value={form.email} onChange={set('email')} className="field" autoComplete="email" maxLength={120} /></Field>
                  <Field id="mobile" label="Registered mobile number" optional error={errors.account}><input id="mobile" value={form.mobile} onChange={set('mobile')} className="field" autoComplete="tel" maxLength={20} /></Field>
                  <Field id="riderId" label="Rider ID" optional error={errors.account}><input id="riderId" value={form.riderId} onChange={set('riderId')} className="field" maxLength={40} /></Field>
                  <div className="sm:col-span-2"><Field id="reason" label="Reason for deletion" optional><textarea id="reason" value={form.reason} onChange={set('reason')} className="field" rows={4} maxLength={1000} placeholder="Optional" /></Field></div>
                  {errors.account && <p role="alert" className="rounded-2xl bg-red-50 p-3 text-sm font-semibold text-red-700 sm:col-span-2">{errors.account}</p>}
                  {formError && <p role="alert" className="flex items-start gap-2 rounded-2xl bg-red-50 p-4 font-semibold text-red-700 sm:col-span-2"><AlertTriangle size={18} className="mt-0.5 shrink-0" />{formError}</p>}
                  <div className="sm:col-span-2"><button type="submit" disabled={sending} className="btn btn-lg w-full sm:w-auto">{sending ? <><Loader2 size={20} className="animate-spin" /> Sending…</> : <>Submit deletion request <Send size={18} /></>}</button></div>
                </form>
              )}
            </div>
          </section>
          <aside className="space-y-5 lg:col-span-5">
            <div className="rounded-4xl bg-brand-dark p-7 text-white shadow-lift">
              <ShieldCheck size={26} className="text-brand-yellow" />
              <h2 className="mt-4 text-2xl font-extrabold">What happens next?</h2>
              <ol className="mt-4 space-y-3 text-sm leading-relaxed text-white/75"><li>1. We verify the request using your account details.</li><li>2. We deactivate access and delete or anonymise eligible personal data.</li><li>3. We retain only information required for legal, security or accounting purposes.</li></ol>
            </div>
            <div className="rounded-3xl bg-white p-6 text-sm leading-relaxed text-brand-muted shadow-soft ring-1 ring-black/5">
              <p className="flex items-center gap-2 font-extrabold text-brand-dark"><Mail size={17} className="text-brand-green" /> Need help?</p>
              <p className="mt-2">If the form does not work, email <a className="font-bold text-brand-green underline" href={`mailto:${SITE.email}`}>{SITE.email}</a> with the subject “Account deletion request”.</p>
              <p className="mt-4">Deleting your account is different from signing out. It may remove access to rider services and cannot always be undone.</p>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}
