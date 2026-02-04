"use client";

import { Accordion } from '@mantine/core';
import Link from 'next/link';

const faqs = [
    {
        question: 'How do I schedule a pickup?',
        answer: 'You can schedule a pickup through our website by clicking the "Schedule Pickup" button, or by calling our customer service.'
    },
    {
        question: 'What is the turnaround time?',
        answer: 'Our standard turnaround time is 24-48 hours. We also offer express service for same-day or next-day delivery.'
    },
    {
        question: 'What happens if a garment is damaged?',
        answer: 'We take utmost care of your clothes. In the rare event of damage, we have a compensation policy in place.'
    }
];

export default function FAQPreview() {
    return (
        <section className="section" style={{ backgroundColor: 'var(--gray-0)' }}>
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Frequently Asked Questions</h2>
                    <p className="section-subtitle">Find quick answers to common queries.</p>
                </div>
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <Accordion defaultValue="item-0">
                        {faqs.map((faq, index) => (
                            <Accordion.Item key={index} value={`item-${index}`}>
                                <Accordion.Control style={{ fontWeight: 600, fontSize: '1.1rem' }}>{faq.question}</Accordion.Control>
                                <Accordion.Panel>{faq.answer}</Accordion.Panel>
                            </Accordion.Item>
                        ))}
                    </Accordion>
                    <div style={{ textAlign: 'center', marginTop: '40px' }}>
                        <Link href="/faq" className="btn btn-outline">View All FAQs</Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
