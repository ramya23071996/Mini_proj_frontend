import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  // Dummy user for example: role can be 'trainee' or 'trainer'
  const [user, setUser] = useState({ id: 'user1', name: 'John', role: 'trainee' });

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
