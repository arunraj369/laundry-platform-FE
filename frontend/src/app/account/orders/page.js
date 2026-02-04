"use client";

import AccountLayout from '../../../components/account/AccountLayout';
import OrdersList from '../../../components/account/OrdersList';
import { Title, Text, Box } from '@mantine/core';

export default function OrdersPage() {
    return (
        <AccountLayout>
            <Box mb="xl">
                <Title order={2}>Order History</Title>
                <Text c="dimmed" size="sm">View all your past and completed orders.</Text>
            </Box>
            <OrdersList />
        </AccountLayout>
    );
}
