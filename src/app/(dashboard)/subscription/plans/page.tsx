'use client';

import { AppDispatch, useDispatch } from '@/store';
import React, { useEffect, useState } from 'react';
import { setTitle } from '@/store/slices/root';
import { Datatable, Button } from '@codenteq/interfeys';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import useSWR from 'swr';
import { getSubscriptionPlansAPI } from '@/services/subscription';
import { ISubscriptionPlan } from '@/types/ISubscription';
import { IPaginate } from '@/types/IPaginate';
import CreateModal from '@/app/(dashboard)/subscription/plans/_forms/CreateModal';
import EditModal from '@/app/(dashboard)/subscription/plans/_forms/EditModal';
import { PencilSquareIcon, TrashIcon } from '@heroicons/react/24/outline';
import { deleteSubscriptionPlanAPI } from '@/services/subscription';
import toast from 'react-hot-toast';

export default function SubscriptionPlansPage() {
    const dispatch: AppDispatch = useDispatch();
    const [pagePaginate, setPagePaginate] = useState<number>(1);
    const [search, setSearch] = useState<string>('');
    const [openCreateModal, setOpenCreateModal] = useState<boolean>(false);
    const [openEditModal, setOpenEditModal] = useState<boolean>(false);
    const [editId, setEditId] = useState<string | null>(null);

    const { data, isLoading, mutate } = useSWR<IPaginate<ISubscriptionPlan>>(
        ['/api/admin/subscription/plans', pagePaginate, search],
        () => getSubscriptionPlansAPI(pagePaginate)
    );

    useEffect(() => {
        dispatch(setTitle('Abonelik Planları'));
    }, [dispatch]);

    const handleDelete = async (id: string) => {
        if (confirm('Bu planı silmek istediğinize emin misiniz?')) {
            try {
                await deleteSubscriptionPlanAPI(id);
                toast.success('Plan başarıyla silindi.');
                mutate();
            } catch (error: any) {
                toast.error(error?.response?.data?.message || 'Plan silinemedi.');
            }
        }
    };

    const handleEdit = (id: string) => {
        setEditId(id);
        setOpenEditModal(true);
    };

    const columns = [
        {
            Header: 'Referans Kodu',
            accessor: 'referenceCode',
            Cell: ({ value }: { value: string }) => <div>{value}</div>,
        },
        {
            Header: 'Adı',
            accessor: 'name',
            Cell: ({ value }: { value: string }) => <div>{value}</div>,
        },
        {
            Header: 'Durum',
            accessor: 'status',
            Cell: ({ value }: { value: string }) => <div>{value}</div>,
        },
        {
            Header: 'Fiyat',
            accessor: 'price',
            Cell: ({ value, row }: any) => <div>{value} {row?.original?.currencyCode}</div>,
        },
        {
            Header: 'Aralık',
            accessor: 'paymentInterval',
            Cell: ({ value, row }: any) => <div>{row?.original?.paymentIntervalCount} {value}</div>,
        },
        {
            Header: 'Oluşturma tarihi',
            accessor: 'created_at',
            Cell: ({ value }: any) => {
                if (!value) return <div>-</div>;
                try {
                    const formattedDate = format(
                        new Date(value),
                        'd MMM yyyy HH:mm',
                        { locale: tr },
                    );
                    return <div>{formattedDate}</div>;
                } catch (e) {
                    return <div>-</div>;
                }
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
        }
    ];

    return (
        <>
            <Datatable
                columns={columns}
                data={data?.data || []}
                isLoading={isLoading}
                meta={data || { current_page: 1, last_page: 1, total: 0, links: [], from: 0, to: 0 }}
                pagePaginate={pagePaginate}
                setPagePaginate={setPagePaginate}
                setSearch={setSearch}
                tableTopRightHeader={
                    <Button
                        type={'button'}
                        label={'Plan Oluştur'}
                        onClick={() => setOpenCreateModal(true)}
                    />
                }
            />
            
            <CreateModal
                open={openCreateModal}
                setIsOpen={setOpenCreateModal}
            />

            {editId && (
                <EditModal
                    open={openEditModal}
                    setIsOpen={setOpenEditModal}
                    id={editId}
                />
            )}
        </>
    );
}
