'use client';

import { AppDispatch, useDispatch, useSelector } from '@/store';
import React, { useEffect, useState } from 'react';
import { deleteCategory, getCategories } from '@/store/slices/category';
import { PencilSquareIcon, TrashIcon } from '@heroicons/react/24/outline';
import EditModal from '@/app/(dashboard)/categories/_forms/EditModal';
import CreateModal from '@/app/(dashboard)/categories/_forms/CreateModal';
import { setTitle } from '@/store/slices/root';
import { Button, Datatable } from '@codenteq/interfeys';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

export default function CategoryPage() {
    const dispatch: AppDispatch = useDispatch();
    const [pagePaginate, setPagePaginate] = useState<number>(1);
    const [search, setSearch] = useState<string>('');
    const [openCreateModal, setOpenCreateModal] = useState<boolean>(false);
    const [openEditModal, setOpenEditModal] = useState<boolean>(false);
    const [id, setId] = useState<number | null>(null);

    const { categories, meta, isLoading } = useSelector(
        state => state.category,
    );

    const handleDelete = (id: number) => {
        confirm('Emin misiniz?') && dispatch(deleteCategory(id));
    };

    const handleEdit = (id: number) => {
        setOpenEditModal(true);
        setId(id);
    };

    useEffect(() => {
        dispatch(setTitle('Kategoriler'));
        dispatch(getCategories(pagePaginate, search));
    }, [dispatch, pagePaginate, search]);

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
                data={categories}
                isLoading={isLoading}
                meta={meta}
                pagePaginate={pagePaginate}
                setPagePaginate={setPagePaginate}
                setSearch={setSearch}
                tableTopRightHeader={
                    <Button
                        type={'button'}
                        label={'Oluştur'}
                        onClick={() => setOpenCreateModal(true)}
                    />
                }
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
