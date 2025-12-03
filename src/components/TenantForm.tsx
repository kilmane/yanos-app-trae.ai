import { useState } from 'react';
import { useStore } from '@/stores/landlordStore';
import { toast } from 'sonner';

interface TenantFormProps {
  onClose: () => void;
}

export function TenantForm({ onClose }: TenantFormProps) {
  const { addTenant } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [monthlyRent, setMonthlyRent] = useState(0);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const now = new Date().toISOString();
    const id = Math.random().toString(36).slice(2);
    addTenant({
      id,
      name,
      email,
      phone: '',
      propertyAddress: '',
      monthlyRent,
      leaseStartDate: now,
      leaseEndDate: now,
      paymentDueDate: 1,
      securityDeposit: 0,
      status: 'active',
      createdAt: now,
      updatedAt: now
    });
    toast.success('Tenant added');
    onClose();
  };

  return (
    <form onSubmit={submit} className="p-6 space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold">Add Tenant</h2>
        <button type="button" onClick={onClose} className="text-gray-500">Close</button>
      </div>
      <div className="space-y-2">
        <label className="text-sm text-gray-700">Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} className="w-full border rounded px-3 py-2" required />
      </div>
      <div className="space-y-2">
        <label className="text-sm text-gray-700">Email</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border rounded px-3 py-2" required />
      </div>
      <div className="space-y-2">
        <label className="text-sm text-gray-700">Monthly Rent</label>
        <input type="number" value={monthlyRent} onChange={(e) => setMonthlyRent(Number(e.target.value))} className="w-full border rounded px-3 py-2" />
      </div>
      <button type="submit" className="bg-primary-600 text-white px-4 py-2 rounded">Save</button>
    </form>
  );
}
