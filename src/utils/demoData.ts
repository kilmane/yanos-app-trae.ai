import { Tenant, Payment, User, Property, Room } from '@/types';

export const demoUser: User = {
  id: 'demo-user',
  email: 'demo@landlord.app',
  name: 'Demo Landlord',
  role: 'landlord',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
};

export const demoTenants: Tenant[] = [
  {
    id: 't1',
    name: 'Alice Johnson',
    email: 'alice@example.com',
    phone: '555-0101',
    propertyAddress: '12 Oak Street Apt 3B',
    propertyId: 'p1',
    roomId: 'r1',
    monthlyRent: 1200,
    leaseStartDate: '2025-01-01',
    leaseEndDate: '2025-12-31',
    paymentDueDate: 1,
    securityDeposit: 1200,
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 't2',
    name: 'Bob Smith',
    email: 'bob@example.com',
    phone: '555-0102',
    propertyAddress: '44 Maple Ave Unit 2',
    propertyId: 'p2',
    roomId: 'r3',
    monthlyRent: 1500,
    leaseStartDate: '2025-02-01',
    leaseEndDate: '2026-01-31',
    paymentDueDate: 5,
    securityDeposit: 1500,
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

export const demoProperties: Property[] = [
  { id: 'p1', name: 'Oak Street Apartments', address: '12 Oak Street', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'p2', name: 'Maple Residences', address: '44 Maple Ave', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
];

export const demoRooms: Room[] = [
  { id: 'r1', propertyId: 'p1', name: 'Unit 3B', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'r2', propertyId: 'p1', name: 'Unit 4A', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'r3', propertyId: 'p2', name: 'Unit 2', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
];

export const demoPayments: Payment[] = [
  {
    id: 'p1',
    tenantId: 't1',
    amount: 1200,
    dueDate: new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString(),
    paidDate: new Date().toISOString(),
    status: 'paid',
    paymentMethod: 'online',
    notes: 'Auto-pay',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'p2',
    tenantId: 't2',
    amount: 1500,
    dueDate: new Date(new Date().getFullYear(), new Date().getMonth(), 5).toISOString(),
    status: 'overdue',
    paymentMethod: 'bank_transfer',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];
