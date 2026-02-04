"use client";

import { useState, useEffect } from 'react';
import { Table, Badge, Text, Card, Title, Stack, Group, Loader, Center, Paper } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import { apiFetch } from '../../lib/api';

export default function OrdersList() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const isMobile = useMediaQuery('(max-width: 769px)');

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const data = await apiFetch('/orders/my');
                // Filter for completed/past orders (or just show all if backend doesn't differentiate yet)
                setOrders(data || []);
            } catch (error) {
                console.error('Failed to fetch orders:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    const getStatusColor = (status) => {
        switch (status?.toLowerCase()) {
            case 'delivered': return 'green';
            case 'cancelled': return 'red';
            case 'processing': return 'blue';
            default: return 'gray';
        }
    };

    if (loading) {
        return <Center p="xl"><Loader /></Center>;
    }

    if (orders.length === 0) {
        return (
            <Paper withBorder p="xl" radius="md" ta="center">
                <Text c="dimmed">No orders found.</Text>
            </Paper>
        );
    }

    if (isMobile) {
        return (
            <Stack gap="md">
                {orders.map((order) => (
                    <Card key={order._id} withBorder radius="md">
                        <Group justify="space-between" mb="xs">
                            <Text fw={700} size="sm">#{order._id?.slice(-8).toUpperCase()}</Text>
                            <Badge color={getStatusColor(order.status)} variant="light">{order.status}</Badge>
                        </Group>
                        <Text size="xs" c="dimmed">{new Date(order.createdAt).toLocaleDateString()}</Text>
                        <Text size="sm" mt="sm" fw={500}>{order.items?.map(i => `${i.name} x ${i.quantity}`).join(', ')}</Text>
                        <Text size="lg" fw={700} mt="md" c="blue">₹{order.totalAmount}</Text>
                    </Card>
                ))}
            </Stack>
        );
    }

    return (
        <div className="order-table-container">
            <Table verticalSpacing="md" horizontalSpacing="md">
                <Table.Thead>
                    <Table.Tr>
                        <Table.Th>Order ID</Table.Th>
                        <Table.Th>Date</Table.Th>
                        <Table.Th>Services</Table.Th>
                        <Table.Th>Amount</Table.Th>
                        <Table.Th>Status</Table.Th>
                    </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                    {orders.map((order) => (
                        <Table.Tr key={order._id}>
                            <Table.Td>
                                <Text size="sm" fw={500}>#{order._id?.slice(-8).toUpperCase()}</Text>
                            </Table.Td>
                            <Table.Td>
                                <Text size="sm">{new Date(order.createdAt).toLocaleDateString()}</Text>
                            </Table.Td>
                            <Table.Td>
                                <Text size="sm" truncate maxWidth={200}>
                                    {order.items?.map(i => i.name).join(', ')}
                                </Text>
                            </Table.Td>
                            <Table.Td>
                                <Text size="sm" fw={700} c="blue">₹{order.totalAmount}</Text>
                            </Table.Td>
                            <Table.Td>
                                <Badge color={getStatusColor(order.status)} variant="light">
                                    {order.status}
                                </Badge>
                            </Table.Td>
                        </Table.Tr>
                    ))}
                </Table.Tbody>
            </Table>
        </div>
    );
}
