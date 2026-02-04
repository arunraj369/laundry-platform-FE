"use client";

import { Accordion, TextInput, Textarea } from '@mantine/core';
import '../styles/forms.css';

const faqs = [
    {
        question: 'Where is your service available?',
        answer: 'We currently provide services throughout Salem city and its immediate suburbs. We are rapidly expanding to other areas in Tamil Nadu.'
    },
    {
        question: 'How do you handle delicate fabrics?',
        answer: 'Our experts inspect every garment before processing. Delicate fabrics are treated with specialized detergents and gentle cleaning cycles or dry cleaned as per the care label.'
    },
    {
        question: 'Do I need to separate my laundry?',
        answer: 'No, you don’t need to worry about that. Our team will sort your clothes by color and fabric type before washing.'
    },
    {
        question: 'What happens if I’m not home during pickup or delivery?',
        answer: 'You can leave your laundry in a designated safe spot and let us know. For deliveries, we can reschedule or leave it with a neighbor as per your instructions.'
    },
    {
        question: 'Are there any items you don’t wash?',
        answer: 'We currently do not process large carpets or extremely heavy industrial fabrics. Please contact us if you have something specific in mind.'
    }
];

export default function FAQContent() {
    return (
        <div className="section">
            <div className="container">
                <div className="section-header">
                    <h1 className="section-title">Help & Support</h1>
                    <p className="section-subtitle">Everything you need to know about our service.</p>
                </div>

                <div style={{ maxWidth: '800px', margin: '0 auto 80px' }}>
                    <Accordion variant="separated">
                        {faqs.map((faq, index) => (
                            <Accordion.Item key={index} value={`item-${index}`} style={{ marginBottom: '15px' }}>
                                <Accordion.Control style={{ fontWeight: 600, fontSize: '1.1rem' }}>{faq.question}</Accordion.Control>
                                <Accordion.Panel>{faq.answer}</Accordion.Panel>
                            </Accordion.Item>
                        ))}
                    </Accordion>
                </div>

                <div className="form-container" style={{ maxWidth: '600px', margin: '0 auto' }}>
                    <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Still have questions?</h2>
                    <form className="auth-form">
                        <div className="form-group">
                            <TextInput label="Name" placeholder="Your full name" required />
                        </div>
                        <div className="form-group">
                            <TextInput label="Email" placeholder="your@email.com" required />
                        </div>
                        <div className="form-group">
                            <Textarea label="Message" placeholder="How can we help you?" minRows={4} required />
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
                    </form>
                </div>
            </div>
        </div>
    );
}
