"use client";

import AccountLayout from '../../../components/account/AccountLayout';
import ActiveOrders from '../../../components/account/ActiveOrders';

export default function ActivePage() {
    return (
        <AccountLayout>
            <ActiveOrders />
        </AccountLayout>
    );
}
