import { Toaster } from 'sonner';
import { useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '@/utils/firebase';
import { useStore } from '@/stores/landlordStore';
import { Dashboard } from '@/pages/Dashboard';
import { Login } from '@/pages/Login';

function App() {
  const { user, setUser, setLoading } = useStore();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser: any) => {
      if (firebaseUser) {
        setUser({
          id: firebaseUser.uid,
          email: firebaseUser.email || '',
          name: firebaseUser.displayName || 'Landlord',
          role: 'landlord',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        });
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [setUser, setLoading]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Toaster position="top-right" />
      {user ? <Dashboard /> : <Login />}
    </div>
  );
}

export default App;
