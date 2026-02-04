"use client";

import { useState } from 'react';
import { TextInput, Textarea, Select, NumberInput, Button, Alert } from '@mantine/core';
import { MapPin, CheckCircle } from 'lucide-react';
import { apiFetch } from '../lib/api';
import '../styles/forms.css';

export default function BookContent() {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        address: '',
        service: '',
        quantity: 1,
        comments: ''
    });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const servicesList = [
        { value: 'wash-fold', label: 'Wash & Fold' },
        { value: 'dry-clean', label: 'Dry Cleaning' },
        { value: 'steam-press', label: 'Steam Press' },
        { value: 'shoe-clean', label: 'Shoe Cleaning' },
        { value: 'curtain-wash', label: 'Curtain Wash' }
    ];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await apiFetch('/orders/book', {
                method: 'POST',
                body: JSON.stringify(formData),
            });
            setSuccess(true);
        } catch (err) {
            setError(err.message || 'Failed to schedule pickup');
        } finally {
            setLoading(false);
        }
    };

    const useCurrentLocation = () => {
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition((position) => {
                setFormData({ ...formData, address: `Lat: ${position.coords.latitude}, Lng: ${position.coords.longitude} (Detected)` });
            });
        } else {
            alert("Geolocation is not supported by your browser.");
        }
    };

    if (success) {
        return (
            <div className="section auth-page">
                <div className="auth-card" style={{ maxWidth: '600px' }}>
                    <div style={{ color: 'var(--primary)', marginBottom: '20px' }}>
                        <CheckCircle size={64} style={{ margin: '0 auto' }} />
                    </div>
                    <h1 className="auth-title">Pickup Scheduled!</h1>
                    <p className="auth-subtitle">
                        Thank you for choosing LaundryCo. Our executive will call you shortly to confirm the pickup time.
                    </p>
                    <a href="/" className="btn btn-primary">Back to Home</a>
                </div>
            </div>
        );
    }

    return (
        <div className="section auth-page">
            <div className="auth-card" style={{ maxWidth: '600px', textAlign: 'left' }}>
                <h1 className="auth-title" style={{ textAlign: 'center' }}>Schedule a Pickup</h1>
                <p className="auth-subtitle" style={{ textAlign: 'center' }}>Fill in the details below and we'll take care of the rest.</p>

                {error && <div className="error-message">{error}</div>}

                <form className="auth-form" onSubmit={handleSubmit}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                        <TextInput
                            label="Name"
                            placeholder="Your name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                        <TextInput
                            label="Phone Number"
                            placeholder="Your phone"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            required
                        />
                    </div>

                    <div className="form-group" style={{ position: 'relative' }}>
                        <TextInput
                            label="Pickup Address"
                            placeholder="Enter your full address"
                            value={formData.address}
                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                            required
                        />
                        <button
                            type="button"
                            onClick={useCurrentLocation}
                            style={{
                                position: 'absolute', right: '10px', top: '32px', background: 'none',
                                border: 'none', color: 'var(--primary)', cursor: 'pointer', display: 'flex',
                                alignItems: 'center', gap: '5px', fontSize: '0.8rem', fontWeight: 600
                            }}
                        >
                            <MapPin size={14} /> Use Location
                        </button>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
                        <Select
                            label="Service Required"
                            placeholder="Select service"
                            data={servicesList}
                            value={formData.service}
                            onChange={(val) => setFormData({ ...formData, service: val })}
                            required
                        />
                        <NumberInput
                            label="Approx. Quantity"
                            placeholder="1"
                            min={1}
                            value={formData.quantity}
                            onChange={(val) => setFormData({ ...formData, quantity: val })}
                            required
                        />
                    </div>

                    <Textarea
                        label="Comments / Special Instructions"
                        placeholder="Any specific care instructions?"
                        minRows={3}
                        value={formData.comments}
                        onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
                    />

                    <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }} disabled={loading}>
                        {loading ? 'Scheduling...' : 'Confirm Pickup'}
                    </button>
                </form>
            </div>
        </div>
    );
}
