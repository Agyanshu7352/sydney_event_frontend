import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react';
import type { User, AuthContextType } from '@/types';
import { authApi } from '@/services/api';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USER_STORAGE_KEY = 'sydney_events_user';

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(() => {
        // Initialize from localStorage immediately (no flash of logged-out state)
        try {
            const stored = localStorage.getItem(USER_STORAGE_KEY);
            return stored ? JSON.parse(stored) : null;
        } catch {
            return null;
        }
    });
    const [loading, setLoading] = useState(true);

    // Persist user to localStorage whenever it changes
    const setUserAndPersist = useCallback((newUser: User | null) => {
        setUser(newUser);
        if (newUser) {
            localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(newUser));
        } else {
            localStorage.removeItem(USER_STORAGE_KEY);
        }
    }, []);


    useEffect(() => {
        // Check for Google OAuth callback (?login=success)
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get('login') === 'success') {
            // Google OAuth just completed - server has a session
            // Clean the URL first
            window.history.replaceState({}, '', window.location.pathname);
            // Force a fresh auth check from server (session should be valid here since same redirect)
            checkAuthFromServer();
        } else {
            checkAuth();
        }
    }, []);

    // Called specifically after Google OAuth when we know server has a valid session
    const checkAuthFromServer = async () => {
        try {
            const response = await authApi.checkAuth();
            if (response.authenticated && response.user) {
                setUserAndPersist(response.user);
            }
        } catch (error) {
            console.error('Auth check after Google login failed:', error);
        } finally {
            setLoading(false);
        }
    };

    const checkAuth = async () => {
        try {
            // Try server-side session check first
            const response = await authApi.checkAuth();

            if (response.authenticated && response.user) {
                setUserAndPersist(response.user);
            } else {
                // Server says not authenticated - but keep localStorage user
                // until explicit logout (handles cross-origin cookie issues)
                // Only clear if we don't have a stored user at all
                const stored = localStorage.getItem(USER_STORAGE_KEY);
                if (!stored) {
                    setUserAndPersist(null);
                }
            }
        } catch (error) {
            console.error('Auth check failed:', error);
            // Don't clear user on network errors - keep localStorage state
        } finally {
            setLoading(false);
        }
    };

    const loginWithCredentials = async (email: string, password: string) => {
        const response = await authApi.login(email, password);
        if (response.success && response.user) {
            setUserAndPersist(response.user);
        }
        return response;
    };

    const signupWithCredentials = async (email: string, password: string, name: string) => {
        const response = await authApi.signup(email, password, name);
        if (response.success && response.user) {
            setUserAndPersist(response.user);
        }
        return response;
    };

    const login = () => {
        // Redirect to Google OAuth
        authApi.loginWithGoogle();
    };

    const logout = async () => {
        try {
            await authApi.logout();
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            // Always clear local state regardless of API result
            setUserAndPersist(null);
            window.location.href = '/';
        }
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, logout, loginWithCredentials, signupWithCredentials }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}