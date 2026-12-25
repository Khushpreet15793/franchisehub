import { createContext,useCallback,useContext,useEffect,useState} from 'react';
import { apiRequest } from '../../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check whether a user already has an authenticated session.
    const fetchAuthenticatedUser = useCallback(async () => {
        try {
            const result = await apiRequest('/user');

            setUser(result.user);
        } catch (error) {
            setUser(null);
        } finally {
            setLoading(false);
        }
    }, []);

    async function acceptInvitation(invitationData) {
        const result = await apiRequest('/invitations/accept', {
            method: 'POST',
            body: JSON.stringify(invitationData),
        });

        setUser(result.user);

        return result.user;
    }

    useEffect(() => {
        fetchAuthenticatedUser();
    }, [fetchAuthenticatedUser]);

    // Authenticate admin or franchise owner.
    async function login(credentials) {
        const result = await apiRequest('/login', {
            method: 'POST',
            body: JSON.stringify(credentials),
        });

        setUser(result.user);

        return result.user;
    }

    // End the authenticated session.
    async function logout() {
        await apiRequest('/logout', {
            method: 'POST',
        });

        setUser(null);
    }

    const value = {
        user,
        loading,
        isAuthenticated: Boolean(user),
        login,
        logout,
        acceptInvitation,
        refreshUser: fetchAuthenticatedUser,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

// Custom hook to access authentication anywhere in the application.
export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth must be used inside AuthProvider.');
    }

    return context;
}
