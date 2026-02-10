import { Calendar, MapPin, ExternalLink, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import type { Event } from '@/types';
import { formatDate, getStatusColor, truncateText } from '@/lib/utils';
import { useState } from 'react';
import { EmailDialog } from '@/components/Emaildialog';

interface EventCardProps {
    event: Event;
}

export function EventCard({ event }: EventCardProps) {
    const [emailDialogOpen, setEmailDialogOpen] = useState(false);

    // Format date from startDate
    const eventDate = event.startDate ? new Date(event.startDate) : null;
    const formattedDate = eventDate ? formatDate(eventDate.toISOString()) : 'Date TBA';
    const formattedTime = eventDate ? eventDate.toLocaleTimeString('en-AU', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    }) : '';

    return (
        <>
            <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 animate-fade-in">
                {/* Event Image */}
                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-purple-400 to-indigo-600">
                    {event.imageUrl ? (
                        <img
                            src={event.imageUrl}
                            alt={event.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-white text-6xl font-bold opacity-20">
                            {event.title.charAt(0)}
                        </div>
                    )}

                    {/* Status Badge */}
                    <div className="absolute top-3 right-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(event.status)}`}>
                            {event.status.toUpperCase()}
                        </span>
                    </div>
                </div>

                {/* Event Content */}
                <div className="p-5">
                    {/* Title */}
                    <h3 className="text-xl font-bold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                        {event.title}
                    </h3>

                    {/* Date & Time */}
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                        <Calendar className="w-4 h-4" />
                        <span>{formattedDate}</span>
                        {formattedTime && (
                            <>
                                <span>•</span>
                                <span>{formattedTime}</span>
                            </>
                        )}
                    </div>

                    {/* Venue */}
                    {event.venue?.name && (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                            <MapPin className="w-4 h-4" />
                            <span className="line-clamp-1">{event.venue.name}</span>
                        </div>
                    )}

                    {/* Description */}
                    {event.description && (
                        <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                            {truncateText(event.description, 150)}
                        </p>
                    )}

                    {/* Category Tag */}
                    {event.category && (
                        <div className="flex flex-wrap gap-2 mb-4">
                            <span className="inline-flex items-center gap-1 px-2 py-1 bg-purple-50 text-purple-700 rounded text-xs font-medium">
                                <Tag className="w-3 h-3" />
                                {event.category}
                            </span>
                        </div>
                    )}

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <ExternalLink className="w-3 h-3" />
                            <span>{event.source?.name || 'External'}</span>
                        </div>

                        <Button
                            onClick={() => setEmailDialogOpen(true)}
                            className="bg-gradient-purple hover:opacity-90 transition-opacity"
                        >
                            GET TICKETS
                        </Button>
                    </div>
                </div>
            </Card>

            <EmailDialog
                open={emailDialogOpen}
                onOpenChange={setEmailDialogOpen}
                event={event}
            />
        </>
    );
}