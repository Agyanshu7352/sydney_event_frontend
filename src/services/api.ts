import axios from 'axios';
import type { Event, EmailSubscription, ImportEventPayload, DashboardFilters, User } from '@/types';

// Backend base URL (without /api suffix)
const BACKEND_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// API instance for /api/* routes (events, dashboard, etc.)
const api = axios.create({
    baseURL: `${BACKEND_URL}/api`,
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true, // Required for session cookies
});

// Auth instance for /api/auth/* routes
const authInstance = axios.create({
    baseURL: `${BACKEND_URL}/api/auth`,
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true, // Required for session cookies
});

// Response types for backend API
interface ApiResponse<T> {
    success: boolean;
    data: T;
    message?: string;
    pagination?: {
        total: number;
        page: number;
        limit: number;
        pages: number;
    };
}

interface AuthCheckResponse {
    success: boolean;
    authenticated: boolean;
    user?: User;
}

// Events API
export const eventsApi = {
    // Get all events with optional filters
    getEvents: async (filters?: DashboardFilters): Promise<Event[]> => {
        const params = new URLSearchParams();

        if (filters?.city) params.append('city', filters.city);
        if (filters?.keyword) params.append('search', filters.keyword);
        if (filters?.status && filters.status.length > 0) {
            filters.status.forEach(s => params.append('status', s));
        }
        if (filters?.dateRange?.start) params.append('dateFrom', filters.dateRange.start);
        if (filters?.dateRange?.end) params.append('dateTo', filters.dateRange.end);

        const { data } = await api.get<ApiResponse<Event[]>>(`/events?${params.toString()}`);
        return data.data; // Extract events array from response
    },

    // Get single event
    getEvent: async (id: string): Promise<Event> => {
        const { data } = await api.get<ApiResponse<Event>>(`/events/${id}`);
        return data.data;
    },

    // Get featured events
    getFeaturedEvents: async (): Promise<Event[]> => {
        const { data } = await api.get<ApiResponse<Event[]>>('/events/featured');
        return data.data;
    },

    // Get categories
    getCategories: async (): Promise<string[]> => {
        const { data } = await api.get<ApiResponse<string[]>>('/events/categories');
        return data.data;
    },
};

// Dashboard API (Admin only)
export const dashboardApi = {
    // Get dashboard events with advanced filters
    getEvents: async (filters?: DashboardFilters): Promise<Event[]> => {
        const params = new URLSearchParams();

        if (filters?.city) params.append('city', filters.city);
        if (filters?.keyword) params.append('search', filters.keyword);
        if (filters?.status && filters.status.length > 0) {
            filters.status.forEach(s => params.append('status', s));
        }
        if (filters?.dateRange?.start) params.append('dateFrom', filters.dateRange.start);
        if (filters?.dateRange?.end) params.append('dateTo', filters.dateRange.end);

        const { data } = await api.get<ApiResponse<Event[]>>(`/dashboard/events?${params.toString()}`);
        return data.data;
    },

    // Get dashboard stats
    getStats: async () => {
        const { data } = await api.get<ApiResponse<any>>('/dashboard/stats');
        return data.data;
    },

    // Import event to platform
    importEvent: async (payload: ImportEventPayload): Promise<Event> => {
        const { data } = await api.post<ApiResponse<Event>>(`/dashboard/events/${payload.eventId}/import`, {
            notes: payload.importNotes,
        });
        return data.data;
    },
};

// Email subscriptions API
export const emailApi = {
    subscribe: async (subscription: EmailSubscription): Promise<{ redirectUrl: string }> => {
        const { data } = await api.post<ApiResponse<never> & { redirectUrl: string }>('/events/email-capture', {
            email: subscription.email,
            consent: subscription.consent,
            eventId: subscription.eventId,
        });
        return { redirectUrl: data.redirectUrl };
    },
};

// Auth API - integrates with backend /auth/* routes
export const authApi = {
    // Check if user is authenticated
    checkAuth: async (): Promise<AuthCheckResponse> => {
        try {
            const { data } = await authInstance.get<AuthCheckResponse>('/check');
            return data;
        } catch {
            return { success: false, authenticated: false };
        }
    },

    // Get current user (protected route)
    getCurrentUser: async () => {
        const { data } = await authInstance.get<{ success: boolean; user: AuthCheckResponse['user'] }>('/me');
        return data;
    },

    signup: async (email: string, password: string, name: string) => {
        const { data } = await authInstance.post<{ success: boolean; message: string; user: User }>('/signup', {
            email,
            password,
            name,
        });
        return data;
    },

    login: async (email: string, password: string) => {
        const { data } = await authInstance.post<{ success: boolean; message: string; user: User }>('/login', {
            email,
            password,
        });
        return data;
    },

    // Redirect to Google OAuth login
    loginWithGoogle: () => {
        window.location.href = `${BACKEND_URL}/api/auth/google`;
    },

    // Logout user
    logout: async () => {
        const { data } = await authInstance.post<{ success: boolean; message: string }>('/logout');
        return data;
    },
};

export default api;