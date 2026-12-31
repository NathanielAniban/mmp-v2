import React, { useState, type FormEvent } from 'react';
import {
  Activity,
  ArrowLeft,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Lock,
} from 'lucide-react';
import { submitAuthRequest } from '../services/authService';
import { BRAND } from '../config/brands';
type AuthView = 'login' | 'register' | 'forgot-password';

interface AuthFormState {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  rememberMe: boolean;
}

const initialFormState: AuthFormState = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  rememberMe: false,
};

const VIEW_META: Record<
  AuthView,
  { badge: string; title: string; subtitle: string; submitLabel: string }
> = {
  login: {
    badge: `${BRAND.shortName} • Staff Portal`,
    title: 'Welcome back',
    subtitle: 'Sign in to manage members, check-ins, and plans.',
    submitLabel: 'Sign in',
  },
  register: {
    badge: `${BRAND.shortName} • New Account`,
    title: 'Create an account',
    subtitle: 'Set up your staff workspace in a few seconds.',
    submitLabel: 'Create account',
  },
  'forgot-password': {
    badge: `${BRAND.shortName} • Account Recovery`,
    title: 'Reset your password',
    subtitle: "Enter your email and we'll send you a reset link.",
    submitLabel: 'Send reset link',
  },
};

// `text-base` on mobile prevents iOS Safari from auto-zooming on input focus; `sm:text-sm` restores compact size on larger screens.
const INPUT_CLASS =
  'mt-1.5 block w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-3 text-base text-slate-900 placeholder-slate-400 transition focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-100 dark:placeholder-slate-500 dark:focus:border-emerald-400 dark:focus:bg-slate-950 dark:focus:ring-emerald-400/20 sm:py-2.5 sm:text-sm';

const LABEL_CLASS =
  'block text-sm font-medium text-slate-700 dark:text-slate-200';

function validateAuthForm(view: AuthView, formData: AuthFormState): string | null {
  if (!formData.email.trim()) {
    return 'Please enter your email address.';
  }

  if (view === 'login' && !formData.password) {
    return 'Please enter your password.';
  }

  if (view === 'register') {
    if (!formData.name.trim()) return 'Please enter your full name.';
    if (formData.password.length < 8) {
      return 'Password must be at least 8 characters long.';
    }
    if (formData.password !== formData.confirmPassword) {
      return 'Passwords do not match.';
    }
  }

  return null;
}

export default function AuthPage() {
  const [view, setView] = useState<AuthView>('login');
  const [formData, setFormData] = useState<AuthFormState>(initialFormState);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const switchView = (nextView: AuthView) => {
    setView(nextView);
    setError(null);
    setSuccessMessage(null);
    setShowPassword(false);
    setShowConfirmPassword(false);
    setFormData((prev) => ({ ...prev, password: '', confirmPassword: '' }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (error) setError(null);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);

    const validationError = validateAuthForm(view, formData);
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsLoading(true);

    const endpointMap = {
      login: '/auth/login',
      register: '/auth/register',
      'forgot-password': '/auth/forgot-password',
    } as const;

    const payloadMap = {
      login: {
        email: formData.email,
        password: formData.password,
        rememberMe: formData.rememberMe,
      },
      register: {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      },
      'forgot-password': {
        email: formData.email,
      },
    };

    const result = await submitAuthRequest(endpointMap[view], payloadMap[view]);

    setIsLoading(false);

    if (!result.success) {
      setError(result.error || 'Something went wrong. Please try again.');
      return;
    }

    setSuccessMessage(result.message || 'Success!');

    if (view === 'login' && result.token) {
      const storage = formData.rememberMe ? localStorage : sessionStorage;
      storage.setItem('authToken', result.token);
    } else if (view === 'register') {
      setFormData((prev) => ({ ...prev, password: '', confirmPassword: '' }));
    }
  };

  const meta = VIEW_META[view];
  const HeaderIcon = view === 'forgot-password' ? KeyRound : Lock;

  return (
    <main className="relative flex min-h-[100dvh] items-center justify-center bg-slate-50 px-4 py-10 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100 sm:px-6 lg:px-8">
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-96 bg-gradient-to-b from-emerald-500/10 via-transparent to-transparent" />

      <div className="w-full max-w-md space-y-6 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-colors dark:border-slate-800/80 dark:bg-slate-900/60 sm:p-8">
        {/* Header */}
        <div className="text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium tracking-wide text-emerald-700 dark:text-emerald-400">
            <Activity className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{meta.badge}</span>
          </div>

          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <HeaderIcon className="h-5 w-5" aria-hidden="true" />
          </div>

          <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            {meta.title}
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
            {meta.subtitle}
          </p>
        </div>

        {/* Alerts */}
        {error && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-700 dark:border-red-900/70 dark:bg-red-950/60 dark:text-red-300"
          >
            {error}
          </div>
        )}
        {successMessage && (
          <div
            role="status"
            className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-3 text-sm text-emerald-700 dark:text-emerald-300"
          >
            {successMessage}
          </div>
        )}

        {/* Form */}
        <form className="space-y-4" onSubmit={handleSubmit} noValidate>
          {view === 'register' && (
            <div>
              <label htmlFor="name" className={LABEL_CLASS}>
                Full name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                enterKeyHint="next"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Jane Doe"
                className={INPUT_CLASS}
              />
            </div>
          )}

          <div>
            <label htmlFor="email" className={LABEL_CLASS}>
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              inputMode="email"
              autoCapitalize="none"
              autoComplete="email"
              enterKeyHint={view === 'forgot-password' ? 'go' : 'next'}
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="staff@gymcorp.com"
              className={INPUT_CLASS}
            />
          </div>

          {view !== 'forgot-password' && (
            <div>
              <label htmlFor="password" className={LABEL_CLASS}>
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={view === 'login' ? 'current-password' : 'new-password'}
                  enterKeyHint={view === 'login' ? 'go' : 'next'}
                  required
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className={`${INPUT_CLASS} pr-12`}
                />
                <PasswordToggle
                  visible={showPassword}
                  onToggle={() => setShowPassword((prev) => !prev)}
                />
              </div>
            </div>
          )}

          {view === 'register' && (
            <div>
              <label htmlFor="confirmPassword" className={LABEL_CLASS}>
                Confirm password
              </label>
              <div className="relative">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  enterKeyHint="go"
                  required
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className={`${INPUT_CLASS} pr-12`}
                />
                <PasswordToggle
                  visible={showConfirmPassword}
                  onToggle={() => setShowConfirmPassword((prev) => !prev)}
                />
              </div>
            </div>
          )}

          {view === 'login' && (
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <label className="flex cursor-pointer items-center gap-2.5 py-1 text-sm text-slate-600 dark:text-slate-400">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="h-4 w-4 rounded border-slate-300 bg-white accent-emerald-600 focus:ring-emerald-500 dark:border-slate-700 dark:bg-slate-900"
                />
                Remember me
              </label>
              <button
                type="button"
                onClick={() => switchView('forgot-password')}
                className="cursor-pointer py-1 text-sm font-medium text-emerald-600 transition hover:text-emerald-500 dark:text-emerald-400 dark:hover:text-emerald-300"
              >
                Forgot password?
              </button>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-emerald-600/20 transition hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 sm:py-2.5"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                Processing...
              </>
            ) : (
              meta.submitLabel
            )}
          </button>
        </form>

        {/* Social Auth */}
        {view !== 'forgot-password' && (
          <>
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200/80 dark:border-slate-800" />
              </div>
              <div className="relative flex justify-center text-xs uppercase tracking-wider">
                <span className="bg-white px-2.5 text-slate-500 dark:bg-slate-900 dark:text-slate-400">
                  Or continue with
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => console.log(`Google ${view}`)}
              className="flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 active:scale-[0.99] dark:border-slate-800 dark:bg-slate-950/50 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:bg-slate-900 sm:py-2.5"
            >
              <GoogleIcon />
              Continue with Google
            </button>
          </>
        )}

        {/* Footer Switcher */}
        <p className="text-center text-sm text-slate-600 dark:text-slate-400">
          {view === 'login' && (
            <>
              Don&apos;t have an account?{' '}
              <button
                type="button"
                onClick={() => switchView('register')}
                className="inline-block cursor-pointer py-1 font-semibold text-emerald-600 transition hover:text-emerald-500 dark:text-emerald-400 dark:hover:text-emerald-300"
              >
                Sign up
              </button>
            </>
          )}
          {view === 'register' && (
            <>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => switchView('login')}
                className="inline-block cursor-pointer py-1 font-semibold text-emerald-600 transition hover:text-emerald-500 dark:text-emerald-400 dark:hover:text-emerald-300"
              >
                Sign in
              </button>
            </>
          )}
          {view === 'forgot-password' && (
            <button
              type="button"
              onClick={() => switchView('login')}
              className="inline-flex cursor-pointer items-center gap-1.5 py-1 font-semibold text-emerald-600 transition hover:text-emerald-500 dark:text-emerald-400 dark:hover:text-emerald-300"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to sign in
            </button>
          )}
        </p>
      </div>
    </main>
  );
}

function PasswordToggle({
  visible,
  onToggle,
}: {
  visible: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={visible ? 'Hide password' : 'Show password'}
      className="absolute inset-y-0 right-0 flex w-11 cursor-pointer items-center justify-center text-slate-400 transition hover:text-slate-600 focus:outline-none dark:text-slate-500 dark:hover:text-slate-300"
    >
      {visible ? (
        <EyeOff className="h-5 w-5" aria-hidden="true" />
      ) : (
        <Eye className="h-5 w-5" aria-hidden="true" />
      )}
    </button>
  );
}

function GoogleIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}