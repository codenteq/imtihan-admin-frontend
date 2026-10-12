'use client';

import { AppDispatch, useDispatch, useSelector } from '@/store';
import { useEffect, useState } from 'react';
import { deleteStaticPage, getStaticPages } from '@/store/slices/static-page';
import Link from 'next/link';
import {
    EyeIcon,
    PencilSquareIcon,
    TrashIcon,
} from '@heroicons/react/24/outline';
import { setTitle } from '@/store/slices/root';
import { Button, Datatable } from '@codenteq/interfeys';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

export default function StaticPagePage() {
    const dispatch: AppDispatch = useDispatch();
    const [pagePaginate, setPagePaginate] = useState<number>(1);
    const [search, setSearch] = useState<string>('');

    const { staticPages, meta, isLoading } = useSelector(
        state => state.staticPage,
    );

    useEffect(() => {
        dispatch(setTitle('Statik Sayfalar'));
        dispatch(getStaticPages(pagePaginate, search));
    }, [dispatch, pagePaginate, search]);

    const handleDelete = (id: number) => {
        confirm('Emin misiniz?') && dispatch(deleteStaticPage(id));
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
                    <Link
                        href={'/static-pages/' + row?.original?.id + '/edit/'}>
                        <span className="text-sm text-zinc-500 cursor-pointer hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300">
                            <PencilSquareIcon className="h-5 w-5" />
                        </span>
                    </Link>
                    <Link href={'/static-pages/' + row?.original?.id + /view/}>
                        <span className="text-sm text-zinc-500 cursor-pointer hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300">
                            <EyeIcon className="h-5 w-5" />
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
            <Datatable
                columns={columns}
                data={staticPages}
                pagePaginate={pagePaginate}
                setPagePaginate={setPagePaginate}
                meta={meta}
                isLoading={isLoading}
                tableTopRightHeader={
                    <Link href={'/static-pages/create'}>
                        <Button
                            className="w-full"
                            type={'button'}
                            label={'Oluştur'}
                        />
                    </Link>
                }
                setSearch={setSearch}
            />
        </>
    );
}
