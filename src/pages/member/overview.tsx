import { Calendar, Clock, Flame, QrCode, TrendingUp, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const STATS = [
  { label: 'Visits This Month', value: '14', change: '+3 vs last month', icon: TrendingUp },
  { label: 'Current Streak', value: '5 days', change: 'Personal best: 12', icon: Flame },
  { label: 'Booked Classes', value: '3', change: 'Next: Today 6:00 PM', icon: Calendar },
  { label: 'Plan Renewal', value: '12 days', change: 'Jan 12, 2027', icon: Clock },
];

const UPCOMING = [
  { id: '1', name: 'HIIT Conditioning', coach: 'Coach Marco', time: 'Today · 6:00 PM', spot: 'Spot #8' },
  { id: '2', name: 'Strength & Mobility', coach: 'Coach Dana', time: 'Tomorrow · 7:30 AM', spot: 'Spot #3' },
  { id: '3', name: 'Boxing Fundamentals', coach: 'Coach Leo', time: 'Sat · 10:00 AM', spot: 'Waitlist #1' },
];

export default function MemberOverview() {
  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Welcome back, Alex
          </h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Your Pro Membership is active. You have 3 upcoming sessions this week.
          </p>
        </div>
        <button
          type="button"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-indigo-700"
        >
          <QrCode className="h-4 w-4" />
          Quick Check-In
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {STATS.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  {stat.label}
                </p>
                <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <p className="mt-3 text-2xl font-bold text-gray-900 dark:text-white">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                {stat.change}
              </p>
            </div>
          );
        })}
      </div>

      {/* Upcoming Classes & Membership Summary */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-base font-semibold text-gray-900 dark:text-white">
              Upcoming Classes
            </h3>
            <Link
              to="/member/classes"
              className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
            >
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-gray-800">
            {UPCOMING.map((cls) => (
              <div key={cls.id} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{cls.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {cls.coach} · {cls.time}
                  </p>
                </div>
                <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300">
                  {cls.spot}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
          <h3 className="text-base font-semibold text-gray-900 dark:text-white">
            Membership Plan
          </h3>
          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500 dark:text-gray-400">Plan</span>
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
                Pro · Active
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400">Billing Cycle</span>
              <span className="font-medium text-gray-900 dark:text-white">Monthly</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400">Next Charge</span>
              <span className="font-medium text-gray-900 dark:text-white">Jan 12, 2027</span>
            </div>
            <Link
              to="/member/billing"
              className="mt-2 block w-full rounded-lg border border-gray-200 py-2 text-center text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              Manage Billing
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}