import { useStore } from '@/stores/landlordStore';

interface TenantListProps {
  limit?: number;
}

export function TenantList({ limit }: TenantListProps) {
  const { tenants } = useStore();
  const items = typeof limit === 'number' ? tenants.slice(0, limit) : tenants;

  return (
    <div className="space-y-3">
      {items.length === 0 && (
        <div className="text-sm text-gray-500">No tenants yet</div>
      )}
      {items.map((t) => (
        <div key={t.id} className="flex justify-between items-center p-3 border rounded">
          <div>
            <div className="font-medium text-gray-900">{t.name}</div>
            <div className="text-xs text-gray-500">{t.email}</div>
          </div>
          <div className="text-sm text-gray-700">${t.monthlyRent.toLocaleString()}</div>
        </div>
      ))}
    </div>
  );
}
