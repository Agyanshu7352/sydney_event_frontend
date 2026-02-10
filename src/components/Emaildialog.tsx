import { useState } from 'react';
import { Mail, Loader2 } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import type { Event } from '@/types';
import { emailApi } from '@/services/api';
import { toast } from 'sonner';

interface EmailDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    event: Event;
}

export function EmailDialog({ open, onOpenChange, event }: EmailDialogProps) {
    const [email, setEmail] = useState('');
    const [consent, setConsent] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!email || !consent) {
            toast.error('Please provide email and consent');
            return;
        }

        setLoading(true);

        try {
            await emailApi.subscribe({
                email,
                consent,
                eventId: event._id,
                eventTitle: event.title,
            });

            toast.success('Email saved! Redirecting to event...');

            // Wait a moment then redirect
            setTimeout(() => {
                window.open(event.source.url, '_blank');
                onOpenChange(false);
                setEmail('');
                setConsent(false);
            }, 1000);
        } catch (error) {
            toast.error('Failed to save email. Please try again.');
            console.error('Email subscription error:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Mail className="w-5 h-5 text-primary" />
                        Get Tickets for {event.title}
                    </DialogTitle>
                    <DialogDescription>
                        Enter your email to continue to the event ticketing page.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                            id="email"
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            disabled={loading}
                        />
                    </div>

                    <div className="flex items-start space-x-2">
                        <Checkbox
                            id="consent"
                            checked={consent}
                            onCheckedChange={(checked) => setConsent(checked as boolean)}
                            disabled={loading}
                        />
                        <label
                            htmlFor="consent"
                            className="text-sm leading-relaxed cursor-pointer select-none"
                        >
                            I agree to receive email updates about events and agree to the{' '}
                            <a href="#" className="text-primary hover:underline">
                                Privacy Policy
                            </a>
                        </label>
                    </div>

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                            disabled={loading}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            disabled={!email || !consent || loading}
                            className="bg-gradient-purple"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    Processing...
                                </>
                            ) : (
                                'Continue to Event'
                            )}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}