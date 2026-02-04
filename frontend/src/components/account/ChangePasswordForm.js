"use client";

import { useState } from 'react';
import { PasswordInput, Button, Stack, Card, Title, Text, Alert } from '@mantine/core';
import { Check, AlertCircle } from 'lucide-react';
import { apiFetch } from '../../lib/api';

export default function ChangePasswordForm() {
    const [formData, setFormData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });
    const [saving, setSaving] = useState(false);
    const [status, setStatus] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setStatus(null);

        if (formData.newPassword !== formData.confirmPassword) {
            setStatus({ type: 'error', message: 'New passwords do not match.' });
            setSaving(false);
            return;
        }

        try {
            await apiFetch('/users/change-password', {
                method: 'PUT',
                body: JSON.stringify({
                    currentPassword: formData.currentPassword,
                    newPassword: formData.newPassword
                })
            });
            setStatus({ type: 'success', message: 'Password changed successfully!' });
            setFormData({ currentPassword: '', newPassword: '', confirmPassword: '' });
        } catch (error) {
            setStatus({ type: 'error', message: error.message || 'Failed to change password.' });
        } finally {
            setSaving(false);
        }
    };

    return (
        <Card withBorder padding="xl" radius="md" className="account-card">
            <Title order={2} mb="xs">Security</Title>
            <Text c="dimmed" size="sm" mb="xl">Update your password to keep your account secure.</Text>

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
                    <PasswordInput
                        label="Current Password"
                        placeholder="Your current password"
                        value={formData.currentPassword}
                        onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
                        required
                    />
                    <PasswordInput
                        label="New Password"
                        placeholder="Your new password"
                        value={formData.newPassword}
                        onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                        required
                    />
                    <PasswordInput
                        label="Confirm New Password"
                        placeholder="Confirm your new password"
                        value={formData.confirmPassword}
                        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                        required
                    />
                    <Button type="submit" loading={saving} mt="md">
                        Update Password
                    </Button>
                </Stack>
            </form>
        </Card>
    );
}
