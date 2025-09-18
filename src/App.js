import { useAuth, AuthProvider } from './context/AuthContext';
import TraineeDashboard from './pages/TraineeDashboard';
import TrainerDashboard from './pages/TrainerDashboard';

function App() {
  const { user } = useAuth();

  return user.role === 'trainee' ? <TraineeDashboard /> : <TrainerDashboard />;
}

export default function WrappedApp() {
  return (
    <AuthProvider>
      <App />
    </AuthProvider>
  );
}
