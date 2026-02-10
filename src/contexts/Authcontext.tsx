import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { User, AuthContextType } from '@/types';
import { authApi } from '@/services/api';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        try {
            // Use the /auth/check endpoint to see if user is authenticated
            const response = await authApi.checkAuth();

            if (response.authenticated && response.user) {
                setUser(response.user);
            } else {
                setUser(null);
            }
        } catch (error) {
            console.error('Auth check failed:', error);
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    const login = () => {
        // Redirect to Google OAuth
        authApi.loginWithGoogle();
    };

    const logout = async () => {
        try {
            await authApi.logout();
            setUser(null);
            // Redirect to home page after logout
            window.location.href = '/';
        } catch (error) {
            console.error('Logout error:', error);
        }
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, logout }}>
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