"use strict";

import { Shirt, Wind, Waves, Scissors, ShoppingCart, Loader } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
    title: 'Our Laundry Services | LaundryCo Salem',
    description: 'Explore our wide range of services including Wash & Fold, Dry Cleaning, Steam Press, and more in Salem, Tamil Nadu.',
};

const services = [
    {
        title: 'Wash & Fold',
        description: 'Perfect for your everyday clothes. We wash, dry, and fold them so they’re ready to put away.',
        icon: <Waves size={48} />,
        price: 'From ₹40/kg'
    },
    {
        title: 'Dry Cleaning',
        description: 'A delicate cleaning process for suits, dresses, and other special garments that shouldn’t be washed.',
        icon: <Shirt size={48} />,
        price: 'From ₹150/piece'
    },
    {
        title: 'Steam Press',
        description: 'Professional ironing using steam to remove even the toughest wrinkles from your garments.',
        icon: <Wind size={48} />,
        price: 'From ₹20/piece'
    },
    {
        title: 'Curtain Cleaning',
        description: 'Removing dust and allergens from your curtains with our specialized deep cleaning process.',
        icon: <Loader size={48} />,
        price: 'From ₹200/pair'
    },
    {
        title: 'Shoe Cleaning',
        description: 'Revive your favorite pair of sneakers or formal shoes with our expert cleaning and polishing.',
        icon: <ShoppingCart size={48} />,
        price: 'From ₹250/pair'
    },
    {
        title: 'Minor Alterations',
        description: 'From buttons to hems, we make sure your clothes fit you perfectly.',
        icon: <Scissors size={48} />,
        price: 'Varies'
    }
];

export default function ServicesPage() {
    return (
        <div className="section">
            <div className="container">
                <div className="section-header">
                    <h1 className="section-title">Our Services</h1>
                    <p className="section-subtitle">High-quality cleaning solutions for everything you wear.</p>
                </div>

                <div className="services-grid">
                    {services.map((service, index) => (
                        <div key={index} className="service-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                            <div>
                                <div className="service-icon">{service.icon}</div>
                                <h3>{service.title}</h3>
                                <p style={{ marginBottom: '20px' }}>{service.description}</p>
                            </div>
                            <div>
                                <p style={{ fontWeight: 700, color: 'var(--primary)', marginBottom: '15px' }}>{service.price}</p>
                                <Link href="/book" className="btn btn-primary" style={{ width: '100%', textAlign: 'center' }}>Book Now</Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
