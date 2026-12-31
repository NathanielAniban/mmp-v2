import {
  useEffect,
  useRef,
  useState,
  type ClipboardEvent,
  type FormEvent,
  type KeyboardEvent,
} from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Mail,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';

type AuthStep = 'email' | 'code' | 'verified';

const CODE_LENGTH = 6;
const RESEND_COOLDOWN_SECONDS = 30;

// Optional client-side UX guard only — always enforce admin RBAC & OTP verification on your backend.
const ALLOWED_ADMIN_DOMAINS = ['company.com', 'admin.company.com'];

const INPUT_CLASS =
  'mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-base text-slate-900 placeholder-slate-400 shadow-sm transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder-slate-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-400/20 sm:py-2.5 sm:text-sm';

function isLikelyAdminEmail(email: string): boolean {
  const normalized = email.trim().toLowerCase();
  const domain = normalized.split('@')[1];
  if (!domain) return false;
  return ALLOWED_ADMIN_DOMAINS.includes(domain);
}

export default function AdminPasswordlessLoginPage() {
  const [step, setStep] = useState<AuthStep>('email');
  const [email, setEmail] = useState('');
  const [digits, setDigits] = useState<string[]>(() => Array(CODE_LENGTH).fill(''));
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);

  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setInterval(() => {
      setCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldown]);

  useEffect(() => {
    if (step === 'code') {
      inputRefs.current[0]?.focus();
    }
  }, [step]);

  const sendOtpCode = async (targetEmail: string) => {
    setError(null);
    setInfoMessage(null);
    setIsLoading(true);

    try {
      // TODO: Replace with your backend endpoint, e.g. POST /api/admin/auth/otp/request
      await new Promise((resolve) => setTimeout(resolve, 900));

      setDigits(Array(CODE_LENGTH).fill(''));
      setCooldown(RESEND_COOLDOWN_SECONDS);
      setInfoMessage(`We sent a ${CODE_LENGTH}-digit admin code to ${targetEmail}.`);
      setStep('code');
    } catch {
      setError('Unable to send verification code. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEmailSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim().toLowerCase();

    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid admin email address.');
      return;
    }

    if (!isLikelyAdminEmail(trimmed)) {
      setError(
        `Access restricted to admin accounts (${ALLOWED_ADMIN_DOMAINS.join(', ')}).`
      );
      return;
    }

    setEmail(trimmed);
    await sendOtpCode(trimmed);
  };

  const verifyOtpCode = async (code: string) => {
    setError(null);
    setIsLoading(true);

    try {
      // TODO: Replace with your backend endpoint, e.g. POST /api/admin/auth/otp/verify
      await new Promise((resolve) => setTimeout(resolve, 900));

      if (code === '000000') {
        setError('Invalid or expired verification code.');
        return;
      }

      console.log('Admin authenticated:', { email, code });
      setStep('verified');
    } catch {
      setError('Verification failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCodeSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const code = digits.join('');
    if (code.length < CODE_LENGTH) {
      setError(`Please enter all ${CODE_LENGTH} digits.`);
      return;
    }
    await verifyOtpCode(code);
  };

  const handleDigitChange = (index: number, rawValue: string) => {
    const cleaned = rawValue.replace(/\D/g, '');
    if (!cleaned) {
      setDigits((prev) => {
        const next = [...prev];
        next[index] = '';
        return next;
      });
      return;
    }

    const nextDigits = [...digits];
    const chars = cleaned.slice(0, CODE_LENGTH - index).split('');
    chars.forEach((char, offset) => {
      nextDigits[index + offset] = char;
    });
    setDigits(nextDigits);
    if (error) setError(null);

    const focusIndex = Math.min(index + chars.length, CODE_LENGTH - 1);
    inputRefs.current[focusIndex]?.focus();

    const joined = nextDigits.join('');
    if (joined.length === CODE_LENGTH && !nextDigits.includes('')) {
      void verifyOtpCode(joined);
    }
  };

  const handleDigitKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < CODE_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleDigitPaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, CODE_LENGTH);
    if (!pasted) return;

    const nextDigits = Array(CODE_LENGTH).fill('');
    pasted.split('').forEach((char, i) => {
      nextDigits[i] = char;
    });
    setDigits(nextDigits);
    if (error) setError(null);

    const lastIdx = Math.min(pasted.length - 1, CODE_LENGTH - 1);
    inputRefs.current[lastIdx]?.focus();

    if (pasted.length === CODE_LENGTH) {
      void verifyOtpCode(pasted);
    }
  };

  const resetToEmail = () => {
    setStep('email');
    setDigits(Array(CODE_LENGTH).fill(''));
    setError(null);
    setInfoMessage(null);
  };

  const fullCode = digits.join('');

  return (
    <div className="flex min-h-[100dvh] items-center justify-center bg-slate-100 px-4 py-8 transition-colors duration-200 dark:bg-slate-950 sm:px-6 sm:py-12">
      <div className="w-full max-w-md space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-lg transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/40 sm:p-8">
        {/* Header */}
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md dark:bg-indigo-500">
            {step === 'verified' ? (
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            ) : (
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            )}
          </div>
          <span className="mt-4 inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-950/70 dark:text-indigo-300">
            Admin Portal · Passwordless
          </span>
          <h1 className="mt-3 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-2xl">
            {step === 'email' && 'Admin sign in'}
            {step === 'code' && 'Enter verification code'}
            {step === 'verified' && 'Session verified'}
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            {step === 'email' &&
              'Authorized administrator email only. No password required.'}
            {step === 'code' && (
              <>
                One-time code sent to{' '}
                <span className="font-medium text-slate-900 dark:text-slate-200">
                  {email}
                </span>
              </>
            )}
            {step === 'verified' && `Signed in as ${email}.`}
          </p>
        </div>

        {/* Alerts */}
        {error && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900/70 dark:bg-red-950/60 dark:text-red-300"
          >
            {error}
          </div>
        )}
        {infoMessage && step === 'code' && !error && (
          <div
            role="status"
            className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/60 dark:text-emerald-300"
          >
            {infoMessage}
          </div>
        )}

        {/* Step 1: Email */}
        {step === 'email' && (
          <form className="space-y-4" onSubmit={handleEmailSubmit} noValidate>
            <div>
              <label
                htmlFor="admin-email"
                className="block text-sm font-medium text-slate-700 dark:text-slate-200"
              >
                Admin email address
              </label>
              <div className="relative">
                <input
                  id="admin-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoCapitalize="none"
                  autoComplete="username"
                  enterKeyHint="send"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="name@company.com"
                  className={`${INPUT_CLASS} pr-10`}
                />
                <Mail
                  className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500"
                  aria-hidden="true"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-indigo-500 dark:hover:bg-indigo-400 dark:focus:ring-offset-slate-900 sm:py-2.5"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                  Sending code...
                </>
              ) : (
                'Send one-time code'
              )}
            </button>
          </form>
        )}

        {/* Step 2: 6-Digit OTP */}
        {step === 'code' && (
          <form className="space-y-5" onSubmit={handleCodeSubmit} noValidate>
            <div
              className="flex items-center justify-between gap-1.5 sm:gap-2"
              role="group"
              aria-label="6-digit verification code"
            >
              {digits.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => {
                    inputRefs.current[index] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  autoComplete={index === 0 ? 'one-time-code' : 'off'}
                  maxLength={1}
                  aria-label={`Digit ${index + 1} of ${CODE_LENGTH}`}
                  value={digit}
                  onChange={(e) => handleDigitChange(index, e.target.value)}
                  onKeyDown={(e) => handleDigitKeyDown(index, e)}
                  onPaste={index === 0 ? handleDigitPaste : undefined}
                  className="h-12 w-full rounded-lg border border-slate-300 bg-white text-center text-lg font-semibold text-slate-900 shadow-sm transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:border-indigo-400 dark:focus:ring-indigo-400/20 sm:h-13 sm:text-xl"
                />
              ))}
            </div>

            <button
              type="submit"
              disabled={isLoading || fullCode.length < CODE_LENGTH}
              className="flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-indigo-500 dark:hover:bg-indigo-400 dark:focus:ring-offset-slate-900 sm:py-2.5"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                  Verifying...
                </>
              ) : (
                'Verify & sign in'
              )}
            </button>

            <div className="flex items-center justify-between text-sm">
              <button
                type="button"
                onClick={resetToEmail}
                className="inline-flex cursor-pointer items-center gap-1.5 py-1 font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Change email
              </button>

              <button
                type="button"
                disabled={cooldown > 0 || isLoading}
                onClick={() => void sendOtpCode(email)}
                className="inline-flex cursor-pointer items-center gap-1.5 py-1 font-semibold text-indigo-600 transition hover:text-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 dark:text-indigo-400 dark:hover:text-indigo-300"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend code'}
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Verified */}
        {step === 'verified' && (
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => console.log('Navigate to /admin')}
              className="flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400 sm:py-2.5"
            >
              Continue to Admin Console
            </button>
            <button
              type="button"
              onClick={resetToEmail}
              className="flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700/80"
            >
              Sign in with another admin email
            </button>
          </div>
        )}
      </div>
    </div>
  );
}