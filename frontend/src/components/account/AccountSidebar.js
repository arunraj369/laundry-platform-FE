"use client";

import { Box, UnstyledButton, Group, Text, ThemeIcon, Stack } from '@mantine/core';
import { User, Lock, History, Play, Plus, LifeBuoy, LogOut } from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { apiFetch } from '../../lib/api';
import '../../styles/account.css';

const menuItems = [
    { label: 'Profile', icon: <User size={18} />, link: '/account/profile' },
    { label: 'Change Password', icon: <Lock size={18} />, link: '/account/password' },
    { label: 'Order History', icon: <History size={18} />, link: '/account/orders' },
    { label: 'Active Orders', icon: <Play size={18} />, link: '/account/active' },
    { label: 'Schedule Pickup', icon: <Plus size={18} />, link: '/book' },
    { label: 'Support', icon: <LifeBuoy size={18} />, link: '/contact' },
];

export default function AccountSidebar() {
    const pathname = usePathname();
    const router = useRouter();

    const handleLogout = async () => {
        try {
            await apiFetch('/auth/logout', { method: 'POST' });
            router.push('/');
            window.location.reload(); // Refresh to update header state
        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

    return (
        <Box p="md">
            <Stack gap="xs">
                {menuItems.map((item) => (
                    <Link
                        key={item.label}
                        href={item.link}
                        className={`account-sidebar-link ${pathname === item.link ? 'active' : ''}`}
                    >
                        {item.icon}
                        <Text size="sm">{item.label}</Text>
                    </Link>
                ))}

                <UnstyledButton onClick={handleLogout} className="account-sidebar-link" style={{ color: '#fa5252' }}>
                    <LogOut size={18} />
                    <Text size="sm">Logout</Text>
                </UnstyledButton>
            </Stack>
        </Box>
    );
}
