"use strict";

import { Shirt, Wind, Waves, Scissors } from 'lucide-react';

const services = [
    {
        title: 'Wash & Fold',
        description: 'Everyday wear cleaned, dried, and perfectly folded.',
        icon: <Waves size={32} />
    },
    {
        title: 'Dry Cleaning',
        description: 'Specialized care for your delicate and formal garments.',
        icon: <Shirt size={32} />
    },
    {
        title: 'Steam Press',
        description: 'Professional ironing for a crisp, wrinkle-free look.',
        icon: <Wind size={32} />
    },
    {
        title: 'Alterations',
        description: 'Ensure a perfect fit with our expert tailoring services.',
        icon: <Scissors size={32} />
    }
];

export default function ServicesSection() {
    return (
        <section className="section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Our Services</h2>
                    <p className="section-subtitle">Comprehensive care for all your laundry needs.</p>
                </div>
                <div className="services-grid">
                    {services.map((service, index) => (
                        <div key={index} className="service-card">
                            <div className="service-icon">
                                {service.icon}
                            </div>
                            <h3>{service.title}</h3>
                            <p>{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
