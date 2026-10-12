'use client';

import { AppDispatch, useDispatch, useSelector } from '@/store';
import { deleteLanguage, getLanguages } from '@/store/slices/language';
import { PencilSquareIcon, TrashIcon } from '@heroicons/react/24/outline';
import { useEffect, useState } from 'react';
import CreateModal from '@/app/(dashboard)/languages/_forms/CreateModal';
import EditModal from '@/app/(dashboard)/languages/_forms/EditModal';
import { setTitle } from '@/store/slices/root';
import { Button, Datatable } from '@codenteq/interfeys';

export default function LanguagePage() {
    const dispatch: AppDispatch = useDispatch();
    const [pagePaginate, setPagePaginate] = useState<number>(1);
    const [search, setSearch] = useState<string>('');
    const [openCreateModal, setOpenCreateModal] = useState<boolean>(false);
    const [openEditModal, setOpenEditModal] = useState<boolean>(false);
    const [id, setId] = useState<number | null>(null);

    const { languages, meta, isLoading } = useSelector(state => state.language);

    const handleDelete = (id: number) => {
        if (window?.confirm('Emin misiniz?')) {
            dispatch(deleteLanguage(id));
        }
    };

    const handleEdit = (id: number) => {
        setOpenEditModal(true);
        setId(id);
    };

    const columns = [
        {
            Header: 'Adı',
            accessor: 'name',
        },
        {
            Header: 'Kodu',
            accessor: 'code',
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

    useEffect(() => {
        dispatch(setTitle('Diller'));
        dispatch(getLanguages(pagePaginate, search));
    }, [dispatch, pagePaginate, search]);

    return (
        <>
            <Datatable
                columns={columns}
                data={languages}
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
                <EditModal
                    open={openEditModal}
                    setIsOpen={setOpenEditModal}
                    id={id}
                />
            )}
        </>
    );
}
