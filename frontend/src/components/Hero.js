"use strict";

import Link from 'next/link';

export default function Hero() {
    return (
        <section className="hero">
            <div className="container">
                <div className="hero-content">
                    <h1 className="hero-title">Fresh Clothes, Delivered to Your Door.</h1>
                    <p className="hero-subtitle">
                        Experience the best laundry and dry cleaning service in Salem. We pick up, clean, and deliver in as little as 24 hours.
                    </p>
                    <div className="hero-actions">
                        <Link href="/book" className="btn btn-primary">Schedule Pickup</Link>
                        <Link href="/pricing" className="btn btn-outline">View Pricing</Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
