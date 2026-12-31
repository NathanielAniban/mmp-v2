import React from 'react';
import { Link } from 'react-router-dom';
import {
  Target,
  Zap,
  ShieldCheck,
  Users,
  CheckCircle2,
  ArrowRight,
  Layers,
  HeadphonesIcon,
} from 'lucide-react';
import { SlotNumber } from '../components/slot-number';
import { BRAND } from '../config/brands';

interface ValueItem {
  title: string;
  description: string;
  icon: React.ElementType;
}

interface HighlightItem {
  label: string;
  value: string;
}

const HIGHLIGHTS: HighlightItem[] = [
  { label: 'System Uptime', value: '99.9%' },
  { label: 'Avg. Check-in Time', value: '< 3s' },
  { label: 'Manual Work Reduced', value: '70%' },
  { label: 'Support Availability', value: '24/7' },
];

const CORE_VALUES: ValueItem[] = [
  {
    title: 'Built for Speed',
    description:
      'Every workflow—from registering a new member to logging daily check-ins—is designed to take as few clicks as possible at the front desk.',
    icon: Zap,
  },
  {
    title: 'Clear & Reliable Data',
    description:
      'Keep attendance logs, subscription renewals, and member profiles accurate and centralized with real-time syncing across staff accounts.',
    icon: ShieldCheck,
  },
  {
    title: 'Designed for Growth',
    description:
      'Whether you manage a single neighborhood gym or plan to scale new tiers and branches, the system adapts smoothly as your membership grows.',
    icon: Layers,
  },
];

const SYSTEM_GOALS: string[] = [
  'Eliminate paper logs and fragmented spreadsheets',
  'Give staff instant visibility into active and expiring plans',
  'Track peak hours to optimize equipment and trainer schedules',
  'Provide a clean, distraction-free workspace for daily operations',
];

export default function About() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-96 bg-gradient-to-b from-emerald-500/10 via-transparent to-transparent" />

      {/* Header Section */}
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-16 sm:pt-28 sm:pb-20">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium tracking-wide text-emerald-700 dark:text-emerald-400">
            <Target className="h-3.5 w-3.5" />
            <span>About {BRAND.shortName} MMS</span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            Powering Smarter{' '}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent dark:from-emerald-400 dark:to-teal-300">
              Gym Operations.
            </span>
          </h1>

          <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
            The {BRAND.shortName} {BRAND.descriptions} was built to replace clunky
            manual tracking with a fast, modern, and intuitive internal portal—so
            your team can spend less time on admin and more time supporting members.
          </p>
        </div>
      </section>

      {/* Highlights Strip */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {HIGHLIGHTS.map((item, index) => (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-200/80 bg-white p-6 text-center shadow-xs dark:border-slate-800/80 dark:bg-slate-900/60"
            >
              <p className="text-3xl font-bold tracking-tight text-emerald-600 dark:text-emerald-400">
                <SlotNumber value={item.value} duration={650 + index * 120} />
              </p>
              <p className="mt-1.5 text-xs font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>


      {/* Mission & Objectives Split */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-8 rounded-3xl border border-slate-200/80 bg-white p-8 sm:p-10 lg:grid-cols-2 lg:items-center dark:border-slate-800/80 dark:bg-slate-900/60">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Why We Built This System
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              Running a busy gym means juggling member sign-ups, daily floor
              check-ins, renewal dates, and subscription tiers all at once. Our
              platform brings every piece of that workflow into one unified,
              easy-to-read interface built specifically for Gym Corp staff and
              administrators.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950/60">
            <h3 className="text-sm font-semibold tracking-wide text-slate-900 uppercase dark:text-white">
              Key Objectives
            </h3>
            <ul className="mt-4 space-y-3">
              {SYSTEM_GOALS.map((goal) => (
                <li
                  key={goal}
                  className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
            What Guides the Platform
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Simple principles behind every feature we ship.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {CORE_VALUES.map(({ title, description, icon: Icon }) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-200/80 bg-white p-6 transition hover:-translate-y-0.5 hover:border-emerald-500/40 dark:border-slate-800/80 dark:bg-slate-900/60"
            >
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-emerald-500/20 bg-emerald-500/5 px-8 py-10 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Ready to jump back in?
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Head to the dashboard to review today&apos;s attendance and active plans.
            </p>
          </div>
          <Link
            to="/dashboard"
            className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-emerald-600/20 transition hover:bg-emerald-500"
          >
            Go to Dashboard
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>

      {/* Compact Footer */}
      <footer className="border-t border-slate-200/80 bg-white/50 dark:border-slate-800/80 dark:bg-slate-950">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-xs text-slate-500 sm:flex-row dark:text-slate-400">
          <p>© {new Date().getFullYear()} {BRAND.shortName}. {BRAND.descriptions}.</p>
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-emerald-500" />
              Built for Staff
            </span>
            <span className="inline-flex items-center gap-1.5">
              <HeadphonesIcon className="h-3.5 w-3.5 text-emerald-500" />
              Internal Support
            </span>
          </div>
        </div>
      </footer>
    </main>
  );
}