import { ReactNode } from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Ödeme Kuponları',
};

export default function PaymentCouponsLayout(props: { children: ReactNode }) {
    return props.children;
}
