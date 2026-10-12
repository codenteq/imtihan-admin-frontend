'use client';

import React, { useEffect, useState } from 'react';
import { deleteUser, getUsers } from '@/store/slices/user';
import {
    CheckCircleIcon,
    EyeIcon,
    PencilSquareIcon,
    TrashIcon,
    XCircleIcon,
} from '@heroicons/react/24/outline';
import { AppDispatch, useDispatch, useSelector } from '@/store';
import { setTitle } from '@/store/slices/root';
import ViewModal from '@/app/(dashboard)/users/_modal/ViewModal';
import { Button, Datatable } from '@codenteq/interfeys';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import Link from 'next/link';

export default function UserPage() {
    const dispatch: AppDispatch = useDispatch();
    const [pagePaginate, setPagePaginate] = useState<number>(1);
    const [search, setSearch] = useState<string>('');
    const [openViewModal, setOpenViewModal] = useState(false);
    const [id, setId] = useState<number | null>(null);
    const { users, meta, isLoading } = useSelector(state => state.user);

    useEffect(() => {
        dispatch(setTitle('Kullanıcılar'));
        dispatch(getUsers(pagePaginate, search));
    }, [dispatch, pagePaginate, search]);

    const handleView = (id: number) => {
        setOpenViewModal(true);
        setId(id);
    };

    const handleDelete = (id: number) => {
        confirm('Emin misiniz?') && dispatch(deleteUser(id));
    };

    const columns = [
        {
            Header: 'Doğrulama',
            accessor: 'email_verified_at',
            Cell: ({ value }: { value: any }) =>
                value ? (
                    <CheckCircleIcon className="text-green-600 dark:text-green-500 w-6 h-6" />
                ) : (
                    <XCircleIcon className="text-red-600 dark:text-red-500 w-6 h-6" />
                ),
        },
        {
            Header: 'Tam adı',
            accessor: 'full_name',
        },
        {
            Header: 'Eposta',
            accessor: 'email',
        },
        {
            Header: 'Telefon',
            accessor: 'phone',
        },
        {
            Header: 'Eğitim Seviyesi',
            accessor: 'education_level',
        },
        {
            Header: 'Abonelik',
            accessor: 'active_subscriptions',
            Cell: ({ value }: any) => {
                if (!value || value.length === 0) {
                    return <span className="text-zinc-500 dark:text-zinc-500 text-sm italic">Yok</span>;
                }
                const sub = value[0];
                return (
                    <span className={`inline-block px-2.5 py-1 text-xs font-medium rounded-full ${sub.iyzico_status === 'TRIAL' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' : 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'}`}>
                        {sub.name || 'Premium'}
                    </span>
                );
            }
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
                    <Link href={'/users/' + row?.original?.id}>
                        <span className="text-sm text-zinc-500 cursor-pointer hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300">
                            <PencilSquareIcon className="h-5 w-5" />
                        </span>
                    </Link>
                    <button
                        onClick={() => handleView(row?.original?.id)}
                        className="text-sm text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300">
                        <EyeIcon className="h-5 w-5" />
                    </button>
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
                    data={users}
                    pagePaginate={pagePaginate}
                    setPagePaginate={setPagePaginate}
                    meta={meta}
                    isLoading={isLoading}
                    tableTopRightHeader={
                        <Link href="/users/create">
                            <Button type={'button'} label={'Oluştur'} />
                        </Link>
                    }
                    setSearch={setSearch}
                />
                {id && (
                    <ViewModal
                        open={openViewModal}
                        setIsOpen={setOpenViewModal}
                        id={id}
                    />
                )}
            </main>
        </>
    );
}
