'use client';

import { AppDispatch, useDispatch, useSelector } from '@/store';
import { useEffect } from 'react';
import { getLesson } from '@/store/slices/lesson';
import { Modal } from '@codenteq/interfeys';

interface IViewModalProps {
    open: boolean;
    // eslint-disable-next-line no-unused-vars
    setIsOpen: (value: boolean) => void;
    id: number;
}

export default function ViewModal({ open, setIsOpen, id }: IViewModalProps) {
    const { lesson, isLoading } = useSelector(state => state.lesson);
    const dispatch: AppDispatch = useDispatch();

    useEffect(() => {
        if (id) {
            dispatch(getLesson(id));
        }
    }, [dispatch, id]);

    return (
        <>
            {open && (
                <Modal title="Görüntüle" isOpen={open} setIsOpen={setIsOpen}>
                    <div className="bg-white p-8 dark:bg-black">
                        {isLoading ? (
                            <div
                                role="status"
                                className="max-w-sm animate-pulse">
                                <div className="h-2.5 bg-gray-200 rounded-full dark:bg-gray-700 w-48 mb-4" />
                                <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-700 max-w-[360px] mb-2.5" />
                            </div>
                        ) : (
                            <>
                                <h1 className="mb-4 text-3xl font-extrabold md:text-3xl lg:text-4xl text-zinc-900 dark:text-zinc-200">
                                    {lesson?.name}
                                </h1>

                                <span
                                    className="font-light text-zinc-500 dark:text-zinc-400"
                                    dangerouslySetInnerHTML={{
                                        __html: lesson?.content || '',
                                    }}
                                />
                            </>
                        )}
                    </div>
                </Modal>
            )}
        </>
    );
}
