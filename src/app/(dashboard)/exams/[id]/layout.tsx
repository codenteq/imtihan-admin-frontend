import { ReactNode } from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Sınav Düzenle',
};

export default function ExamEditLayout(props: { children: ReactNode }) {
    return props.children;
}
