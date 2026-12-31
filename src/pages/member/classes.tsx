import { useState } from 'react';
import { Calendar, Clock, MapPin, Users } from 'lucide-react';

interface ClassSession {
  id: string;
  name: string;
  category: string;
  coach: string;
  date: string;
  time: string;
  room: string;
  spotsLeft: number;
  capacity: number;
  booked: boolean;
}

const INITIAL_CLASSES: ClassSession[] = [
  {
    id: '1',
    name: 'HIIT Conditioning',
    category: 'Cardio',
    coach: 'Coach Marco',
    date: 'Thu, Dec 31',
    time: '6:00 PM – 6:45 PM',
    room: 'Studio A',
    spotsLeft: 4,
    capacity: 20,
    booked: true,
  },
  {
    id: '2',
    name: 'Strength & Mobility',
    category: 'Strength',
    coach: 'Coach Dana',
    date: 'Fri, Jan 1',
    time: '7:30 AM – 8:30 AM',
    room: 'Main Floor',
    spotsLeft: 9,
    capacity: 16,
    booked: true,
  },
  {
    id: '3',
    name: 'Boxing Fundamentals',
    category: 'Combat',
    coach: 'Coach Leo',
    date: 'Sat, Jan 2',
    time: '10:00 AM – 11:00 AM',
    room: 'Ring Area',
    spotsLeft: 2,
    capacity: 12,
    booked: true,
  },
  {
    id: '4',
    name: 'Core & Recovery Yoga',
    category: 'Recovery',
    coach: 'Coach Maya',
    date: 'Sun, Jan 3',
    time: '9:00 AM – 10:00 AM',
    room: 'Studio B',
    spotsLeft: 7,
    capacity: 15,
    booked: false,
  },
];

const CATEGORIES = ['All', 'Cardio', 'Strength', 'Combat', 'Recovery'];

export default function MemberClasses() {
  const [classes, setClasses] = useState(INITIAL_CLASSES);
  const [filter, setFilter] = useState('All');

  const toggleBooking = (id: string) => {
    setClasses((prev) =>
      prev.map((cls) =>
        cls.id === id
          ? {
              ...cls,
              booked: !cls.booked,
              spotsLeft: cls.booked ? cls.spotsLeft + 1 : Math.max(0, cls.spotsLeft - 1),
            }
          : cls
      )
    );
  };

  const visible =
    filter === 'All' ? classes : classes.filter((c) => c.category === filter);

  return (
    <div className="space-y-6">
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setFilter(category)}
            className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
              filter === category
                ? 'bg-indigo-600 text-white'
                : 'border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Class Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {visible.map((cls) => (
          <div
            key={cls.id}
            className="flex flex-col justify-between rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-block rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                    {cls.category}
                  </span>
                  <h3 className="mt-2 text-base font-semibold text-gray-900 dark:text-white">
                    {cls.name}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{cls.coach}</p>
                </div>
                {cls.booked && (
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
                    Booked
                  </span>
                )}
              </div>

              <div className="mt-4 space-y-1.5 text-xs text-gray-600 dark:text-gray-400">
                <p className="flex items-center gap-2">
                  <Calendar className="h-3.5 w-3.5" /> {cls.date}
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5" /> {cls.time}
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5" /> {cls.room}
                </p>
                <p className="flex items-center gap-2">
                  <Users className="h-3.5 w-3.5" /> {cls.spotsLeft} of {cls.capacity} spots left
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => toggleBooking(cls.id)}
              className={`mt-5 w-full rounded-lg py-2 text-sm font-medium transition-colors ${
                cls.booked
                  ? 'border border-gray-200 text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700'
              }`}
            >
              {cls.booked ? 'Cancel Booking' : 'Reserve Spot'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}