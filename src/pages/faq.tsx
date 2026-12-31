import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HelpCircle,
  ChevronDown,
  ArrowRight,
  ShieldCheck,
  Clock,
} from 'lucide-react';
import { BRAND } from '../config/brands';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'How do I check in a member?',
    answer:
      'Search for the member by name or ID in the dashboard and click "Check In." Their visit is logged right away with the current date and time.',
  },
  {
    question: 'What happens when a membership expires?',
    answer:
      'Expired members are marked as inactive automatically. You can still see their profile and renew their plan anytime from the Members page.',
  },
  {
    question: 'Can I change a member’s plan later?',
    answer:
      'Yes. Open the member’s profile, choose a new plan, and save. The updated plan and renewal date will apply immediately.',
  },
  {
    question: 'Who can edit or delete member records?',
    answer:
      'Only authorized admins can delete records or change plan prices. Front desk staff can add new members, update contact info, and log daily check-ins.',
  },
  {
    question: 'What should I do if I logged a check-in by mistake?',
    answer:
      'Go to the daily attendance log, find the entry, and click "Remove." If you do not see the option, ask an admin to fix it for you.',
  },
  {
    question: 'How do I add a new membership plan?',
    answer:
      'Open the Plans section from the dashboard, click "Add Plan," enter the name, price, and duration, then save. It will be ready to assign right away.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-96 bg-gradient-to-b from-emerald-500/10 via-transparent to-transparent" />

      {/* Header Section */}
      <section className="mx-auto max-w-4xl px-6 pt-20 pb-12 sm:pt-28 sm:pb-16">
        <div className="text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium tracking-wide text-emerald-700 dark:text-emerald-400">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>Help &amp; Simple Rules</span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            Frequently Asked{' '}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent dark:from-emerald-400 dark:to-teal-300">
              Questions.
            </span>
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
            Quick, plain-language answers to help you use the Gym Corp Membership
            Management System every day.
          </p>
        </div>
      </section>

      {/* Accordion List */}
      <section className="mx-auto max-w-3xl px-6 pb-20">
        <div className="space-y-3">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition dark:border-slate-800/80 dark:bg-slate-900/60"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-base font-semibold text-slate-900 dark:text-white">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-emerald-600 transition-transform duration-200 dark:text-emerald-400 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-slate-100 px-6 pt-3 pb-5 text-sm leading-relaxed text-slate-600 dark:border-slate-800/80 dark:text-slate-400">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="mx-auto max-w-3xl px-6 pb-24">
        <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-emerald-500/20 bg-emerald-500/5 px-8 py-8 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Still have a question?
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Head back to the dashboard or ask your gym admin for help.
            </p>
          </div>
          <Link
            to="/dashboard"
            className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-emerald-600/20 transition hover:bg-emerald-500"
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