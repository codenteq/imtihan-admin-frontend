import { ReactNode } from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Ödeme Ayarları',
};

export default function PaymentSettingsLayout(props: { children: ReactNode }) {
    return props.children;
}
