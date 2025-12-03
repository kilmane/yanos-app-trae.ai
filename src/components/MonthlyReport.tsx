import { useMemo } from 'react';
import { useStore } from '@/stores/landlordStore';

export function MonthlyReport() {
  const { tenants, payments } = useStore();

  const summary = useMemo(() => {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    const monthlyPayments = payments.filter(p => {
      const d = new Date(p.dueDate);
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    });
    const expected = tenants.filter(t => t.status === 'active').reduce((s, t) => s + t.monthlyRent, 0);
    const collected = monthlyPayments.filter(p => p.status === 'paid').reduce((s, p) => s + p.amount, 0);
    const overdue = monthlyPayments.filter(p => p.status === 'overdue').reduce((s, p) => s + p.amount, 0);
    const rate = expected > 0 ? Math.round((collected / expected) * 100) : 0;
    return { expected, collected, overdue, rate, count: monthlyPayments.length };
  }, [tenants, payments]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-gray-50 rounded">
          <div className="text-xs text-gray-500">Expected</div>
          <div className="text-lg font-semibold">${summary.expected.toLocaleString()}</div>
        </div>
        <div className="p-4 bg-gray-50 rounded">
          <div className="text-xs text-gray-500">Collected</div>
          <div className="text-lg font-semibold">${summary.collected.toLocaleString()}</div>
        </div>
        <div className="p-4 bg-gray-50 rounded">
          <div className="text-xs text-gray-500">Overdue</div>
          <div className="text-lg font-semibold">${summary.overdue.toLocaleString()}</div>
        </div>
        <div className="p-4 bg-gray-50 rounded">
          <div className="text-xs text-gray-500">Collection Rate</div>
          <div className="text-lg font-semibold">{summary.rate}%</div>
        </div>
      </div>
      <div className="text-sm text-gray-600">{summary.count} payments tracked this month</div>
    </div>
  );
}
