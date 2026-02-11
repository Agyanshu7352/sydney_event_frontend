import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
    Calendar,
    Search,
    Filter,
    X,
    MapPin,
    Tag,
    ExternalLink,
    CheckCircle2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Header } from '@/components/Header';
import { dashboardApi } from '@/services/api';
import type { Event, DashboardFilters } from '@/types';
import { formatDate, formatTime, getStatusColor } from '@/lib/utils';
import { toast } from 'sonner';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';

export function DashboardPage() {
    const queryClient = useQueryClient();

    const [filters, setFilters] = useState<DashboardFilters>({
        city: 'Sydney',
        keyword: '',
        status: [],
    });
    const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
    const [importDialogOpen, setImportDialogOpen] = useState(false);
    const [importNotes, setImportNotes] = useState('');
    const [eventToImport, setEventToImport] = useState<Event | null>(null);

    // Fetch events
    const { data: events, isLoading } = useQuery({
        queryKey: ['dashboard-events', filters],
        queryFn: () => dashboardApi.getEvents(filters),
    });

    // Import mutation
    const importMutation = useMutation({
        mutationFn: dashboardApi.importEvent,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['dashboard-events'] });
            toast.success('Event imported successfully!');
            setImportDialogOpen(false);
            setImportNotes('');
            setEventToImport(null);
        },
        onError: () => {
            toast.error('Failed to import event');
        },
    });

    const handleImportClick = (event: Event) => {
        setEventToImport(event);
        setImportDialogOpen(true);
    };

    const handleImportConfirm = () => {
        if (!eventToImport) return;
        importMutation.mutate({
            eventId: eventToImport._id,
            importNotes: importNotes || undefined,
        });
    };

    const toggleStatusFilter = (status: Event['status']) => {
        setFilters((prev) => {
            const currentStatuses = prev.status || [];
            const newStatuses = currentStatuses.includes(status)
                ? currentStatuses.filter((s) => s !== status)
                : [...currentStatuses, status];
            return { ...prev, status: newStatuses };
        });
    };

    const filteredEvents = events || [];
    const statusCounts = {
        new: filteredEvents.filter((e) => e.status === 'new').length,
        updated: filteredEvents.filter((e) => e.status === 'updated').length,
        inactive: filteredEvents.filter((e) => e.status === 'inactive').length,
        imported: filteredEvents.filter((e) => e.status === 'imported').length,
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <Header />

            <div className="container mx-auto px-4 py-8">
                {/* Page Title */}
                <div className="mb-6">
                    <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
                    <p className="text-muted-foreground">Manage and review scraped events</p>
                </div>

                <div className="flex gap-6">
                    {/* Main Content */}
                    <div className="flex-1">
                        {/* Filters & Search */}
                        <Card className="p-6 mb-6">
                            <div className="space-y-4">
                                {/* Search */}
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <Input
                                        placeholder="Search by title, venue, or description..."
                                        className="pl-10"
                                        value={filters.keyword}
                                        onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
                                    />
                                </div>

                                {/* Status Filters */}
                                <div className="flex flex-wrap gap-2">
                                    <span className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                        <Filter className="w-4 h-4" />
                                        Filter by status:
                                    </span>
                                    {(['new', 'updated', 'inactive', 'imported'] as const).map((status) => (
                                        <button
                                            key={status}
                                            onClick={() => toggleStatusFilter(status)}
                                            className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all ${filters.status?.includes(status)
                                                ? getStatusColor(status)
                                                : 'bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200'
                                                }`}
                                        >
                                            {status.toUpperCase()} ({statusCounts[status]})
                                        </button>
                                    ))}
                                    {filters.status && filters.status.length > 0 && (
                                        <button
                                            onClick={() => setFilters({ ...filters, status: [] })}
                                            className="px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700 border border-red-200 hover:bg-red-200"
                                        >
                                            Clear Filters
                                        </button>
                                    )}
                                </div>

                                {/* City Filter */}
                                <div className="flex items-center gap-2">
                                    <MapPin className="w-4 h-4 text-gray-400" />
                                    <select
                                        className="px-3 py-2 border rounded-md text-sm"
                                        value={filters.city}
                                        onChange={(e) => setFilters({ ...filters, city: e.target.value })}
                                    >
                                        <option value="Sydney">Sydney</option>
                                        <option value="Melbourne">Melbourne (Future)</option>
                                        <option value="Brisbane">Brisbane (Future)</option>
                                    </select>
                                </div>

                                {/* Date Range Filter */}
                                <div className="flex items-center gap-2 flex-wrap">
                                    <Calendar className="w-4 h-4 text-gray-400" />
                                    <span className="text-sm font-medium text-gray-700">Date Range:</span>
                                    <div className="flex items-center gap-2">
                                        <Input
                                            type="date"
                                            className="text-sm"
                                            value={filters.dateRange?.start || ''}
                                            onChange={(e) => setFilters({
                                                ...filters,
                                                dateRange: {
                                                    start: e.target.value,
                                                    end: filters.dateRange?.end || ''
                                                }
                                            })}
                                            placeholder="Start date"
                                        />
                                        <span className="text-gray-400">to</span>
                                        <Input
                                            type="date"
                                            className="text-sm"
                                            value={filters.dateRange?.end || ''}
                                            onChange={(e) => setFilters({
                                                ...filters,
                                                dateRange: {
                                                    start: filters.dateRange?.start || '',
                                                    end: e.target.value
                                                }
                                            })}
                                            placeholder="End date"
                                        />
                                        {(filters.dateRange?.start || filters.dateRange?.end) && (
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => setFilters({ ...filters, dateRange: undefined })}
                                                className="text-xs"
                                            >
                                                Clear Dates
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </Card>

                        {/* Stats Overview */}
                        <div className="grid grid-cols-4 gap-4 mb-6">
                            <Card className="p-4">
                                <div className="text-2xl font-bold text-green-600">{statusCounts.new}</div>
                                <div className="text-sm text-gray-600">New Events</div>
                            </Card>
                            <Card className="p-4">
                                <div className="text-2xl font-bold text-blue-600">{statusCounts.updated}</div>
                                <div className="text-sm text-gray-600">Updated</div>
                            </Card>
                            <Card className="p-4">
                                <div className="text-2xl font-bold text-purple-600">{statusCounts.imported}</div>
                                <div className="text-sm text-gray-600">Imported</div>
                            </Card>
                            <Card className="p-4">
                                <div className="text-2xl font-bold text-gray-600">{statusCounts.inactive}</div>
                                <div className="text-sm text-gray-600">Inactive</div>
                            </Card>
                        </div>

                        {/* Events Table */}
                        <Card className="overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-gray-50 border-b">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Event
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Date
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Venue
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Status
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Actions
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {isLoading ? (
                                            <tr>
                                                <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                                                    Loading events...
                                                </td>
                                            </tr>
                                        ) : filteredEvents.length === 0 ? (
                                            <tr>
                                                <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                                                    No events found
                                                </td>
                                            </tr>
                                        ) : (
                                            filteredEvents.map((event) => (
                                                <tr
                                                    key={event._id}
                                                    className="hover:bg-gray-50 cursor-pointer transition-colors"
                                                    onClick={() => setSelectedEvent(event)}
                                                >
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-3">
                                                            {event.imageUrl && (
                                                                <img
                                                                    src={event.imageUrl}
                                                                    alt={event.title}
                                                                    className="w-12 h-12 rounded object-cover"
                                                                />
                                                            )}
                                                            <div>
                                                                <div className="font-medium text-gray-900 line-clamp-1">
                                                                    {event.title}
                                                                </div>
                                                                <div className="text-sm text-gray-500">{event.source?.name}</div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <div className="text-sm text-gray-900">{formatDate(event.startDate)}</div>
                                                        <div className="text-sm text-gray-500">{formatTime(event.startDate)}</div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <div className="text-sm text-gray-900 line-clamp-1">
                                                            {event.venue?.name || 'N/A'}
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <span
                                                            className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(
                                                                event.status
                                                            )}`}
                                                        >
                                                            {event.status.toUpperCase()}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        {event.status !== 'imported' ? (
                                                            <Button
                                                                size="sm"
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    handleImportClick(event);
                                                                }}
                                                                className="bg-gradient-purple"
                                                            >
                                                                Import
                                                            </Button>
                                                        ) : (
                                                            <div className="flex items-center gap-1 text-green-600 text-sm">
                                                                <CheckCircle2 className="w-4 h-4" />
                                                                Imported
                                                            </div>
                                                        )}
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </Card>
                    </div>

                    {/* Preview Panel */}
                    {selectedEvent && (
                        <div className="w-96 sticky top-24 h-fit">
                            <Card className="p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-lg font-semibold">Event Details</h3>
                                    <button
                                        onClick={() => setSelectedEvent(null)}
                                        className="p-1 hover:bg-gray-100 rounded"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>

                                {selectedEvent.imageUrl && (
                                    <img
                                        src={selectedEvent.imageUrl}
                                        alt={selectedEvent.title}
                                        className="w-full h-48 object-cover rounded-lg mb-4"
                                    />
                                )}

                                <div className="space-y-4">
                                    <div>
                                        <h4 className="font-bold text-xl mb-2">{selectedEvent.title}</h4>
                                        <span
                                            className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(
                                                selectedEvent.status
                                            )}`}
                                        >
                                            {selectedEvent.status.toUpperCase()}
                                        </span>
                                    </div>

                                    <div className="space-y-2 text-sm">
                                        <div className="flex items-center gap-2 text-gray-600">
                                            <Calendar className="w-4 h-4" />
                                            <span>{formatDate(selectedEvent.startDate)}</span>
                                            <span>• {formatTime(selectedEvent.startDate)}</span>
                                        </div>

                                        {selectedEvent.venue?.name && (
                                            <div className="flex items-start gap-2 text-gray-600">
                                                <MapPin className="w-4 h-4 mt-0.5" />
                                                <div>
                                                    <div>{selectedEvent.venue.name}</div>
                                                    {selectedEvent.venue.address && (
                                                        <div className="text-xs text-gray-500">{selectedEvent.venue.address}</div>
                                                    )}
                                                </div>
                                            </div>
                                        )}

                                        {selectedEvent.category && (
                                            <div className="flex flex-wrap gap-2">
                                                <span className="inline-flex items-center gap-1 px-2 py-1 bg-purple-50 text-purple-700 rounded text-xs">
                                                    <Tag className="w-3 h-3" />
                                                    {selectedEvent.category}
                                                </span>
                                            </div>
                                        )}
                                    </div>

                                    {selectedEvent.description && (
                                        <div>
                                            <h5 className="font-semibold mb-2">Description</h5>
                                            <p className="text-sm text-gray-600">{selectedEvent.description}</p>
                                        </div>
                                    )}

                                    <div className="pt-4 border-t space-y-2">
                                        <div className="text-xs text-gray-500">
                                            Source: {selectedEvent.source?.name}
                                        </div>
                                        <div className="text-xs text-gray-500">
                                            Last scraped: {selectedEvent.lastScraped ? new Date(selectedEvent.lastScraped).toLocaleString() : 'N/A'}
                                        </div>
                                        {selectedEvent.imported?.at && (
                                            <div className="text-xs text-gray-500">
                                                Imported: {new Date(selectedEvent.imported.at).toLocaleString()}
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex gap-2 pt-4">
                                        <Button
                                            variant="outline"
                                            className="flex-1"
                                            onClick={() => window.open(selectedEvent.source?.url, '_blank')}
                                        >
                                            <ExternalLink className="w-4 h-4 mr-2" />
                                            View Original
                                        </Button>
                                        {selectedEvent.status !== 'imported' && (
                                            <Button
                                                className="flex-1 bg-gradient-purple"
                                                onClick={() => handleImportClick(selectedEvent)}
                                            >
                                                Import
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            </Card>
                        </div>
                    )}
                </div>
            </div>

            {/* Import Dialog */}
            <Dialog open={importDialogOpen} onOpenChange={setImportDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Import Event to Platform</DialogTitle>
                        <DialogDescription>
                            Import "{eventToImport?.title}" to your platform.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-4">
                        <div>
                            <Label htmlFor="notes">Import Notes (Optional)</Label>
                            <Input
                                id="notes"
                                placeholder="Add any notes about this import..."
                                value={importNotes}
                                onChange={(e) => setImportNotes(e.target.value)}
                            />
                        </div>
                    </div>

                    <DialogFooter>
                        <Button variant="outline" onClick={() => setImportDialogOpen(false)}>
                            Cancel
                        </Button>
                        <Button
                            onClick={handleImportConfirm}
                            disabled={importMutation.isPending}
                            className="bg-gradient-purple"
                        >
                            {importMutation.isPending ? 'Importing...' : 'Import Event'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}