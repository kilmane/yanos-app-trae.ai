import { useState } from 'react';
import { useStore } from '@/stores/landlordStore';

export function Properties() {
  const { properties, rooms, addProperty, addRoom } = useStore();
  const [propName, setPropName] = useState('');
  const [propAddress, setPropAddress] = useState('');
  const [roomName, setRoomName] = useState('');
  const [roomPropertyId, setRoomPropertyId] = useState<string>('');

  const createProperty = (e: React.FormEvent) => {
    e.preventDefault();
    const now = new Date().toISOString();
    const id = Math.random().toString(36).slice(2);
    addProperty({ id, name: propName, address: propAddress, createdAt: now, updatedAt: now });
    setPropName('');
    setPropAddress('');
  };

  const createRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!roomPropertyId) return;
    const now = new Date().toISOString();
    const id = Math.random().toString(36).slice(2);
    addRoom({ id, propertyId: roomPropertyId, name: roomName, createdAt: now, updatedAt: now });
    setRoomName('');
  };

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Add Property</h2>
        <form onSubmit={createProperty} className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input className="border rounded px-3 py-2" placeholder="Name" value={propName} onChange={(e) => setPropName(e.target.value)} required />
          <input className="border rounded px-3 py-2" placeholder="Address" value={propAddress} onChange={(e) => setPropAddress(e.target.value)} required />
          <button className="bg-primary-600 text-white rounded px-4 py-2">Save</button>
        </form>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Add Room</h2>
        <form onSubmit={createRoom} className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <select className="border rounded px-3 py-2" value={roomPropertyId} onChange={(e) => setRoomPropertyId(e.target.value)} required>
            <option value="">Select Property</option>
            {properties.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
          <input className="border rounded px-3 py-2" placeholder="Room Name (e.g., Unit 3B)" value={roomName} onChange={(e) => setRoomName(e.target.value)} required />
          <button className="bg-primary-600 text-white rounded px-4 py-2">Save</button>
        </form>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Properties & Rooms</h2>
        <div className="space-y-6">
          {properties.length === 0 && (
            <div className="text-sm text-gray-500">No properties yet</div>
          )}
          {properties.map((p) => (
            <div key={p.id} className="border rounded p-4">
              <div className="flex justify-between items-center">
                <div>
                  <div className="font-semibold text-gray-900">{p.name}</div>
                  <div className="text-sm text-gray-600">{p.address}</div>
                </div>
              </div>
              <div className="mt-3">
                <div className="text-sm font-medium text-gray-700">Rooms</div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-2">
                  {rooms.filter(r => r.propertyId === p.id).map((r) => (
                    <div key={r.id} className="border rounded p-2 text-sm text-gray-800">{r.name}</div>
                  ))}
                  {rooms.filter(r => r.propertyId === p.id).length === 0 && (
                    <div className="text-xs text-gray-500">No rooms for this property</div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
