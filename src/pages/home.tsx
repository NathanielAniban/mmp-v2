import React from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  CalendarCheck,
  CreditCard,
  BarChart3,
  ArrowRight,
  Activity,
  ShieldCheck,
  Clock,
} from 'lucide-react';

import { SlotNumber } from '../components/slot-number';
import { BRAND } from "../config/brands";

interface StatItem {
  label: string;
  value: string;
  change: string;
}

interface FeatureItem {
  title: string;
  description: string;
  icon: React.ElementType;
}

const STATS: StatItem[] = [
  { label: 'Active Members', value: '1,248', change: '+12% this month' },
  { label: 'Daily Check-ins', value: '312', change: 'Peak at 6:00 PM' },
  { label: 'Active Plans', value: '4', change: 'Monthly & Annual' },
  { label: 'Retention Rate', value: '94%', change: '+2.4% vs last quarter' },
];

const FEATURES: FeatureItem[] = [
  {
    title: 'Member Directory',
    description:
      'Manage profiles, contact details, emergency info, and membership statuses from one searchable hub.',
    icon: Users,
  },
  {
    title: 'Attendance Tracking',
    description:
      'Log daily check-ins in seconds and monitor peak gym hours to optimize staffing and floor capacity.',
    icon: CalendarCheck,
  },
  {
    title: 'Flexible Plans & Billing',
    description:
      'Create custom membership tiers, track renewals, and keep payment records organized without spreadsheets.',
    icon: CreditCard,
  },
  {
    title: 'Performance Analytics',
    description:
      'Visualize growth trends, member retention, and attendance patterns with clear, real-time insights.',
    icon: BarChart3,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-96 bg-gradient-to-b from-emerald-500/10 via-transparent to-transparent" />

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-16 sm:pt-28 sm:pb-24">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium tracking-wide text-emerald-700 dark:text-emerald-400">
            <Activity className="h-3.5 w-3.5" />
            <span>{BRAND.shortName} • Internal Operations Portal</span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl dark:text-white">
            Membership Management{' '}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent dark:from-emerald-400 dark:to-teal-300">
              Made Simple.
            </span>
          </h1>

          <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
            Run Gym Corp effortlessly. Track member attendance, manage custom
            subscription plans, and monitor daily performance in one clean,
            unified workspace.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Link
              to="/admin"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-emerald-600/20 transition hover:bg-emerald-500 sm:w-auto"
            >
              Open Admin Dashboard
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>

            <Link
              to="/member"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 sm:w-auto dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:bg-slate-800/80"
            >
              View Members
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {STATS.map((stat, index) => (
            <div
                key={stat.label}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition hover:border-emerald-500/30 dark:border-slate-800/80 dark:bg-slate-900/60"
            >
                <p className="text-xs font-medium tracking-wider text-slate-500 uppercase dark:text-slate-400">
                {stat.label}
                </p>
                <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                <SlotNumber value={stat.value} duration={650 + index * 120} />
                </p>
                <p className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">
                {stat.change}
                </p>
            </div>
            ))}
        </div>
        </section>


      {/* Core Modules Grid */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Core Capabilities
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Everything your front desk and management team need daily.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {FEATURES.map(({ title, description, icon: Icon }) => (
            <div
              key={title}
              className="group rounded-2xl border border-slate-200/80 bg-white p-6 transition hover:-translate-y-0.5 hover:border-emerald-500/40 hover:shadow-md hover:shadow-slate-200/50 dark:border-slate-800/80 dark:bg-slate-900/60 dark:hover:shadow-none"
            >
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 transition group-hover:bg-emerald-600 group-hover:text-white dark:text-emerald-400">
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

      {/* Compact Footer */}
      <footer className="border-t border-slate-200/80 bg-white/50 dark:border-slate-800/80 dark:bg-slate-950">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-xs text-slate-500 sm:flex-row dark:text-slate-400">
          <p>© {new Date().getFullYear()} {BRAND.shortName}. {BRAND.descriptions}.</p>
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
              Role-Based Access
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-emerald-500" />
              Real-Time Sync
            </span>
          </div>
        </div>
      </footer>
    </main>
  );
}