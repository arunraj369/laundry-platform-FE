"use strict";

import { Check } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
    title: 'Laundry Pricing & Packages | Affordable Rates in Salem',
    description: 'Check out our transparent pricing for item-wise laundry and monthly subscription packages in Salem. No hidden costs.',
};

const items = [
    { name: 'Shirt (Wash & Iron)', price: '₹40' },
    { name: 'T-Shirt (Wash & Iron)', price: '₹30' },
    { name: 'Trousers/Jeans', price: '₹50' },
    { name: 'Saree (Plain)', price: '₹120' },
    { name: 'Suit (2 Piece Dry Clean)', price: '₹350' },
    { name: 'Blanket (Double)', price: '₹250' },
];

const packages = [
    {
        name: 'Basic Plan',
        price: '₹1499',
        period: '/month',
        features: ['20 KG Laundry', 'Free Pickup & Delivery', '48 Hours Turnaround', 'Steam Ironing Included'],
        popular: false
    },
    {
        name: 'Standard Plan',
        price: '₹2499',
        period: '/month',
        features: ['40 KG Laundry', 'Free Pickup & Delivery', '24 Hours Turnaround', 'Steam Ironing Included', '2 Dry Clean Items Free'],
        popular: true
    },
    {
        name: 'Premium Plan',
        price: '₹4499',
        period: '/month',
        features: ['80 KG Laundry', 'Priority Pickup & Delivery', 'Same Day Delivery', 'Steam Ironing Included', '5 Dry Clean Items Free'],
        popular: false
    }
];

export default function PricingPage() {
    return (
        <div className="section">
            <div className="container">
                <div className="section-header">
                    <h1 className="section-title">Transparent Pricing</h1>
                    <p className="section-subtitle">Quality service at prices that won't break the bank.</p>
                </div>

                <h2 style={{ textAlign: 'center', marginBottom: '40px' }}>Itemised Pricing</h2>
                <div style={{ maxWidth: '800px', margin: '0 auto 80px', background: 'var(--white)', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)', padding: '20px' }}>
                    {items.map((item, index) => (
                        <div key={index} style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 0', borderBottom: index === items.length - 1 ? 'none' : '1px solid var(--gray-2)' }}>
                            <span style={{ fontWeight: 500 }}>{item.name}</span>
                            <span style={{ fontWeight: 700, color: 'var(--primary)' }}>{item.price}</span>
                        </div>
                    ))}
                </div>

                <h2 style={{ textAlign: 'center', marginBottom: '40px' }}>Monthly Packages</h2>
                <div className="services-grid">
                    {packages.map((pkg, index) => (
                        <div key={index} className={`service-card ${pkg.popular ? 'popular' : ''}`} style={{
                            position: 'relative',
                            border: pkg.popular ? '2px solid var(--primary)' : 'none',
                            transform: pkg.popular ? 'scale(1.05)' : 'scale(1)'
                        }}>
                            {pkg.popular && <span style={{ position: 'absolute', top: '-15px', left: '50%', transform: 'translateX(-50%)', background: 'var(--primary)', color: 'white', padding: '5px 15px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 700 }}>MOST POPULAR</span>}
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '10px' }}>{pkg.name}</h3>
                            <div style={{ marginBottom: '25px' }}>
                                <span style={{ fontSize: '2.5rem', fontWeight: 800 }}>{pkg.price}</span>
                                <span style={{ color: 'var(--text-dimmed)' }}>{pkg.period}</span>
                            </div>
                            <ul style={{ textAlign: 'left', marginBottom: '30px' }}>
                                {pkg.features.map((feature, i) => (
                                    <li key={i} style={{ marginBottom: '10px', display: 'flex', gap: '10px', alignItems: 'center' }}>
                                        <Check size={18} color="var(--primary)" /> <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                            <Link href="/book" className={`btn ${pkg.popular ? 'btn-primary' : 'btn-outline'}`} style={{ width: '100%', textAlign: 'center' }}>Choose Plan</Link>
                        </div>
                    ))}
                </div>

                <div style={{ textAlign: 'center', marginTop: '60px', color: 'var(--text-dimmed)' }}>
                    <p>Note: COD available for all orders. Pickup & delivery included in all plans.</p>
                </div>
            </div>
        </div>
    );
}
