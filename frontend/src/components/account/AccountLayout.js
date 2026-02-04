"use client";

import { AppShell, Burger, Group, Text, Tabs, Container, Paper } from '@mantine/core';
import { useDisclosure, useMediaQuery } from '@mantine/hooks';
import AccountSidebar from './AccountSidebar';
import { User, Lock, History, Play } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';

export default function AccountLayout({ children }) {
    const [opened, { toggle }] = useDisclosure();
    const isMobile = useMediaQuery('(max-width: 769px)');
    const pathname = usePathname();
    const router = useRouter();

    const activeTab = pathname.split('/').pop();

    return (
        <AppShell
            header={{ height: 0 }} // Managed by global Header
            navbar={{
                width: 300,
                breakpoint: 'sm',
                collapsed: { mobile: !opened },
            }}
            padding="md"
        >
            <AppShell.Navbar p="md" className="account-sidebar-desktop">
                <AccountSidebar />
            </AppShell.Navbar>

            <AppShell.Main>
                <Container size="lg">
                    {isMobile && (
                        <Paper withBorder p="xs" mb="md" className="account-mobile-tabs">
                            <Tabs value={activeTab} onChange={(value) => router.push(`/account/${value}`)}>
                                <Tabs.List grow>
                                    <Tabs.Tab value="profile" leftSection={<User size={16} />}></Tabs.Tab>
                                    <Tabs.Tab value="password" leftSection={<Lock size={16} />}></Tabs.Tab>
                                    <Tabs.Tab value="orders" leftSection={<History size={16} />}></Tabs.Tab>
                                    <Tabs.Tab value="active" leftSection={<Play size={16} />}></Tabs.Tab>
                                </Tabs.List>
                            </Tabs>
                        </Paper>
                    )}
                    {children}
                </Container>
            </AppShell.Main>
        </AppShell>
    );
}
