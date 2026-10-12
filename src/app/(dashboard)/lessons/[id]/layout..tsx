import { ReactNode } from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Ders Düzenle',
};

export default function LessonCreateLayout(props: { children: ReactNode }) {
    return props.children;
}
