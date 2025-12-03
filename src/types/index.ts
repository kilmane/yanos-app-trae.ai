export interface Tenant {
  id: string;
  name: string;
  email: string;
  phone: string;
  propertyAddress: string;
  propertyId?: string;
  roomId?: string;
  monthlyRent: number;
  leaseStartDate: string;
  leaseEndDate: string;
  paymentDueDate: number; // Day of month (1-31)
  securityDeposit: number;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
}

export interface Payment {
  id: string;
  tenantId: string;
  amount: number;
  dueDate: string;
  paidDate?: string;
  status: 'pending' | 'paid' | 'overdue';
  paymentMethod?: 'cash' | 'check' | 'bank_transfer' | 'online';
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'landlord';
  createdAt: string;
  updatedAt: string;
}

export interface MonthlyReport {
  month: string;
  year: number;
  totalRentExpected: number;
  totalRentCollected: number;
  totalOverdue: number;
  paymentRate: number;
  activeTenants: number;
  payments: Payment[];
}

export interface Property {
  id: string;
  name: string;
  address: string;
  createdAt: string;
  updatedAt: string;
}

export interface Room {
  id: string;
  propertyId: string;
  name: string; // e.g., "Unit 3B" or "Room A"
  floor?: number;
  sizeSqFt?: number;
  createdAt: string;
  updatedAt: string;
}
