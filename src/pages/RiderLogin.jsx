import { useEffect, useState } from 'react';
import { Ban, Bike, Loader2, LogIn, LogOut, ShieldCheck, UserRound } from 'lucide-react';
import PageHero from '../components/PageHero.jsx';
import SEO from '../components/SEO.jsx';
import { ApiError, deactivateRiderAccount, getRiderProfile, riderLogin } from '../services/api.js';

const TOKEN_KEY = 'city-delivery-rider-token';

function readToken() {
  try { return localStorage.getItem(TOKEN_KEY) || ''; } catch { return ''; }
}

function saveToken(token) {
  try { localStorage.setItem(TOKEN_KEY, token); } catch { /* storage unavailable */ }
}

function clearToken() {
  try { localStorage.removeItem(TOKEN_KEY); } catch { /* storage unavailable */ }
}

function value(value, fallback = 'Not provided') {
  return value || fallback;
}

function RiderProfile({ profile, onLogout, onDeactivate, busy, error }) {
  return (
    <main className="bg-brand-light px-4 pb-24 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <section className="rounded-4xl bg-white p-6 shadow-soft ring-1 ring-black/5 sm:p-9">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-dark text-brand-yellow">
                <UserRound size={26} />
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-green">Rider profile</p>
                <h2 className="mt-1 text-2xl font-extrabold text-brand-dark">{value(profile.name, 'Rider')}</h2>
              </div>
            </div>
            <button type="button" onClick={onLogout} className="inline-flex items-center gap-2 rounded-full bg-brand-light px-4 py-2 text-sm font-extrabold text-brand-dark hover:bg-brand-yellow/40">
              <LogOut size={16} /> Sign out
            </button>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-brand-light/70 p-4">
              <p className="text-xs font-extrabold uppercase tracking-widest text-brand-muted">Rider ID</p>
              <p className="mt-1 font-bold text-brand-dark">{value(profile.riderId)}</p>
            </div>
            <div className="rounded-2xl bg-brand-light/70 p-4">
              <p className="text-xs font-extrabold uppercase tracking-widest text-brand-muted">Account status</p>
              <p className="mt-1 font-bold text-emerald-700">Active</p>
            </div>
            <div className="rounded-2xl bg-brand-light/70 p-4">
              <p className="text-xs font-extrabold uppercase tracking-widest text-brand-muted">Mobile</p>
              <p className="mt-1 font-bold text-brand-dark">{value(profile.mobile)}</p>
            </div>
            <div className="rounded-2xl bg-brand-light/70 p-4">
              <p className="text-xs font-extrabold uppercase tracking-widest text-brand-muted">Email</p>
              <p className="mt-1 break-all font-bold text-brand-dark">{value(profile.email)}</p>
            </div>
          </div>

          <div className="mt-8 rounded-3xl border border-red-100 bg-red-50 p-5">
            <div className="flex items-start gap-3">
              <Ban className="mt-0.5 shrink-0 text-red-700" size={20} />
              <div>
                <h3 className="font-extrabold text-red-900">Deactivate rider account</h3>
                <p className="mt-1 text-sm leading-relaxed text-red-800">This stops rider sign-in and delivery access. Contact City Delivery Services if you want to reactivate your account later.</p>
                <button
                  type="button"
                  disabled={busy}
                  onClick={onDeactivate}
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-red-700 px-4 py-2.5 text-sm font-extrabold text-white transition hover:bg-red-800 disabled:opacity-60"
                >
                  {busy ? <Loader2 size={16} className="animate-spin" /> : <Ban size={16} />}
                  {busy ? 'Deactivating…' : 'Deactivate account'}
                </button>
              </div>
            </div>
          </div>
          {error && <p role="alert" className="mt-4 rounded-2xl bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</p>}
        </section>
      </div>
    </main>
  );
}

export default function RiderLogin() {
  const [token, setToken] = useState(readToken);
  const [profile, setProfile] = useState(null);
  const [identity, setIdentity] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(Boolean(token));
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (!token) return undefined;
    let cancelled = false;
    getRiderProfile(token)
      .then((response) => { if (!cancelled) setProfile(response.data); })
      .catch(() => {
        if (cancelled) return;
        clearToken();
        setToken('');
        setError('Your rider session has expired. Please sign in again.');
      })
      .finally(() => { if (!cancelled) setBusy(false); });
    return () => { cancelled = true; };
  }, [token]);

  const signIn = async (event) => {
    event.preventDefault();
    if (busy || !identity.trim() || !password) return;
    setBusy(true);
    setError('');
    setNotice('');
    try {
      const response = await riderLogin(identity.trim(), password);
      const nextToken = response.data?.token;
      saveToken(nextToken);
      setToken(nextToken);
      setProfile(response.data?.rider || null);
      setPassword('');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Could not sign in right now. Please try again.');
      setBusy(false);
    }
  };

  const logout = () => {
    clearToken();
    setToken('');
    setProfile(null);
    setNotice('');
    setError('');
  };

  const deactivate = async () => {
    if (!window.confirm('Deactivate your rider account? You will no longer be able to sign in or access rider deliveries.')) return;
    setBusy(true);
    setError('');
    try {
      await deactivateRiderAccount(token);
      logout();
      setNotice('Your rider account has been deactivated.');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Could not deactivate your account. Please try again.');
      setBusy(false);
    }
  };

  return (
    <>
      <SEO title="Rider Login | City Delivery Services" description="Sign in to view your City Delivery Services rider profile." path="/rider/login" noindex />
      <PageHero eyebrow="Rider access" title={profile ? 'Your rider profile' : 'Rider login'} description={profile ? 'Manage your rider account and access preferences.' : 'Sign in with the Rider ID or mobile number provided by City Delivery Services.'} />

      {profile ? (
        <RiderProfile profile={profile} onLogout={logout} onDeactivate={deactivate} busy={busy} error={error} />
      ) : (
        <main className="bg-brand-light px-4 pb-24 sm:px-8">
          <div className="mx-auto max-w-md">
            <form onSubmit={signIn} className="rounded-4xl bg-white p-6 shadow-soft ring-1 ring-black/5 sm:p-9">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-dark text-brand-yellow"><Bike size={27} /></div>
              <h2 className="mt-6 text-center text-2xl font-extrabold text-brand-dark">Welcome, rider</h2>
              <p className="mt-2 text-center text-sm leading-relaxed text-brand-muted">Use your Rider ID or registered mobile number.</p>
              <label className="mt-7 block text-sm font-bold text-brand-text" htmlFor="rider-identity">Rider ID or mobile number</label>
              <input id="rider-identity" value={identity} onChange={(event) => setIdentity(event.target.value)} className="field mt-2" autoComplete="username" required />
              <label className="mt-5 block text-sm font-bold text-brand-text" htmlFor="rider-password">Password</label>
              <input id="rider-password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="field mt-2" autoComplete="current-password" required />
              {error && <p role="alert" className="mt-4 rounded-2xl bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</p>}
              {notice && <p className="mt-4 rounded-2xl bg-emerald-50 p-3 text-sm font-semibold text-emerald-800">{notice}</p>}
              <button type="submit" disabled={busy || !identity.trim() || !password} className="btn mt-6 w-full">
                {busy ? <Loader2 size={18} className="animate-spin" /> : <LogIn size={18} />}
                {busy ? 'Signing in…' : 'Sign in'}
              </button>
              <div className="mt-6 flex items-start gap-2 rounded-2xl bg-brand-light/70 p-4 text-xs leading-relaxed text-brand-muted"><ShieldCheck size={16} className="mt-0.5 shrink-0 text-brand-green" /> Your profile is protected. We only show your basic rider account details on this page.</div>
            </form>
          </div>
        </main>
      )}
    </>
  );
}
