// Event interface matching backend Event model
export interface Event {
    _id: string;
    title: string;
    description?: string;

    // Date & Time
    startDate: string;
    endDate?: string;
    timezone?: string;

    // Location
    venue: {
        name?: string;
        address?: string;
        city: string;
        state?: string;
        country?: string;
        coordinates?: {
            lat: number;
            lng: number;
        };
    };

    // Categorization
    category?: string;
    tags?: string[];

    // Media
    imageUrl?: string;
    images?: string[];

    // Source Information
    source: {
        name: string;
        url: string;
        eventId?: string;
    };

    // Pricing
    price?: {
        min?: number;
        max?: number;
        currency?: string;
        isFree?: boolean;
    };

    // Status
    status: 'new' | 'updated' | 'inactive' | 'imported';

    // Scraping Metadata
    lastScraped?: string;
    firstScraped?: string;
    scrapedCount?: number;

    // Import Tracking
    imported?: {
        status: boolean;
        by?: string;
        at?: string;
        notes?: string;
    };

    // Engagement
    clickCount?: number;
    emailCaptureCount?: number;

    // Timestamps
    createdAt: string;
    updatedAt: string;
}

export interface EmailSubscription {
    email: string;
    consent: boolean;
    eventId: string;
    eventTitle?: string;
}

export interface DashboardFilters {
    city?: string;
    keyword?: string;
    dateRange?: {
        start: string;
        end: string;
    };
    status?: Event['status'][];
}

export interface User {
    id: string;
    email: string;
    name: string;
    picture?: string;
    role: 'user' | 'admin';
}

export interface AuthContextType {
    user: User | null;
    loading: boolean;
    login: () => void;
    logout: () => void;
    loginWithCredentials: (email: string, password: string) => Promise<{ success: boolean; message: string; user?: User }>;
    signupWithCredentials: (email: string, password: string, name: string) => Promise<{ success: boolean; message: string; user?: User }>;
}

export interface ImportEventPayload {
    eventId: string;
    importNotes?: string;
}