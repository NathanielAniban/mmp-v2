import { CheckCircle2, Clock, Flame, TrendingUp } from 'lucide-react';

const LOGS = [
  { id: '1', date: 'Dec 30, 2026', checkIn: '6:12 PM', checkOut: '7:40 PM', activity: 'Open Gym', duration: '1h 28m' },
  { id: '2', date: 'Dec 29, 2026', checkIn: '5:55 PM', checkOut: '6:50 PM', activity: 'HIIT Conditioning', duration: '55m' },
  { id: '3', date: 'Dec 27, 2026', checkIn: '9:10 AM', checkOut: '10:35 AM', activity: 'Strength & Mobility', duration: '1h 25m' },
  { id: '4', date: 'Dec 26, 2026', checkIn: '7:05 PM', checkOut: '8:10 PM', activity: 'Boxing Fundamentals', duration: '1h 05m' },
  { id: '5', date: 'Dec 24, 2026', checkIn: '8:30 AM', checkOut: '9:45 AM', activity: 'Open Gym', duration: '1h 15m' },
];

export default function MemberAttendance() {
  return (
    <div className="space-y-6">
      {/* Summary Row */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <TrendingUp className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            Total Check-Ins (Dec)
          </div>
          <p className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">14</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <Clock className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            Avg. Session Time
          </div>
          <p className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">1h 14m</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <Flame className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            Active Streak
          </div>
          <p className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">5 days</p>
        </div>
      </div>

      {/* Attendance Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
        <div className="border-b border-gray-200 px-5 py-4 dark:border-gray-800">
          <h3 className="text-base font-semibold text-gray-900 dark:text-white">
            Check-In History
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-gray-200 bg-gray-50 text-xs uppercase text-gray-500 dark:border-gray-800 dark:bg-gray-950/60 dark:text-gray-400">
              <tr>
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 font-medium">Activity</th>
                <th className="px-5 py-3 font-medium">Check-In</th>
                <th className="px-5 py-3 font-medium">Check-Out</th>
                <th className="px-5 py-3 font-medium">Duration</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {LOGS.map((log) => (
                <tr key={log.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                  <td className="whitespace-nowrap px-5 py-3.5 font-medium text-gray-900 dark:text-white">
                    {log.date}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-gray-600 dark:text-gray-300">
                    {log.activity}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-gray-600 dark:text-gray-400">
                    {log.checkIn}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-gray-600 dark:text-gray-400">
                    {log.checkOut}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-gray-600 dark:text-gray-400">
                    {log.duration}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Completed
                    </span>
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