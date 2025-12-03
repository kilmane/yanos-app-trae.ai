import { useState } from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '@/utils/firebase';
import { useStore } from '@/stores/landlordStore';
import { TenantList } from '@/components/TenantList';
import { PaymentTracker } from '@/components/PaymentTracker';
import { MonthlyReport } from '@/components/MonthlyReport';
import { DashboardStats } from '@/components/DashboardStats';
import { TenantForm } from '@/components/TenantForm';
import { Properties } from '@/pages/Properties';
import { WeeklyReport } from '@/pages/WeeklyReport';
import { toast } from 'sonner';

export function Dashboard() {
  const { user, setUser } = useStore();
  const [activeTab, setActiveTab] = useState('overview');
  const [showTenantForm, setShowTenantForm] = useState(false);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      toast.success('Logged out successfully');
    } catch (error: any) {
      toast.error('Logout failed');
    }
  };

  const tabs = [
    { id: 'overview', name: 'Overview' },
    { id: 'properties', name: 'Properties' },
    { id: 'tenants', name: 'Tenants' },
    { id: 'payments', name: 'Payments' },
    { id: 'weekly', name: 'Weekly Report' },
    { id: 'reports', name: 'Reports' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">Landlord Assistant</h1>
              <span className="ml-4 text-sm text-gray-500">Welcome, {user?.name}</span>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowTenantForm(true)}
                className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700"
              >
                Add Tenant
              </button>
              <button
                onClick={handleLogout}
                className="text-gray-500 hover:text-gray-700"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="mb-8">
          <nav className="flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary-100 text-primary-700'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <DashboardStats />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg shadow">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Payments</h3>
                  <PaymentTracker limit={5} />
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Active Tenants</h3>
                  <TenantList limit={3} />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'tenants' && (
            <div className="bg-white rounded-lg shadow">
              <div className="p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Tenant Management</h2>
                <TenantList />
              </div>
            </div>
          )}

          {activeTab === 'properties' && (
            <div className="bg-white rounded-lg shadow">
              <div className="p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Properties</h2>
                <Properties />
              </div>
            </div>
          )}

          {activeTab === 'payments' && (
            <div className="bg-white rounded-lg shadow">
              <div className="p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Payment Tracking</h2>
                <PaymentTracker />
              </div>
            </div>
          )}

          {activeTab === 'weekly' && (
            <div className="bg-white rounded-lg shadow">
              <div className="p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Upcoming Week Dues</h2>
                <WeeklyReport />
              </div>
            </div>
          )}

          {activeTab === 'reports' && (
            <div className="bg-white rounded-lg shadow">
              <div className="p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Monthly Reports</h2>
                <MonthlyReport />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tenant Form Modal */}
      {showTenantForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <TenantForm onClose={() => setShowTenantForm(false)} />
          </div>
        </div>
      )}
    </div>
  );
}
