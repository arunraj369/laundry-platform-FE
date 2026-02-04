"use client";

import { useState, useEffect } from 'react';
import { TextInput, Button, Stack, Card, Title, Text, Alert, Loader, Center } from '@mantine/core';
import { Check, AlertCircle } from 'lucide-react';
import { apiFetch } from '../../lib/api';

export default function ProfileForm() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: ''
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [status, setStatus] = useState(null); // { type: 'success' | 'error', message: string }

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const data = await apiFetch('/users/me');
                setFormData({
                    name: data.name || '',
                    email: data.email || '',
                    phone: data.phone || '',
                    address: data.address || ''
                });
            } catch (error) {
                setStatus({ type: 'error', message: 'Failed to load profile data.' });
            } finally {
                setLoading(false);
            }
        };
        fetchUser();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setStatus(null);

        try {
            await apiFetch('/users/me', {
                method: 'PUT',
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    address: formData.address
                })
            });
            setStatus({ type: 'success', message: 'Profile updated successfully!' });
        } catch (error) {
            setStatus({ type: 'error', message: error.message || 'Failed to update profile.' });
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <Center p="xl">
                <Loader size="lg" />
            </Center>
        );
    }

    return (
        <Card withBorder padding="xl" radius="md" className="account-card">
            <Title order={2} mb="xs">My Profile</Title>
            <Text c="dimmed" size="sm" mb="xl">Manage your personal information and contact details.</Text>

            {status && (
                <Alert
                    icon={status.type === 'success' ? <Check size={16} /> : <AlertCircle size={16} />}
                    title={status.type === 'success' ? 'Success' : 'Error'}
                    color={status.type === 'success' ? 'teal' : 'red'}
                    mb="xl"
                    withCloseButton
                    onClose={() => setStatus(null)}
                >
                    {status.message}
                </Alert>
            )}

            <form onSubmit={handleSubmit}>
                <Stack gap="md">
                    <TextInput
                        label="Full Name"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                    />
                    <TextInput
                        label="Email Address"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                    />
                    <TextInput
                        label="Phone Number"
                        value={formData.phone}
                        readOnly
                        description="Phone number cannot be changed"
                        variant="filled"
                    />
                    <TextInput
                        label="Pickup Address"
                        placeholder="Enter your default address"
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    />
                    <Button type="submit" loading={saving} mt="md">
                        Save Changes
                    </Button>
                </Stack>
            </form>
        </Card>
    );
}
