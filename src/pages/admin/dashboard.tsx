import { ArrowUpRight, CreditCard, ShieldCheck, UserCheck, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SlotNumber } from '../../components/slot-number'; // adjust path if needed
import { Table } from '../../components/table';
const KPI_CARDS = [
  { label: 'Active Members', value: '428', delta: '+18 this month', icon: Users },
  { label: 'Check-Ins Today', value: '96', delta: 'Peak: 6:00 PM', icon: UserCheck },
  { label: 'Monthly Revenue', value: '₱684,200', delta: '+9.4% vs last mo', icon: CreditCard },
  { label: 'Staff Online', value: '7', delta: 'All shifts covered', icon: ShieldCheck },
];

const RECENT_ACTIVITY = [
  { id: '1', member: 'Camille Santos', action: 'Renewed Pro Membership', time: '12m ago', status: 'Paid' },
  { id: '2', member: 'Marcus Reyes', action: 'Checked in · HIIT Conditioning', time: '28m ago', status: 'Active' },
  { id: '3', member: 'Sofia Mendoza', action: 'Requested plan downgrade', time: '1h ago', status: 'Pending' },
  { id: '4', member: 'Daniel Cruz', action: 'Registered new account', time: '3h ago', status: 'New' },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* KPI Grid */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {KPI_CARDS.map((card, index) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  {card.label}
                </p>
                <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <p className="mt-3 text-2xl font-bold text-gray-900 dark:text-white">
                <SlotNumber value={card.value} duration={700 + index * 120} />
              </p>
              <p className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">
                {card.delta}
              </p>
            </div>
          );
        })}
      </div>
      {/* Recent Activity & Shortcuts */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 lg:col-span-2">
          <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4 dark:border-gray-800">
            <h2 className="text-base font-semibold text-gray-900 dark:text-white">
              Recent Activity
            </h2>
            <Link
              to="/admin/users"
              className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
            >
              Manage users <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-gray-800">
            {RECENT_ACTIVITY.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-4 px-5 py-3.5 text-sm"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium text-gray-900 dark:text-white">
                    {item.member}
                  </p>
                  <p className="truncate text-xs text-gray-500 dark:text-gray-400">
                    {item.action} · {item.time}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300">
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
          <h2 className="text-base font-semibold text-gray-900 dark:text-white">
            Quick Navigation
          </h2>
          <div className="mt-4 space-y-2.5">
            <Link
              to="/admin/users"
              className="block rounded-lg border border-gray-200 px-4 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-800 dark:text-gray-200 dark:hover:bg-gray-800"
            >
              Review Member Accounts
            </Link>
            <Link
              to="/admin/analytics"
              className="block rounded-lg border border-gray-200 px-4 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-800 dark:text-gray-200 dark:hover:bg-gray-800"
            >
              Inspect Retention & Revenue
            </Link>
            <Link
              to="/admin/settings"
              className="block rounded-lg border border-gray-200 px-4 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-800 dark:text-gray-200 dark:hover:bg-gray-800"
            >
              Configure Roles & Policies
            </Link>
          </div>
        </div>
      </div>
        <Table/>
    </div>
  );
}