import { CreditCard, Download, CheckCircle2 } from 'lucide-react';

const INVOICES = [
  { id: 'INV-2026-12', date: 'Dec 12, 2026', plan: 'Pro Membership', amount: '₱1,999.00', status: 'Paid' },
  { id: 'INV-2026-11', date: 'Nov 12, 2026', plan: 'Pro Membership', amount: '₱1,999.00', status: 'Paid' },
  { id: 'INV-2026-10', date: 'Oct 12, 2026', plan: 'Pro Membership', amount: '₱1,999.00', status: 'Paid' },
];

export default function MemberBilling() {
  return (
    <div className="space-y-6">
      {/* Current Plan & Payment Method */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Current Plan</p>
              <h3 className="mt-1 text-xl font-bold text-gray-900 dark:text-white">
                Pro Membership
              </h3>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                ₱1,999.00 / month · Renews Jan 12, 2027
              </p>
            </div>
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
              Active
            </span>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              Change Plan
            </button>
            <button
              type="button"
              className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              Cancel Membership
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Payment Method</p>
          <div className="mt-3 flex items-center gap-3 rounded-lg border border-gray-200 p-4 dark:border-gray-800">
            <div className="rounded-lg bg-indigo-50 p-2.5 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
              <CreditCard className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                Visa ending in 4242
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Expires 08/2029</p>
            </div>
            <button
              type="button"
              className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
            >
              Update
            </button>
          </div>
        </div>
      </div>

      {/* Invoice History */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
        <div className="border-b border-gray-200 px-5 py-4 dark:border-gray-800">
          <h3 className="text-base font-semibold text-gray-900 dark:text-white">
            Billing History
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-gray-200 bg-gray-50 text-xs uppercase text-gray-500 dark:border-gray-800 dark:bg-gray-950/60 dark:text-gray-400">
              <tr>
                <th className="px-5 py-3 font-medium">Invoice</th>
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 font-medium">Plan</th>
                <th className="px-5 py-3 font-medium">Amount</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 text-right font-medium">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {INVOICES.map((inv) => (
                <tr key={inv.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                  <td className="whitespace-nowrap px-5 py-3.5 font-medium text-gray-900 dark:text-white">
                    {inv.id}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-gray-600 dark:text-gray-400">
                    {inv.date}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-gray-600 dark:text-gray-300">
                    {inv.plan}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 font-medium text-gray-900 dark:text-white">
                    {inv.amount}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {inv.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-right">
                    <button
                      type="button"
                      className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
                    >
                      <Download className="h-3.5 w-3.5" /> PDF
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}