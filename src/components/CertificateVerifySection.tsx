import { AlertCircle, BadgeCheck, Search, ShieldCheck } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { CertificateDoc, getReadableFirebaseError, verifyCertificateById } from '../lib/firestoreApi';
import { isValidCertificateId } from '../utils/validation';

export function CertificateVerifySection() {
  const [certInput, setCertInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CertificateDoc | null>(null);
  const [searchedId, setSearchedId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleVerify = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanId = certInput.trim().toUpperCase();
    setResult(null);
    setErrorMsg(null);
    setSearchedId(null);

    if (!isValidCertificateId(cleanId)) {
      setErrorMsg('Enter a valid Certificate ID (letters, numbers, hyphens, or underscores).');
      return;
    }

    setLoading(true);
    try {
      const record = await verifyCertificateById(cleanId);
      setResult(record);
      setSearchedId(cleanId);
    } catch (err) {
      setErrorMsg(getReadableFirebaseError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="verify"
      className="border-b border-academy-border bg-academy-surface py-16 md:py-20"
    >
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <div className="rounded-2xl border border-academy-border bg-academy-bg p-6 md:p-9">
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-cyan">
                <ShieldCheck className="h-4 w-4 text-electric" aria-hidden="true" />
                Official Verification Registry
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-white md:text-3xl">
                Verify an Academy Certificate
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-silver/80">
                Enter the exact Certificate ID printed on a student’s AS Creative Hub Academy
                credential to confirm authenticity in real time.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleVerify}
            noValidate
            className="mt-6 flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <label htmlFor="verify-cert-id" className="sr-only">
                Certificate ID
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-silver/60"
                aria-hidden="true"
              />
              <input
                id="verify-cert-id"
                type="text"
                value={certInput}
                onChange={(e) => setCertInput(e.target.value)}
                placeholder="e.g. AS-2026-XXXXXX"
                className="min-h-[46px] w-full rounded-md border border-academy-border bg-academy-surface pl-10 pr-4 text-sm uppercase tracking-wider text-white placeholder:normal-case placeholder:tracking-normal placeholder:text-silver/50 focus:border-cyan focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex min-h-[46px] shrink-0 items-center justify-center rounded-md bg-electric px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-electric-hover disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan"
            >
              {loading ? 'Checking...' : 'Verify Certificate'}
            </button>
          </form>

          {errorMsg && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 rounded-xl border border-coral/40 bg-[#1a0f12] p-4 text-sm text-coral-soft"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{errorMsg}</span>
            </div>
          )}

          {searchedId && !result && !errorMsg && (
            <div
              role="status"
              data-testid="verify-result-not-found"
              className="mt-5 flex items-start gap-3 rounded-xl border border-academy-border bg-academy-surface p-5 text-sm text-silver/85"
            >
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-coral" aria-hidden="true" />
              <div>
                <p className="font-semibold text-white">No certificate found for {searchedId}</p>
                <p className="mt-1 text-xs leading-relaxed text-silver/70">
                  Please double-check the exact ID characters. Only certificates issued and
                  approved by AS Creative Hub Academy appear as verified.
                </p>
              </div>
            </div>
          )}

          {result && (
            <div
              role="status"
              data-testid="verify-result-found"
              className={`mt-5 rounded-xl border p-5 ${
                result.status === 'verified'
                  ? 'border-cyan/50 bg-[#081a24]'
                  : 'border-coral/50 bg-[#1a0f12]'
              }`}
            >
              <div className="flex items-start gap-3">
                {result.status === 'verified' ? (
                  <BadgeCheck className="mt-0.5 h-6 w-6 shrink-0 text-cyan" aria-hidden="true" />
                ) : (
                  <AlertCircle className="mt-0.5 h-6 w-6 shrink-0 text-coral" aria-hidden="true" />
                )}
                <div className="w-full">
                  <p
                    className={`font-display text-lg font-bold ${
                      result.status === 'verified' ? 'text-cyan' : 'text-coral'
                    }`}
                  >
                    {result.status === 'verified' ? 'Verified Certificate' : 'Certificate Revoked'}
                  </p>
                  <dl className="mt-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-silver/65">Certificate ID</dt>
                      <dd className="mt-0.5 font-mono font-semibold text-white">{result.certId}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-silver/65">Student Name</dt>
                      <dd className="mt-0.5 font-medium text-white">{result.studentName}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-silver/65">Course Completed</dt>
                      <dd className="mt-0.5 font-medium text-white">{result.courseTitle}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-silver/65">Issue Date</dt>
                      <dd className="mt-0.5 tabular-nums text-white">{result.issueDate}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
