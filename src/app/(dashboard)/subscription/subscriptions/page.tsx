'use client';

import { AppDispatch, useDispatch } from '@/store';
import React, { useEffect, useState } from 'react';
import { setTitle } from '@/store/slices/root';
import { Datatable } from '@codenteq/interfeys';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import useSWR from 'swr';
import { getSubscriptionsAPI } from '@/services/subscription';
import { ISubscription } from '@/types/ISubscription';
import { IPaginate } from '@/types/IPaginate';

export default function SubscriptionsPage() {
    const dispatch: AppDispatch = useDispatch();
    const [pagePaginate, setPagePaginate] = useState<number>(1);
    const [search, setSearch] = useState<string>('');

    const { data, isLoading } = useSWR<IPaginate<ISubscription>>(
        ['/api/admin/subscription/subscriptions', pagePaginate, search],
        () => getSubscriptionsAPI(pagePaginate)
    );

    useEffect(() => {
        dispatch(setTitle('Mevcut Abonelikler'));
    }, [dispatch]);

    const columns = [
        {
            Header: 'Referans Kodu',
            accessor: 'iyzico_id',
            Cell: ({ value }: { value: string }) => <div>{value}</div>,
        },
        {
            Header: 'Kullanıcı Email',
            accessor: 'owner.email',
            Cell: ({ value }: { value: string }) => <div>{value}</div>,
        },
        {
            Header: 'Plan Referansı',
            accessor: 'iyzico_plan',
            Cell: ({ value }: { value: string }) => <div>{value}</div>,
        },
        {
            Header: 'Durum',
            accessor: 'iyzico_status',
            Cell: ({ value }: { value: string }) => <div>{value}</div>,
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
        }
    ];

    return (
        <Datatable
            columns={columns}
            data={data?.data || []}
            isLoading={isLoading}
            meta={data || { current_page: 1, last_page: 1, total: 0, links: [], from: 0, to: 0 }}
            pagePaginate={pagePaginate}
            setPagePaginate={setPagePaginate}
            setSearch={setSearch}
        />
    );
}
