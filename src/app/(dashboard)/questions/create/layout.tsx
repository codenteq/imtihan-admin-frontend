import { ReactNode } from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Soru Ekle',
};

export default function QuestionCreateLayout(props: { children: ReactNode }) {
    return props.children;
}
