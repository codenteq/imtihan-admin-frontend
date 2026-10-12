'use client';

import { useEffect, useState } from 'react';
import { AppDispatch, useDispatch, useSelector } from '@/store';
import {
    deletePaymentCoupon,
    getPaymentCoupons,
} from '@/store/slices/payment-coupon';
import {
    PencilSquareIcon,
    TrashIcon,
    EyeIcon,
} from '@heroicons/react/24/outline';
import CreateModal from '@/app/(dashboard)/payment/coupons/_forms/CreateModal';
import EditModal from '@/app/(dashboard)/payment/coupons/_forms/EditModal';
import ViewModal from '@/app/(dashboard)/payment/coupons/_modal/ViewModal';
import { setTitle } from '@/store/slices/root';
import { Button, Datatable } from '@codenteq/interfeys';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

export default function CouponPage() {
    const dispatch: AppDispatch = useDispatch();
    const [pagePaginate, setPagePaginate] = useState<number>(1);
    const [search, setSearch] = useState<string>('');
    const [openCreateModal, setOpenCreateModal] = useState<boolean>(false);
    const [openEditModal, setOpenEditModal] = useState<boolean>(false);
    const [openViewModal, setOpenViewModal] = useState<boolean>(false);
    const [id, setId] = useState<number | null>(null);

    const { paymentCoupons, meta, isLoading } = useSelector(
        state => state.paymentCoupon,
    );

    useEffect(() => {
        dispatch(setTitle('Ödeme Kuponları'));
        dispatch(getPaymentCoupons(pagePaginate, search));
    }, [dispatch, pagePaginate, search]);

    const handleDelete = (id: number) => {
        confirm('Emin misiniz?') && dispatch(deletePaymentCoupon(id));
    };

    const handleEdit = (id: number) => {
        setOpenEditModal(true);
        setId(id);
    };

    const handleView = (id: number) => {
        setOpenViewModal(true);
        setId(id);
    };

    const columns = [
        {
            Header: 'Kodu',
            accessor: 'code',
        },
        {
            Header: 'İndirim',
            accessor: 'discount',
        },
        {
            Header: 'Başlangıç tarihi',
            accessor: 'start_date',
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
            Header: 'Bitiş tarihi',
            accessor: 'end_date',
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
            <Datatable
                columns={columns}
                data={paymentCoupons}
                pagePaginate={pagePaginate}
                setPagePaginate={setPagePaginate}
                meta={meta}
                isLoading={isLoading}
                tableTopRightHeader={
                    <Button
                        type={'button'}
                        label={'Oluştur'}
                        onClick={() => setOpenCreateModal(true)}
                    />
                }
                setSearch={setSearch}
            />
            <CreateModal
                open={openCreateModal}
                setIsOpen={setOpenCreateModal}
            />
            {id && (
                <>
                    <EditModal
                        open={openEditModal}
                        setIsOpen={setOpenEditModal}
                        id={id}
                    />
                    <ViewModal
                        open={openViewModal}
                        setIsOpen={setOpenViewModal}
                        id={id}
                    />
                </>
            )}
        </>
    );
}
