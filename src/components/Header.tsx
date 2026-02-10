import { Link } from 'react-router-dom';
import { MapPin, LogIn, ChevronDown, User, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/Authcontext';
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';

interface HeaderProps {
    transparent?: boolean;
}

export function Header({ transparent = false }: HeaderProps) {
    const { user, logout } = useAuth();

    return (
        <header
            className={`sticky top-0 z-50 transition-all ${transparent
                    ? 'bg-transparent'
                    : 'bg-white/95 backdrop-blur-sm border-b border-gray-200'
                }`}
        >
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-10 h-10 rounded-lg bg-gradient-purple flex items-center justify-center">
                            <MapPin className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <div
                                className={`text-xl font-bold ${transparent ? 'text-white' : 'text-gradient'
                                    }`}
                            >
                                Sydney<span className="font-normal">Events</span>
                            </div>
                        </div>
                    </Link>

                    {/* Navigation */}
                    <nav className="hidden md:flex items-center gap-6">
                        <Link
                            to="/"
                            className={`text-sm font-medium transition-colors hover:text-primary ${transparent ? 'text-white/90 hover:text-white' : 'text-gray-600'
                                }`}
                        >
                            Events
                        </Link>
                        <a
                            href="#about"
                            className={`text-sm font-medium transition-colors hover:text-primary ${transparent ? 'text-white/90 hover:text-white' : 'text-gray-600'
                                }`}
                        >
                            About
                        </a>
                        <a
                            href="#contact"
                            className={`text-sm font-medium transition-colors hover:text-primary ${transparent ? 'text-white/90 hover:text-white' : 'text-gray-600'
                                }`}
                        >
                            Contact
                        </a>
                    </nav>

                    {/* Auth Buttons */}
                    <div className="flex items-center gap-3">
                        {user ? (
                            <DropdownMenu>
                                <DropdownMenuTrigger
                                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all hover:scale-105 ${transparent
                                            ? 'bg-white/10 hover:bg-white/20 backdrop-blur-sm'
                                            : 'bg-gray-100 hover:bg-gray-200'
                                        }`}
                                >
                                    {user.picture ? (
                                        <img
                                            src={user.picture}
                                            alt={user.name}
                                            className="w-8 h-8 rounded-full ring-2 ring-white/20"
                                        />
                                    ) : (
                                        <div
                                            className={`w-8 h-8 rounded-full flex items-center justify-center ${transparent ? 'bg-white/20' : 'bg-gradient-purple'
                                                }`}
                                        >
                                            <User className="w-4 h-4 text-white" />
                                        </div>
                                    )}
                                    <span
                                        className={`text-sm font-medium ${transparent ? 'text-white' : 'text-gray-700'
                                            }`}
                                    >
                                        {user.name?.split(' ')[0]}
                                    </span>
                                    <ChevronDown
                                        className={`w-4 h-4 ${transparent ? 'text-white/70' : 'text-gray-500'
                                            }`}
                                    />
                                </DropdownMenuTrigger>

                                <DropdownMenuContent align="right" className="w-64">
                                    {/* User Info Section */}
                                    <div className="px-4 py-3 border-b border-gray-100">
                                        <div className="flex items-center gap-3">
                                            {user.picture ? (
                                                <img
                                                    src={user.picture}
                                                    alt={user.name}
                                                    className="w-10 h-10 rounded-full"
                                                />
                                            ) : (
                                                <div className="w-10 h-10 rounded-full bg-gradient-purple flex items-center justify-center">
                                                    <User className="w-5 h-5 text-white" />
                                                </div>
                                            )}
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-semibold text-gray-900 truncate">
                                                    {user.name}
                                                </p>
                                                <p className="text-xs text-gray-500 truncate">
                                                    {user.email}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <DropdownMenuSeparator />

                                    {/* Dashboard Link */}
                                    <Link to="/dashboard">
                                        <DropdownMenuItem>
                                            <MapPin className="w-4 h-4 text-gray-500" />
                                            <span>Dashboard</span>
                                        </DropdownMenuItem>
                                    </Link>

                                    <DropdownMenuSeparator />

                                    {/* Logout Button */}
                                    <DropdownMenuItem
                                        onClick={logout}
                                        className="text-red-600 hover:bg-red-50 hover:text-red-700"
                                    >
                                        <LogOut className="w-4 h-4" />
                                        <span>Logout</span>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        ) : (
                            <Link to="/login">
                                <Button
                                    className={
                                        transparent
                                            ? 'bg-white/20 backdrop-blur-sm text-white border border-white/30 hover:bg-white/30 hover:scale-105 transition-all duration-300 shadow-lg shadow-white/10'
                                            : 'bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 text-white hover:from-violet-500 hover:via-purple-500 hover:to-indigo-500 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/25 transition-all duration-300'
                                    }
                                >
                                    <LogIn className="w-4 h-4 mr-2" />
                                    Admin Login
                                </Button>
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}