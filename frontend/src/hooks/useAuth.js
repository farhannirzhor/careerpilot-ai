import { useAuthContext } from '../context/AuthContext';

/**
 * Convenience hook for accessing auth state and actions.
 */
const useAuth = () => {
  return useAuthContext();
};

export default useAuth;
