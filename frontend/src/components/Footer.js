"use strict";

import Link from 'next/link';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import '../styles/footer.css';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-col">
                        <Link href="/" className="logo" style={{ color: 'white' }}>
                            LAUNDRY<span>CO</span>
                        </Link>
                        <p className="footer-text">
                            Professional laundry and dry cleaning services delivered to your doorstep. We care for your clothes as much as you do.
                        </p>
                        <div className="top-bar-socials" style={{ display: 'flex', gap: '15px' }}>
                            <Facebook size={20} />
                            <Twitter size={20} />
                            <Instagram size={20} />
                        </div>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-heading">Quick Links</h4>
                        <ul className="footer-links">
                            <li><Link href="/">Home</Link></li>
                            <li><Link href="/services">Services</Link></li>
                            <li><Link href="/pricing">Pricing</Link></li>
                            <li><Link href="/faq">FAQ</Link></li>
                            <li><Link href="/contact">Contact</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-heading">Services</h4>
                        <ul className="footer-links">
                            <li><Link href="/services">Wash & Fold</Link></li>
                            <li><Link href="/services">Dry Cleaning</Link></li>
                            <li><Link href="/services">Steam Press</Link></li>
                            <li><Link href="/services">Shoe Cleaning</Link></li>
                            <li><Link href="/services">Curtain Wash</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4 className="footer-heading">Contact Us</h4>
                        <ul className="footer-links">
                            <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                <MapPin size={18} /> <span>Salem, Tamil Nadu</span>
                            </li>
                            <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                <Phone size={18} /> <span>+91 98765 43210</span>
                            </li>
                            <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                <Mail size={18} /> <span>info@laundry.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} LaundryCo. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
