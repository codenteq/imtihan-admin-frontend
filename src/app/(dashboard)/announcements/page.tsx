'use client';

import { useEffect, useState } from 'react';
import { AppDispatch, useDispatch, useSelector } from '@/store';
import {
    deleteAnnouncement,
    getAnnouncements,
} from '@/store/slices/announcement';
import {
    PencilSquareIcon,
    TrashIcon,
    EyeIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import ViewModal from '@/app/(dashboard)/announcements/_modal/ViewModal';
import { setTitle } from '@/store/slices/root';
import { Button, Datatable } from '@codenteq/interfeys';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

export default function AnnouncementPage() {
    const dispatch: AppDispatch = useDispatch();
    const [pagePaginate, setPagePaginate] = useState(1);
    const [search, setSearch] = useState('');
    const [openViewModal, setOpenViewModal] = useState(false);
    const [id, setId] = useState<number | null>(null);

    const { announcements, meta, isLoading } = useSelector(
        state => state.announcement,
    );

    useEffect(() => {
        dispatch(setTitle('Duyurular'));
        dispatch(getAnnouncements(pagePaginate, search));
    }, [dispatch, pagePaginate, search]);

    const handleDelete = (id: number) => {
        confirm('Emin misiniz?') && dispatch(deleteAnnouncement(id));
    };

    const handleView = (id: number) => {
        setOpenViewModal(true);
        setId(id);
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
                    <Link href={'/announcements/' + row?.original?.id}>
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
            <Datatable
                columns={columns}
                data={announcements}
                pagePaginate={pagePaginate}
                setPagePaginate={setPagePaginate}
                meta={meta}
                isLoading={isLoading}
                tableTopRightHeader={
                    <Link href={'/announcements/create'}>
                        <Button
                            className="w-full"
                            type={'button'}
                            label={'Oluştur'}
                        />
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
        </>
    );
}
