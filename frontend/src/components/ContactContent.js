"use client";

import { TextInput, Textarea } from '@mantine/core';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import '../styles/forms.css';

export default function ContactContent() {
    return (
        <div className="section">
            <div className="container">
                <div className="section-header">
                    <h1 className="section-title">Get In Touch</h1>
                    <p className="section-subtitle">We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '60px', alignItems: 'start' }}>
                    <div>
                        <h2 style={{ marginBottom: '30px' }}>Contact Information</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
                            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                                <div className="service-icon" style={{ margin: 0, width: '48px', height: '48px' }}>
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h4 style={{ fontWeight: 700 }}>Our Address</h4>
                                    <p style={{ color: 'var(--text-dimmed)' }}>123 Laundry St, Salem, Tamil Nadu - 636001</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                                <div className="service-icon" style={{ margin: 0, width: '48px', height: '48px' }}>
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h4 style={{ fontWeight: 700 }}>Phone Number</h4>
                                    <p style={{ color: 'var(--text-dimmed)' }}>+91 98765 43210</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                                <div className="service-icon" style={{ margin: 0, width: '48px', height: '48px' }}>
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h4 style={{ fontWeight: 700 }}>Email Address</h4>
                                    <p style={{ color: 'var(--text-dimmed)' }}>support@laundryco.com</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                                <div className="service-icon" style={{ margin: 0, width: '48px', height: '48px' }}>
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <h4 style={{ fontWeight: 700 }}>Working Hours</h4>
                                    <p style={{ color: 'var(--text-dimmed)' }}>Mon - Sat: 8:00 AM - 8:00 PM</p>
                                </div>
                            </div>
                        </div>

                        <div style={{ marginTop: '40px', width: '100%', height: '250px', background: '#eee', borderRadius: 'var(--radius)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#666' }}>
                            Google Map Embed Placeholder
                        </div>
                    </div>

                    <div className="form-container">
                        <h2 style={{ marginBottom: '30px' }}>Send a Message</h2>
                        <form className="auth-form">
                            <div className="form-group">
                                <TextInput label="Full Name" placeholder="Enter your name" required />
                            </div>
                            <div className="form-group">
                                <TextInput label="Phone Number" placeholder="Enter your phone" required />
                            </div>
                            <div className="form-group">
                                <TextInput label="Email Address" placeholder="Enter your email" required />
                            </div>
                            <div className="form-group">
                                <Textarea label="Message" placeholder="How can we help you?" minRows={5} required />
                            </div>
                            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }}>Send Message</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
