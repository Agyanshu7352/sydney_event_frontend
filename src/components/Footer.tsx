import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, Github, Twitter, Instagram, Heart } from 'lucide-react';

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-gray-900 text-white">
            {/* Main Footer Content */}
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Brand Section */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <div className="w-10 h-10 rounded-lg bg-gradient-purple flex items-center justify-center">
                                <MapPin className="w-6 h-6 text-white" />
                            </div>
                            <div className="text-xl font-bold">
                                Sydney<span className="font-normal">Events</span>
                            </div>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Your ultimate guide to discovering the best events happening in Sydney.
                            From harbour-side concerts to hidden laneway festivals.
                        </p>
                        <div className="flex gap-3">
                            <a
                                href="https://twitter.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gradient-purple transition-all"
                            >
                                <Twitter className="w-4 h-4" />
                            </a>
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gradient-purple transition-all"
                            >
                                <Instagram className="w-4 h-4" />
                            </a>
                            <a
                                href="https://github.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gradient-purple transition-all"
                            >
                                <Github className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
                        <ul className="space-y-3">
                            <li>
                                <Link to="/" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    Browse Events
                                </Link>
                            </li>
                            <li>
                                <a href="#about" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    About Us
                                </a>
                            </li>
                            <li>
                                <Link to="/login" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    Admin Dashboard
                                </Link>
                            </li>
                            <li>
                                <a href="#faq" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    FAQ
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h4 className="font-semibold text-lg mb-4">Event Categories</h4>
                        <ul className="space-y-3">
                            <li>
                                <a href="#music" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    Music & Concerts
                                </a>
                            </li>
                            <li>
                                <a href="#arts" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    Arts & Culture
                                </a>
                            </li>
                            <li>
                                <a href="#food" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    Food & Drink
                                </a>
                            </li>
                            <li>
                                <a href="#sports" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    Sports & Fitness
                                </a>
                            </li>
                            <li>
                                <a href="#festivals" className="text-gray-400 hover:text-white transition-colors text-sm">
                                    Festivals
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="font-semibold text-lg mb-4">Contact Us</h4>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3 text-gray-400 text-sm">
                                <Mail className="w-5 h-5 mt-0.5 flex-shrink-0" />
                                <div>
                                    <div className="text-white font-medium mb-1">Email</div>
                                    <a href="mailto:hello@sydneyevents.com" className="hover:text-white transition-colors">
                                        hello@sydneyevents.com
                                    </a>
                                </div>
                            </li>
                            <li className="flex items-start gap-3 text-gray-400 text-sm">
                                <Phone className="w-5 h-5 mt-0.5 flex-shrink-0" />
                                <div>
                                    <div className="text-white font-medium mb-1">Phone</div>
                                    <a href="tel:+61234567890" className="hover:text-white transition-colors">
                                        +61 2 3******
                                    </a>
                                </div>
                            </li>
                            <li className="flex items-start gap-3 text-gray-400 text-sm">
                                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                                <div>
                                    <div className="text-white font-medium mb-1">Location</div>
                                    <span>Sydney, NSW, Australia</span>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-800">
                <div className="container mx-auto px-4 py-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-gray-400 text-sm text-center md:text-left">
                            &copy; {currentYear} Sydney Events. All rights reserved.
                        </p>
                        <div className="flex items-center gap-1 text-sm text-gray-400">
                            <span>Made with</span>
                            <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
                            <span>in Sydney</span>
                        </div>
                        <div className="flex gap-6 text-sm">
                            <a href="#privacy" className="text-gray-400 hover:text-white transition-colors">
                                Privacy Policy
                            </a>
                            <a href="#terms" className="text-gray-400 hover:text-white transition-colors">
                                Terms of Service
                            </a>
                            <a href="#cookies" className="text-gray-400 hover:text-white transition-colors">
                                Cookie Policy
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}