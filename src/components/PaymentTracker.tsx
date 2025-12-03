import { useStore } from '@/stores/landlordStore';

interface PaymentTrackerProps {
  limit?: number;
}

export function PaymentTracker({ limit }: PaymentTrackerProps) {
  const { payments, tenants } = useStore();
  const items = typeof limit === 'number' ? payments.slice(0, limit) : payments;

  const tenantName = (tenantId: string) => tenants.find(t => t.id === tenantId)?.name || 'Unknown';

  return (
    <div className="space-y-3">
      {items.length === 0 && (
        <div className="text-sm text-gray-500">No payments yet</div>
      )}
      {items.map((p) => (
        <div key={p.id} className="grid grid-cols-2 md:grid-cols-4 gap-2 p-3 border rounded items-center">
          <div className="text-sm text-gray-900">{tenantName(p.tenantId)}</div>
          <div className="text-sm text-gray-700">${p.amount.toLocaleString()}</div>
          <div className="text-xs text-gray-500">Due {new Date(p.dueDate).toLocaleDateString()}</div>
          <div className={`text-xs ${p.status === 'paid' ? 'text-green-600' : p.status === 'overdue' ? 'text-red-600' : 'text-yellow-600'}`}>{p.status}</div>
        </div>
      ))}
    </div>
  );
}
