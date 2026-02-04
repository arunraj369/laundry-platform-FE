"use client";

import { MapPin, Clock, Mail, Phone, Facebook, Twitter, Instagram, Menu, X, User } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { apiFetch } from '../lib/api';
import '../styles/header.css';

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const pathname = usePathname();

    useEffect(() => {
        const checkAuth = async () => {
            try {
                // Endpoint is /users/me assuming API_URL is .../api
                const data = await apiFetch('/users/me');
                setUser(data);
            } catch (error) {
                setUser(null);
            } finally {
                setLoading(false);
            }
        };
        checkAuth();
    }, [pathname]);

    return (
        <header className="header">
            <div className="top-bar">
                <div className="container top-bar-content">
                    <div className="top-bar-info">
                        <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="top-bar-item">
                            <MapPin size={14} /> <span>Salem, Tamil Nadu</span>
                        </a>
                        <div className="top-bar-item">
                            <Clock size={14} /> <span>8:00 AM - 8:00 PM</span>
                        </div>
                    </div>

                    <div className="top-bar-socials top-bar-item">
                        <div className="top-bar-info">
                            <a href="mailto:info@laundry.com" className="top-bar-item">
                                <Mail size={14} /> <span>info@laundry.com</span>
                            </a>
                            <a href="tel:+919876543210" className="top-bar-item">
                                <Phone size={14} /> <span>+91 98765 43210</span>
                            </a>
                        </div>
                        <Facebook size={14} />
                        <Twitter size={14} />
                        <Instagram size={14} />
                    </div>
                </div>
            </div>

            <div className="main-header">
                <div className="container main-header-content">
                    <Link href="/" className="logo">
                        LAUNDRY<span>CO</span>
                    </Link>

                    <nav className="nav">
                        <Link href="/" className="nav-link">Home</Link>
                        <Link href="/services" className="nav-link">Services</Link>
                        <Link href="/pricing" className="nav-link">Pricing</Link>
                        <Link href="/faq" className="nav-link">FAQ</Link>
                        <Link href="/contact" className="nav-link">Contact</Link>
                    </nav>

                    <div className="auth-buttons">
                        {loading ? (
                            <div style={{ width: '80px' }}></div>
                        ) : user ? (
                            <Link href="/account/profile" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <User size={18} /> My Account
                            </Link>
                        ) : (
                            <>
                                <Link href="/login" className="nav-link">Login</Link>
                                <Link href="/signup" className="btn btn-outline">Sign Up</Link>
                            </>
                        )}
                        <Link href="/book" className="btn btn-primary">Schedule Pickup</Link>

                        <button className="hamburger" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Placeholder */}
            {mobileMenuOpen && (
                <div className="mobile-menu" style={{
                    position: 'absolute', top: '100%', left: 0, width: '100%',
                    backgroundColor: 'white', padding: '20px', display: 'flex',
                    flexDirection: 'column', gap: '15px', borderTop: '1px solid #eee'
                }}>
                    <Link href="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
                    <Link href="/services" onClick={() => setMobileMenuOpen(false)}>Services</Link>
                    <Link href="/pricing" onClick={() => setMobileMenuOpen(false)}>Pricing</Link>
                    <Link href="/faq" onClick={() => setMobileMenuOpen(false)}>FAQ</Link>
                    <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
                    {user ? (
                        <Link href="/account/profile" onClick={() => setMobileMenuOpen(false)}>My Account</Link>
                    ) : (
                        <>
                            <Link href="/login" onClick={() => setMobileMenuOpen(false)}>Login</Link>
                            <Link href="/signup" onClick={() => setMobileMenuOpen(false)}>Sign Up</Link>
                        </>
                    )}
                    <Link href="/book" className="btn btn-primary" style={{ textAlign: 'center' }} onClick={() => setMobileMenuOpen(false)}>Schedule Pickup</Link>
                </div>
            )}
        </header>
    );
}
