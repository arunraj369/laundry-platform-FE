"use strict";

import { Star } from 'lucide-react';

const testimonials = [
    {
        name: 'Anjali R.',
        text: 'Highly professional service! They handled my silk sarees with extreme care and delivered them perfectly pressed.',
        rating: 5
    },
    {
        name: 'Suresh Kumar',
        text: 'Great experience. The pickup and delivery were on time, and the quality of washing is much better than local shops.',
        rating: 5
    },
    {
        name: 'Priya M.',
        text: 'The most convenient laundry service in Salem. Affordable pricing and great customer support.',
        rating: 4
    }
];

export default function Testimonials() {
    return (
        <section className="section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Happy Customers</h2>
                    <p className="section-subtitle">Hear what our clients have to say about us.</p>
                </div>
                <div className="services-grid">
                    {testimonials.map((t, index) => (
                        <div key={index} className="testimonial-card">
                            <div style={{ display: 'flex', gap: '4px', marginBottom: '15px', color: '#fab005' }}>
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={16} fill={i < t.rating ? '#fab005' : 'none'} />
                                ))}
                            </div>
                            <p style={{ fontStyle: 'italic', marginBottom: '20px', color: 'var(--text)' }}>"{t.text}"</p>
                            <h4 style={{ fontWeight: 700 }}>- {t.name}</h4>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
