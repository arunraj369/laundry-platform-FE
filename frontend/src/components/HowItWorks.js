"use strict";

import { Calendar, Truck, Sparkles, ShoppingBag } from 'lucide-react';

const steps = [
    {
        title: 'Schedule Pickup',
        description: 'Book a pickup online or via our app at your convenience.',
        icon: <ShoppingBag size={32} />
    },
    {
        title: 'We Wash & Care',
        description: 'Our experts treat your clothes with premium detergents and care.',
        icon: <Sparkles size={32} />
    },
    {
        title: 'We Deliver Fresh',
        description: 'Your clean clothes are delivered back to you, ready to wear.',
        icon: <Truck size={32} />
    }
];

export default function HowItWorks() {
    return (
        <section className="section" style={{ backgroundColor: 'var(--gray-0)' }}>
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">How It Works</h2>
                    <p className="section-subtitle">Simple, easy, and convenient steps to fresh clothes.</p>
                </div>
                <div className="how-it-works-grid">
                    {steps.map((step, index) => (
                        <div key={index} className="step-card">
                            <div className="step-number">{index + 1}</div>
                            <h3>{step.title}</h3>
                            <p>{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
