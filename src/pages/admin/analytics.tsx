import { SlotNumber } from '../../components/slot-number'; // adjust path if needed

const SUMMARY_CARDS = [
  { label: '6-Month Revenue', value: '₱3.54M', delta: '+34% since Jul', tone: 'positive' },
  { label: 'Retention Rate', value: '93.0%', delta: '+2.0 pts vs Nov', tone: 'positive' },
  { label: 'Avg. Monthly Check-Ins', value: '2,448', delta: 'Across all classes', tone: 'neutral' },
] as const;

const MONTHLY_SERIES = [
  { month: 'Jul', revenue: 510, checkIns: 2140, retention: 88 },
  { month: 'Aug', revenue: 540, checkIns: 2290, retention: 89 },
  { month: 'Sep', revenue: 575, checkIns: 2410, retention: 90 },
  { month: 'Oct', revenue: 605, checkIns: 2560, retention: 91 },
  { month: 'Nov', revenue: 625, checkIns: 2680, retention: 91 },
  { month: 'Dec', revenue: 684, checkIns: 2910, retention: 93 },
];

const PLAN_BREAKDOWN = [
  { plan: 'Pro Membership', members: 245, share: 57 },
  { plan: 'Standard Membership', members: 128, share: 30 },
  { plan: 'Student / Off-Peak', members: 55, share: 13 },
];

export default function AdminAnalytics() {
  const maxRevenue = Math.max(...MONTHLY_SERIES.map((d) => d.revenue));

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        {SUMMARY_CARDS.map((card, index) => (
          <div
            key={card.label}
            className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900"
          >
            <p className="text-sm text-gray-500 dark:text-gray-400">{card.label}</p>
            <p className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
              <SlotNumber value={card.value} duration={700 + index * 120} />
            </p>
            <p
              className={`mt-1 text-xs ${
                card.tone === 'positive'
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-gray-500 dark:text-gray-400'
              }`}
            >
              {card.delta}
            </p>
          </div>
        ))}
      </div>

      {/* Revenue Bar Chart + Plan Distribution */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900 lg:col-span-2">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-gray-900 dark:text-white">
                Monthly Revenue (₱ thousands)
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Swap this bar list with Chart.js / react-chartjs-2 when ready
              </p>
            </div>
          </div>

          <div className="grid h-56 grid-cols-6 items-end gap-3">
            {MONTHLY_SERIES.map((row) => {
              const heightPct = Math.round((row.revenue / maxRevenue) * 100);
              return (
                <div key={row.month} className="flex h-full flex-col items-center justify-end gap-2">
                  <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                    ₱{row.revenue}k
                  </span>
                  <div
                    className="w-full rounded-t-lg bg-indigo-600 transition-all dark:bg-indigo-500"
                    style={{ height: `${heightPct}%` }}
                  />
                  <span className="text-xs text-gray-500 dark:text-gray-400">{row.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <h2 className="text-base font-semibold text-gray-900 dark:text-white">
            Plan Distribution
          </h2>
          <div className="mt-5 space-y-4">
            {PLAN_BREAKDOWN.map((item) => (
              <div key={item.plan} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-gray-900 dark:text-white">{item.plan}</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {item.members} ({item.share}%)
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
                  <div
                    className="h-full rounded-full bg-indigo-600 dark:bg-indigo-500"
                    style={{ width: `${item.share}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}