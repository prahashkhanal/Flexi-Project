import { createContext, useContext } from 'react';

// Separate core context and hook into its own file so files that export
// React components (like AuthProvider) don't also export plain functions
// — this avoids the react-refresh lint rule about exporting non-components.
export const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);
