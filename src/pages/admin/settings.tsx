import { useState, type FormEvent } from 'react';
import { Save } from 'lucide-react';
import { BRAND } from '../../config/brands';

export default function AdminSettings() {
  const [settings, setSettings] = useState({
    organizationName: `${BRAND.shortName}`,
    supportEmail: 'support@example.com',
    bookingWindowDays: 7,
    requireAdminApproval: true,
    allowWaitlist: true,
    maintenanceMode: false,
  });
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl space-y-6">
      <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <h2 className="text-base font-semibold text-gray-900 dark:text-white">
          Organization Settings
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Organization Name
            </label>
            <input
              type="text"
              value={settings.organizationName}
              onChange={(e) => setSettings({ ...settings, organizationName: e.target.value })}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Support Email
            </label>
            <input
              type="email"
              value={settings.supportEmail}
              onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Class Booking Window (days)
            </label>
            <input
              type="number"
              min={1}
              max={60}
              value={settings.bookingWindowDays}
              onChange={(e) =>
                setSettings({ ...settings, bookingWindowDays: Number(e.target.value) || 1 })
              }
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-950 dark:text-white"
            />
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <h2 className="text-base font-semibold text-gray-900 dark:text-white">
          Access & Operations
        </h2>
        <div className="mt-4 divide-y divide-gray-200 dark:divide-gray-800">
          {(
            [
              {
                key: 'requireAdminApproval',
                title: 'Require admin approval for new accounts',
                desc: 'New registrations stay pending until an admin verifies them.',
              },
              {
                key: 'allowWaitlist',
                title: 'Enable class waitlists',
                desc: 'Allow members to join a waitlist automatically when a session fills.',
              },
              {
                key: 'maintenanceMode',
                title: 'Maintenance mode',
                desc: 'Restrict public check-ins and bookings while deploying updates.',
              },
            ] as const
          ).map((row) => (
            <label
              key={row.key}
              className="flex cursor-pointer items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
            >
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{row.title}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{row.desc}</p>
              </div>
              <input
                type="checkbox"
                checked={settings[row.key]}
                onChange={(e) => setSettings({ ...settings, [row.key]: e.target.checked })}
                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
            </label>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          <Save className="h-4 w-4" />
          Save Settings
        </button>
        {saved && (
          <span className="text-sm text-emerald-600 dark:text-emerald-400">
            Settings saved.
          </span>
        )}
      </div>
    </form>
  );
}