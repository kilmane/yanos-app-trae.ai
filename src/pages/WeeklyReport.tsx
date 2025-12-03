import { useMemo } from 'react';
import { useStore } from '@/stores/landlordStore';

function previousSunday(base: Date) {
  const d = new Date(base);
  d.setHours(0, 0, 0, 0);
  const day = d.getDay();
  d.setDate(d.getDate() - day);
  return d;
}

export function WeeklyReport() {
  const { tenants } = useStore();

  const data = useMemo(() => {
    const today = new Date();
    const sun = previousSunday(today);
    const weekStart = new Date(sun);
    weekStart.setDate(sun.getDate() + 1); // Monday
    const weekEnd = new Date(sun);
    weekEnd.setDate(sun.getDate() + 7); // Sunday following

    const windowDates: Date[] = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(weekStart);
      d.setDate(weekStart.getDate() + i);
      windowDates.push(d);
    }

    const matches = tenants.filter((t) => {
      // Payment due day-of-month falls within any date in the window
      return windowDates.some((d) => d.getDate() === t.paymentDueDate && t.status === 'active');
    }).map((t) => {
      const due = windowDates.find((d) => d.getDate() === t.paymentDueDate);
      return { tenant: t, dueDate: due ? due.toISOString() : null };
    });

    return { sun, weekStart, weekEnd, matches };
  }, [tenants]);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold">Weekly Payment Report</h2>
        <p className="text-sm text-gray-600 mt-1">
          Baseline Sunday: {data.sun.toDateString()} • Week: {data.weekStart.toDateString()} → {data.weekEnd.toDateString()}
        </p>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-4">Tenants due this week</h3>
        {data.matches.length === 0 && (
          <div className="text-sm text-gray-500">No tenants due in the upcoming week.</div>
        )}
        <div className="space-y-3">
          {data.matches.map(({ tenant, dueDate }) => (
            <div key={tenant.id} className="flex justify-between items-center p-3 border rounded">
              <div>
                <div className="font-medium text-gray-900">{tenant.name}</div>
                <div className="text-xs text-gray-500">{tenant.propertyAddress}</div>
              </div>
              <div className="text-sm text-gray-700">
                Due: {dueDate ? new Date(dueDate).toLocaleDateString() : `Day ${tenant.paymentDueDate}`}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
