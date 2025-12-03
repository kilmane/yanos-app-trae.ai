import { create } from 'zustand';
import { Tenant, Payment, User, Property, Room } from '@/types';

interface LandlordStore {
  user: User | null;
  tenants: Tenant[];
  payments: Payment[];
  properties: Property[];
  rooms: Room[];
  loading: boolean;
  error: string | null;
  
  setUser: (user: User | null) => void;
  setTenants: (tenants: Tenant[]) => void;
  setPayments: (payments: Payment[]) => void;
  setProperties: (properties: Property[]) => void;
  setRooms: (rooms: Room[]) => void;
  addTenant: (tenant: Tenant) => void;
  updateTenant: (id: string, tenant: Partial<Tenant>) => void;
  deleteTenant: (id: string) => void;
  addPayment: (payment: Payment) => void;
  updatePayment: (id: string, payment: Partial<Payment>) => void;
  addProperty: (property: Property) => void;
  updateProperty: (id: string, property: Partial<Property>) => void;
  deleteProperty: (id: string) => void;
  addRoom: (room: Room) => void;
  updateRoom: (id: string, room: Partial<Room>) => void;
  deleteRoom: (id: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useStore = create<LandlordStore>((set) => ({
  user: null,
  tenants: [],
  payments: [],
  properties: [],
  rooms: [],
  loading: false,
  error: null,
  
  setUser: (user) => set({ user }),
  setTenants: (tenants) => set({ tenants }),
  setPayments: (payments) => set({ payments }),
  setProperties: (properties) => set({ properties }),
  setRooms: (rooms) => set({ rooms }),
  addTenant: (tenant) => set((state) => ({ tenants: [...state.tenants, tenant] })),
  updateTenant: (id, tenant) => set((state) => ({
    tenants: state.tenants.map(t => t.id === id ? { ...t, ...tenant } : t)
  })),
  deleteTenant: (id) => set((state) => ({
    tenants: state.tenants.filter(t => t.id !== id)
  })),
  addPayment: (payment) => set((state) => ({ payments: [...state.payments, payment] })),
  updatePayment: (id, payment) => set((state) => ({
    payments: state.payments.map(p => p.id === id ? { ...p, ...payment } : p)
  })),
  addProperty: (property) => set((state) => ({ properties: [...state.properties, property] })),
  updateProperty: (id, property) => set((state) => ({
    properties: state.properties.map(pr => pr.id === id ? { ...pr, ...property } : pr)
  })),
  deleteProperty: (id) => set((state) => ({
    properties: state.properties.filter(pr => pr.id !== id),
    rooms: state.rooms.filter(r => r.propertyId !== id),
    tenants: state.tenants.map(t => t.propertyId === id ? { ...t, propertyId: undefined, roomId: undefined } : t)
  })),
  addRoom: (room) => set((state) => ({ rooms: [...state.rooms, room] })),
  updateRoom: (id, room) => set((state) => ({
    rooms: state.rooms.map(r => r.id === id ? { ...r, ...room } : r)
  })),
  deleteRoom: (id) => set((state) => ({
    rooms: state.rooms.filter(r => r.id !== id),
    tenants: state.tenants.map(t => t.roomId === id ? { ...t, roomId: undefined } : t)
  })),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error })
}));
