"use client";

import { useState, useEffect } from 'react';
import { Badge, Text, Card, Title, Stack, Group, Loader, Center, Button, ActionIcon, Box } from '@mantine/core';
import { RefreshCcw, Package, Truck, CheckCircle2 } from 'lucide-react';
import { apiFetch } from '../../lib/api';

export default function ActiveOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchActiveOrders = async () => {
        setLoading(true);
        try {
            const data = await apiFetch('/orders/active');
            setOrders(data || []);
        } catch (error) {
            console.error('Failed to fetch active orders:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchActiveOrders();
    }, []);

    const getStatusIcon = (status) => {
        switch (status?.toLowerCase()) {
            case 'pending': return <RefreshCcw size={24} color="#fab005" />;
            case 'cleaning': return <Package size={24} color="#228be6" />;
            case 'on the way': return <Truck size={24} color="#15aabf" />;
            default: return <RefreshCcw size={24} />;
        }
    };

    if (loading && orders.length === 0) {
        return <Center p="xl"><Loader /></Center>;
    }

    return (
        <Stack gap="xl">
            <Group justify="space-between">
                <Box>
                    <Title order={2}>Active Orders</Title>
                    <Text c="dimmed" size="sm">Track your live orders and their current status.</Text>
                </Box>
                <ActionIcon variant="light" size="lg" onClick={fetchActiveOrders} loading={loading}>
                    <RefreshCcw size={20} />
                </ActionIcon>
            </Group>

            {orders.length === 0 ? (
                <Card withBorder p="xl" radius="md" ta="center">
                    <Text c="dimmed">No active orders at the moment.</Text>
                    <Button variant="light" mt="md" component="a" href="/book">Schedule a Pickup</Button>
                </Card>
            ) : (
                <Stack gap="md">
                    {orders.map((order) => (
                        <Card key={order._id} withBorder padding="lg" radius="md">
                            <Group justify="space-between" align="start">
                                <Group>
                                    <div style={{ padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '12px' }}>
                                        {getStatusIcon(order.status)}
                                    </div>
                                    <div>
                                        <Text fw={700}>#{order._id?.slice(-8).toUpperCase()}</Text>
                                        <Text size="xs" c="dimmed">{new Date(order.createdAt).toLocaleString()}</Text>
                                    </div>
                                </Group>
                                <Badge size="lg" variant="filled">{order.status}</Badge>
                            </Group>

                            <Group mt="xl" justify="space-between">
                                <div>
                                    <Text size="xs" c="dimmed" tt="uppercase" fw={700}>Pickup Address</Text>
                                    <Text size="sm">{order.address}</Text>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <Text size="xs" c="dimmed" tt="uppercase" fw={700}>Expected Delivery</Text>
                                    <Text size="sm" fw={500}>{order.expectedDelivery || 'Calculating...'}</Text>
                                </div>
                            </Group>

                            <div style={{ borderTop: '1px solid #eee', marginTop: '16px', paddingTop: '16px' }}>
                                <Group justify="space-between">
                                    <Text size="sm" fw={600}>{order.items?.length} Items</Text>
                                    <Text fw={800} c="blue" size="lg">₹{order.totalAmount}</Text>
                                </Group>
                            </div>
                        </Card>
                    ))}
                </Stack>
            )}
        </Stack>
    );
}
