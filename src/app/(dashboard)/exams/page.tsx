'use client';

import React, { ReactNode, useEffect, useState } from 'react';
import { AppDispatch, useDispatch, useSelector } from '@/store';
import { setTitle } from '@/store/slices/root';
import { Button, Datatable } from '@codenteq/interfeys';
import { deleteExamType, getExamTypes } from '@/store/slices/exam-type';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import { PencilSquareIcon, TrashIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

export default function AccountPage(): ReactNode {
    const dispatch: AppDispatch = useDispatch();
    const [pagePaginate, setPagePaginate] = useState<number>(1);
    const [search, setSearch] = useState<string>('');
    const { examTypes, meta, isLoading } = useSelector(state => state.examType);

    useEffect(() => {
        dispatch(setTitle('İmtihanlar'));
        dispatch(getExamTypes(pagePaginate, search));
    }, [dispatch, pagePaginate, search]);

    const handleDelete = (id: number) => {
        confirm('Emin misiniz?') && dispatch(deleteExamType(id));
    };

    const columns = [
        {
            Header: 'Adı',
            accessor: 'name',
            Cell: ({ value }: { value: string }) => {
                const maxLength = 25;
                const displayValue = value.length > maxLength ? value.substring(0, maxLength) + '...' : value;
                return <div title={value}>{displayValue}</div>;
            },
        },
        {
            Header: 'Oluşturma tarihi',
            accessor: 'created_at',
            Cell: ({ value }: any) => {
                const formattedDate = format(
                    new Date(value),
                    'd MMM yyyy HH:mm',
                    { locale: tr },
                );
                return <div>{formattedDate}</div>;
            },
        },
        {
            Header: 'İşlemler',
            Cell: ({ row }: any) => (
                <div className="flex items-center space-x-2">
                    <Link href={'/exams/' + row?.original?.id}>
                        <span className="text-sm text-zinc-500 cursor-pointer hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300">
                            <PencilSquareIcon className="h-5 w-5" />
                        </span>
                    </Link>
                    <button
                        onClick={() => handleDelete(row?.original?.id)}
                        className="text-sm text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300">
                        <TrashIcon className="h-5 w-5" />
                    </button>
                </div>
            ),
        },
    ];

    return (
        <>
            <main>
                <Datatable
                    columns={columns}
                    data={examTypes}
                    pagePaginate={pagePaginate}
                    setPagePaginate={setPagePaginate}
                    meta={meta}
                    isLoading={isLoading}
                    tableTopRightHeader={
                        <Link href={'/exams/create'}>
                            <Button
                                type={'button'}
                                label={'Oluştur'}
                            />
                        </Link>
                    }
                    setSearch={setSearch}
                />
            </main>
        </>
    );
}
