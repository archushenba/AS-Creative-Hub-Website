import { AlertCircle, CheckCircle2, Search, ShieldCheck } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CertificateDoc, verifyCertificateById } from '../lib/firestoreApi';
import { STUDIO_INFO } from '../utils/studioData';

interface VerifyPageProps {
  onNavigate: (href: string) => void;
}

export function VerifyPage({ onNavigate }: VerifyPageProps) {
  const [certInput, setCertInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CertificateDoc | null>(null);
  const [searched, setSearched] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const clean = certInput.trim();
    if (!clean) {
      setError('Please enter a Certificate ID.');
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);
    setSearched(true);
    try {
      const cert = await verifyCertificateById(clean);
      setResult(cert);
    } catch {
      setError('Unable to reach verification service right now. Please try again shortly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-10 md:px-8 md:pt-14">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Courses', href: '/courses' },
          { label: 'Verify Certificate' },
        ]}
        onNavigate={onNavigate}
      />

      <header className="border-b border-emerald-line pb-10">
        <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-cyan uppercase">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          AS Creative Hub Academy
        </p>
        <h1 className="font-display mt-3 text-[clamp(2.1rem,4.5vw,3.4rem)] font-bold leading-tight tracking-tight text-pearl">
          Verify Academy Certificate
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-mist md:text-base">
          Enter the exact Certificate ID printed on an AS Creative Hub Academy credential to check
          its current status in our live database.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="aurora-glass mt-10 rounded-2xl p-6 md:p-8">
        <label htmlFor="verify-cert-input" className="block text-sm font-medium text-pearl">
          Certificate ID
        </label>
        <div className="mt-2.5 flex flex-col gap-3 sm:flex-row">
          <input
            id="verify-cert-input"
            type="text"
            value={certInput}
            onChange={(e) => setCertInput(e.target.value)}
            placeholder="e.g. ASCH-2026-001"
            className="min-h-[46px] flex-1 rounded-xl border border-emerald-line bg-emerald-void px-4 font-mono text-sm text-pearl placeholder:text-mist/55 focus:border-cyan focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-cyan px-6 text-sm font-semibold text-[#030d0c] transition-colors hover:bg-cyan-soft disabled:opacity-60"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            {loading ? 'Checking...' : 'Verify'}
          </button>
        </div>

        {error && (
          <p className="mt-4 flex items-center gap-2 text-sm text-rose-alert">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            {error}
          </p>
        )}
      </form>

      {searched && !loading && !error && result && (
        <div className="mt-8 rounded-2xl border border-emerald-line bg-emerald-deep p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {result.status === 'verified' ? (
                <CheckCircle2 className="h-6 w-6 text-cyan" aria-hidden="true" />
              ) : (
                <AlertCircle className="h-6 w-6 text-rose-alert" aria-hidden="true" />
              )}
              <h2 className="font-display text-xl font-bold text-pearl">
                {result.status === 'verified' ? 'Certificate Verified' : 'Certificate Revoked'}
              </h2>
            </div>
            <img
              src={STUDIO_INFO.logoTransparent}
              alt="AS Creative Hub Academy logo"
              className="h-14 w-auto object-contain opacity-95"
            />
          </div>

          <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-emerald-line pt-5 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs text-mist">Certificate ID</dt>
              <dd className="mt-1 font-mono text-pearl">{result.certId}</dd>
            </div>
            <div>
              <dt className="text-xs text-mist">Learner Name</dt>
              <dd className="mt-1 font-medium text-pearl">{result.studentName}</dd>
            </div>
            <div>
              <dt className="text-xs text-mist">Course Completed</dt>
              <dd className="mt-1 font-medium text-cyan">{result.courseTitle}</dd>
            </div>
            <div>
              <dt className="text-xs text-mist">Issue Date</dt>
              <dd className="mt-1 tabular-nums text-pearl">{result.issueDate}</dd>
            </div>
            <div>
              <dt className="text-xs text-mist">Issued By</dt>
              <dd className="mt-1 text-pearl">{result.issuedBy}</dd>
            </div>
            <div>
              <dt className="text-xs text-mist">Status</dt>
              <dd
                className={`mt-1 font-semibold uppercase ${
                  result.status === 'verified' ? 'text-cyan' : 'text-rose-alert'
                }`}
              >
                {result.status}
              </dd>
            </div>
          </dl>
        </div>
      )}

      {searched && !loading && !error && !result && (
        <div className="mt-8 rounded-2xl border border-emerald-line bg-emerald-deep/70 p-6 text-sm text-mist">
          No certificate record matched{' '}
          <span className="font-mono text-pearl">{certInput.trim()}</span>. Please double-check the
          exact ID and try again.
        </div>
      )}
    </div>
  );
}
