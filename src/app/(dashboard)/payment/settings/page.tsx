'use client';

import { useEffect, useState } from 'react';
import { AppDispatch, useDispatch, useSelector } from '@/store';
import {
    deletePaymentSetting,
    getPaymentSettings,
} from '@/store/slices/payment-setting';
import { PencilSquareIcon, TrashIcon } from '@heroicons/react/24/outline';
import CreateModal from '@/app/(dashboard)/payment/settings/_forms/CreateModal';
import EditModal from '@/app/(dashboard)/payment/settings/_forms/EditModal';
import { setTitle } from '@/store/slices/root';
import { Button, Datatable } from '@codenteq/interfeys';
import Link from 'next/link';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

export default function PaymentSettingPage() {
    const dispatch: AppDispatch = useDispatch();
    const [pagePaginate, setPagePaginate] = useState<number>(1);
    const [search, setSearch] = useState<string>('');
    const [openCreateModal, setOpenCreateModal] = useState<boolean>(false);
    const [openEditModal, setOpenEditModal] = useState<boolean>(false);
    const [id, setId] = useState<number | null>(null);

    const { paymentSettings, meta, isLoading } = useSelector(
        state => state.paymentSetting,
    );

    useEffect(() => {
        dispatch(setTitle('Ödeme Ayarları'));
        dispatch(getPaymentSettings(pagePaginate, search));
    }, [dispatch, pagePaginate, search]);

    const handleDelete = (id: number) => {
        confirm('Emin misiniz?') && dispatch(deletePaymentSetting(id));
    };

    const handleEdit = (id: number) => {
        setOpenEditModal(true);
        setId(id);
    };

    const columns = [
        {
            Header: 'Fiyat',
            accessor: 'price',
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
                    <button
                        onClick={() => handleEdit(row?.original?.id)}
                        className="text-sm text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-300">
                        <PencilSquareIcon className="h-5 w-5" />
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
            <Datatable
                columns={columns}
                data={paymentSettings}
                pagePaginate={pagePaginate}
                setPagePaginate={setPagePaginate}
                meta={meta}
                isLoading={isLoading}
                tableTopRightHeader={
                    <div className="w-full md:w-auto flex flex-col md:flex-row space-y-2 md:space-y-0 items-stretch md:items-center justify-end md:space-x-3 flex-shrink-0">
                        <Button
                            type={'button'}
                            label={'Oluştur'}
                            onClick={() => setOpenCreateModal(true)}
                        />
                        <Link href={'/payment/coupons'}>
                            <Button
                                className="w-full"
                                type={'button'}
                                label={'Ödeme Kuponları'}
                            />
                        </Link>
                    </div>
                }
                setSearch={setSearch}
            />
            <CreateModal
                open={openCreateModal}
                setIsOpen={setOpenCreateModal}
            />
            {id && (
                <EditModal
                    open={openEditModal}
                    setIsOpen={setOpenEditModal}
                    id={id}
                />
            )}
        </>
    );
}
