import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Mail, Lock, MapPin, Loader2, AlertCircle, User as UserIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/Authcontext';
import { authApi } from '@/services/api';
import { toast } from 'sonner';
import { z } from 'zod';

const emailSchema = z.string().email('Please enter a valid email address');
const passwordSchema = z.string().min(6, 'Password must be at least 6 characters');

export function LoginPage() {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const { user, login } = useAuth();

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [activeTab, setActiveTab] = useState<'signin' | 'signup'>('signin');

    // Check for OAuth error in URL
    useEffect(() => {
        if (searchParams.get('error') === 'auth_failed') {
            setError('Authentication failed. Please try again.');
            toast.error('Login failed. Please try again.');
            searchParams.delete('error');
            setSearchParams(searchParams, { replace: true });
        }
    }, [searchParams, setSearchParams]);

    // Redirect if already logged in
    useEffect(() => {
        if (user) {
            toast.success('Welcome back!');
            navigate('/');
        }
    }, [user, navigate]);

    const validateForm = () => {
        const emailResult = emailSchema.safeParse(email);
        if (!emailResult.success) {
            setError(emailResult.error.errors[0].message);
            return false;
        }

        const passwordResult = passwordSchema.safeParse(password);
        if (!passwordResult.success) {
            setError(passwordResult.error.errors[0].message);
            return false;
        }

        return true;
    };

    const handleEmailSignIn = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (!validateForm()) return;

        setIsLoading(true);
        try {
            const response = await authApi.login(email, password);
            if (response.success) {
                toast.success('Login successful!');
                // The auth context will automatically update via checkAuth
                window.location.href = '/';
            }
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || 'Failed to sign in';
            setError(errorMessage);
            toast.error(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    const handleEmailSignUp = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (!name.trim()) {
            setError('Please enter your name');
            return;
        }

        if (!validateForm()) return;

        setIsLoading(true);
        try {
            const response = await authApi.signup(email, password, name);
            if (response.success) {
                toast.success('Account created successfully!');
                // The auth context will automatically update via checkAuth
                window.location.href = '/';
            }
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || 'Failed to create account';
            setError(errorMessage);
            toast.error(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    const handleGoogleSignIn = async () => {
        setError(null);
        setIsLoading(true);
        try {
            login();
        } catch (err) {
            setError('Failed to sign in with Google');
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex">
            {/* Left side - Form */}
            <div className="flex-1 flex items-center justify-center p-8 bg-white">
                <div className="w-full max-w-md animate-fade-in">
                    {/* Logo */}
                    <a href="/" className="flex items-center gap-2 mb-8">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-purple">
                            <MapPin className="h-5 w-5 text-white" />
                        </div>
                        <span className="text-2xl font-bold">
                            Sydney<span className="text-primary">Events</span>
                        </span>
                    </a>

                    <h1 className="text-3xl font-bold mb-2">
                        Welcome back
                    </h1>
                    <p className="text-muted-foreground mb-8">
                        Sign in to access your dashboard and manage events.
                    </p>

                    {/* Error message */}
                    {error && (
                        <div className="flex items-center gap-2 p-3 mb-6 rounded-lg bg-red-50 text-red-600 text-sm animate-fade-in">
                            <AlertCircle className="h-4 w-4 flex-shrink-0" />
                            <p>{error}</p>
                        </div>
                    )}

                    {/* Google Sign In */}
                    <Button
                        onClick={handleGoogleSignIn}
                        disabled={isLoading}
                        variant="outline"
                        className="w-full h-12 mb-6 hover:bg-gray-50 transition-all"
                    >
                        {isLoading ? (
                            <Loader2 className="h-5 w-5 animate-spin" />
                        ) : (
                            <>
                                <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24">
                                    <path
                                        fill="#4285F4"
                                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                    />
                                    <path
                                        fill="#34A853"
                                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                    />
                                    <path
                                        fill="#FBBC05"
                                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                    />
                                    <path
                                        fill="#EA4335"
                                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                    />
                                </svg>
                                Continue with Google
                            </>
                        )}
                    </Button>

                    <div className="relative mb-6">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-200" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-white px-2 text-muted-foreground">
                                Or continue with email
                            </span>
                        </div>
                    </div>

                    {/* Tabs for Sign In / Sign Up */}
                    <div className="w-full">
                        <div className="grid grid-cols-2 mb-6 p-1 bg-gray-100 rounded-lg">
                            <button
                                onClick={() => setActiveTab('signin')}
                                className={`py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'signin'
                                    ? 'bg-white text-gray-900 shadow-sm'
                                    : 'text-gray-600 hover:text-gray-900'
                                    }`}
                            >
                                Sign In
                            </button>
                            <button
                                onClick={() => setActiveTab('signup')}
                                className={`py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'signup'
                                    ? 'bg-white text-gray-900 shadow-sm'
                                    : 'text-gray-600 hover:text-gray-900'
                                    }`}
                            >
                                Sign Up
                            </button>
                        </div>

                        {activeTab === 'signin' && (
                            <form onSubmit={handleEmailSignIn} className="space-y-4 animate-fade-in">
                                <div className="space-y-2">
                                    <Label htmlFor="email-signin">Email</Label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="email-signin"
                                            type="email"
                                            placeholder="you@example.com"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="pl-10"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="password-signin">Password</Label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="password-signin"
                                            type="password"
                                            placeholder="••••••••"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            className="pl-10"
                                            required
                                        />
                                    </div>
                                </div>

                                <Button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full h-12 bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 hover:from-violet-500 hover:via-purple-500 hover:to-indigo-500 text-white font-medium transition-all"
                                >
                                    {isLoading ? (
                                        <Loader2 className="h-5 w-5 animate-spin" />
                                    ) : (
                                        'Sign In'
                                    )}
                                </Button>
                            </form>
                        )}

                        {activeTab === 'signup' && (
                            <form onSubmit={handleEmailSignUp} className="space-y-4 animate-fade-in">
                                <div className="space-y-2">
                                    <Label htmlFor="name-signup">Name</Label>
                                    <div className="relative">
                                        <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="name-signup"
                                            type="text"
                                            placeholder="Enter your name"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            className="pl-10"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="email-signup">Email</Label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="email-signup"
                                            type="email"
                                            placeholder="you@example.com"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="pl-10"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="password-signup">Password</Label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="password-signup"
                                            type="password"
                                            placeholder="••••••••"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            className="pl-10"
                                            required
                                        />
                                    </div>
                                    <p className="text-xs text-muted-foreground">
                                        Must be at least 6 characters
                                    </p>
                                </div>

                                <Button
                                    type="submit"
                                    disabled={isLoading}
                                    className="w-full h-12 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:via-purple-500 hover:to-pink-500 text-white font-medium transition-all"
                                >
                                    {isLoading ? (
                                        <Loader2 className="h-5 w-5 animate-spin" />
                                    ) : (
                                        'Create Account'
                                    )}
                                </Button>
                            </form>
                        )}
                    </div>
                </div>
            </div>

            {/* Right side - Image */}
            <div className="hidden lg:flex flex-1 items-center justify-center bg-gradient-hero relative overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-30"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=1920&auto=format&fit=crop')" }}
                />
                <div className="relative z-10 max-w-md text-center text-white p-8">
                    <div className="animate-fade-in">
                        <h2 className="text-4xl font-bold mb-4">
                            Your Gateway to Sydney's Best Events
                        </h2>
                        <p className="text-lg text-white/80">
                            Discover concerts, festivals, art exhibitions, and more. All in one place.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
