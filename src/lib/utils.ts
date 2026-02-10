import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

export function formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-AU', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    });
}

export function formatTime(timeString?: string): string {
    if (!timeString) return 'Time TBA';
    return timeString;
}

export function getStatusColor(status: string): string {
    switch (status) {
        case 'new':
            return 'bg-green-500/10 text-green-700 border-green-500/20';
        case 'updated':
            return 'bg-blue-500/10 text-blue-700 border-blue-500/20';
        case 'inactive':
            return 'bg-gray-500/10 text-gray-700 border-gray-500/20';
        case 'imported':
            return 'bg-purple-500/10 text-purple-700 border-purple-500/20';
        default:
            return 'bg-gray-500/10 text-gray-700 border-gray-500/20';
    }
}

export function truncateText(text: string, maxLength: number): string {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + '...';
}