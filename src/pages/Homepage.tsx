import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Search, Calendar, TrendingUp, Sparkles, Filter } from 'lucide-react';
import { EventCard } from '@/components/Eventcard';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { eventsApi } from '@/services/api';
import { toast } from 'sonner';

export function HomePage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [searchParams, setSearchParams] = useSearchParams();

    // Show login success toast if redirected from OAuth
    useEffect(() => {
        if (searchParams.get('login') === 'success') {
            toast.success('Login successful! Welcome back.');
            // Clean up the URL
            searchParams.delete('login');
            setSearchParams(searchParams, { replace: true });
        }
    }, [searchParams, setSearchParams]);

    const { data: events, isLoading } = useQuery({
        queryKey: ['events', { city: 'Sydney' }],
        queryFn: () => eventsApi.getEvents({ city: 'Sydney' }),
    });

    // Filter events
    const filteredEvents = events?.filter((event) => {
        // Filter by status - exclude inactive
        if (event.status === 'inactive') return false;

        // Filter by search query
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            const matchesSearch =
                event.title.toLowerCase().includes(query) ||
                event.description?.toLowerCase().includes(query) ||
                event.venue?.name?.toLowerCase().includes(query) ||
                event.category?.toLowerCase().includes(query);
            if (!matchesSearch) return false;
        }

        // Filter by category
        if (selectedCategory) {
            if (event.category !== selectedCategory) return false;
        }

        return true;
    });

    // Get unique categories
    const allCategories = events
        ?.map((event) => event.category)
        .filter((cat, index, self): cat is string => !!cat && self.indexOf(cat) === index)
        .slice(0, 8) || [];

    const activeEvents = events?.filter((e) => e.status !== 'inactive') || [];
    const newEvents = events?.filter((e) => e.status === 'new') || [];
    const upcomingCount = filteredEvents?.length || 0;

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <section className="relative min-h-[700px] flex flex-col overflow-hidden">
                {/* Transparent Header */}
                <div className="absolute top-0 left-0 right-0">
                    <Header transparent />
                </div>

                {/* Background Image with Overlay */}
                <div className="absolute inset-0 bg-gradient-hero">
                    <div
                        className="absolute inset-0 bg-cover bg-center opacity-30"
                        style={{
                            backgroundImage: 'url(https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=2070)',
                        }}
                    />
                </div>

                {/* Hero Content */}
                <div className="relative z-10 container mx-auto px-4 text-center text-white flex-1 flex flex-col justify-center pt-16">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect mb-6 animate-fade-in mx-auto">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                        <span className="text-sm font-medium">Live from Sydney</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
                        Discover What's<br />Happening in Sydney
                    </h1>

                    <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
                        From harbour-side concerts to hidden laneway festivals — find your next unforgettable experience.
                    </p>

                    {/* Search Bar */}
                    <div className="max-w-2xl mx-auto w-full animate-fade-in" style={{ animationDelay: '0.3s' }}>
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <Input
                                type="text"
                                placeholder="Search events, venues, or artists..."
                                className="pl-12 h-14 text-lg bg-white/95 backdrop-blur-sm border-0 shadow-2xl"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto mt-12 animate-fade-in" style={{ animationDelay: '0.4s' }}>
                        <div className="text-center">
                            <div className="text-3xl md:text-4xl font-bold mb-2">{activeEvents.length}+</div>
                            <div className="text-sm md:text-base text-white/80">Events This Month</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl md:text-4xl font-bold mb-2">{newEvents.length}+</div>
                            <div className="text-sm md:text-base text-white/80">New Events</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl md:text-4xl font-bold mb-2">50+</div>
                            <div className="text-sm md:text-base text-white/80">Venues</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Category Filter Section */}
            {allCategories.length > 0 && (
                <section className="py-8 bg-white border-b">
                    <div className="container mx-auto px-4">
                        <div className="flex items-center gap-3 overflow-x-auto pb-2">
                            <div className="flex items-center gap-2 text-sm font-medium text-gray-700 whitespace-nowrap">
                                <Filter className="w-4 h-4" />
                                <span>Categories:</span>
                            </div>
                            <button
                                onClick={() => setSelectedCategory(null)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${selectedCategory === null
                                    ? 'bg-gradient-purple text-white'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                            >
                                All Events
                            </button>
                            {allCategories.map((category) => (
                                <button
                                    key={category}
                                    onClick={() => setSelectedCategory(category)}
                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${selectedCategory === category
                                        ? 'bg-gradient-purple text-white'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Events Section */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
                        <div>
                            <h2 className="text-3xl font-bold mb-2 flex items-center gap-3">
                                {selectedCategory ? (
                                    <>
                                        <Sparkles className="w-8 h-8 text-primary" />
                                        {selectedCategory} Events
                                    </>
                                ) : (
                                    <>
                                        <TrendingUp className="w-8 h-8 text-primary" />
                                        Upcoming Events
                                    </>
                                )}
                            </h2>
                            <p className="text-muted-foreground">
                                {upcomingCount} {upcomingCount === 1 ? 'event' : 'events'} found in Sydney
                                {searchQuery && ` matching "${searchQuery}"`}
                                {selectedCategory && !searchQuery && ` in ${selectedCategory}`}
                            </p>
                        </div>

                        {(searchQuery || selectedCategory) && (
                            <Button
                                variant="outline"
                                onClick={() => {
                                    setSearchQuery('');
                                    setSelectedCategory(null);
                                }}
                                className="gap-2"
                            >
                                Clear Filters
                            </Button>
                        )}
                    </div>

                    {isLoading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {[...Array(6)].map((_, i) => (
                                <div key={i} className="h-[500px] bg-white rounded-lg animate-pulse" />
                            ))}
                        </div>
                    ) : filteredEvents && filteredEvents.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredEvents.map((event, index) => (
                                <div key={event._id} style={{ animationDelay: `${index * 0.05}s` }}>
                                    <EventCard event={event} />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-16 bg-white rounded-lg">
                            <Calendar className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                            <h3 className="text-xl font-semibold mb-2">No events found</h3>
                            <p className="text-muted-foreground mb-4">
                                {searchQuery || selectedCategory
                                    ? 'Try adjusting your filters or search query'
                                    : 'Check back later for new events'}
                            </p>
                            {(searchQuery || selectedCategory) && (
                                <Button
                                    onClick={() => {
                                        setSearchQuery('');
                                        setSelectedCategory(null);
                                    }}
                                    className="bg-gradient-purple"
                                >
                                    View All Events
                                </Button>
                            )}
                        </div>
                    )}
                </div>
            </section>

            {/* Footer */}
            <Footer />
        </div>
    );
}