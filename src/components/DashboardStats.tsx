import { useStore } from '@/stores/landlordStore';
import { useMemo } from 'react';

export function DashboardStats() {
  const { tenants, payments } = useStore();

  const stats = useMemo(() => {
    const activeTenants = tenants.filter(t => t.status === 'active').length;
    const totalMonthlyRent = tenants
      .filter(t => t.status === 'active')
      .reduce((sum, tenant) => sum + tenant.monthlyRent, 0);
    
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    const monthlyPayments = payments.filter(p => {
      const paymentDate = new Date(p.dueDate);
      return paymentDate.getMonth() === currentMonth && paymentDate.getFullYear() === currentYear;
    });

    const paidPayments = monthlyPayments.filter(p => p.status === 'paid');
    const overduePayments = monthlyPayments.filter(p => p.status === 'overdue');
    
    const totalCollected = paidPayments.reduce((sum, payment) => sum + payment.amount, 0);
    const collectionRate = totalMonthlyRent > 0 ? (totalCollected / totalMonthlyRent) * 100 : 0;

    return {
      activeTenants,
      totalMonthlyRent,
      totalCollected,
      overduePayments: overduePayments.length,
      collectionRate
    };
  }, [tenants, payments]);

  const statCards = [
    {
      title: 'Active Tenants',
      value: stats.activeTenants
    },
    {
      title: 'Monthly Rent',
      value: `$${stats.totalMonthlyRent.toLocaleString()}`
    },
    {
      title: 'Collected This Month',
      value: `$${stats.totalCollected.toLocaleString()}`
    },
    {
      title: 'Overdue Payments',
      value: stats.overduePayments
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {statCards.map((stat) => (
        <div key={stat.title} className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow">
          <div>
            <p className="text-sm font-medium text-gray-600">{stat.title}</p>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
