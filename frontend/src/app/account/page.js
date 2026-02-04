"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Center, Loader } from '@mantine/core';

export default function AccountPage() {
    const router = useRouter();

    useEffect(() => {
        router.replace('/account/profile');
    }, [router]);

    return (
        <Center style={{ height: '100vh' }}>
            <Loader size="xl" />
        </Center>
    );
}
