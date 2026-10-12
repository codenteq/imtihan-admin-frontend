import { ReactNode } from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Sınav Ekle',
};

export default function ExamCreateLayout(props: { children: ReactNode }) {
    return props.children;
}
