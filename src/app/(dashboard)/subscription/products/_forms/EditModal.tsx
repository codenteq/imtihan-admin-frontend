'use client';

import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import React, { useEffect, useState } from 'react';
import { Button, Input, Modal, Textarea } from '@codenteq/interfeys';
import { getSubscriptionProductAPI, updateSubscriptionProductAPI } from '@/services/subscription';
import { useSWRConfig } from 'swr';

interface IEditModalProps {
    open: boolean;
    setIsOpen: (value: boolean) => void;
    id: string;
}

interface IProductForm {
    name: string;
    description: string;
}

const ProductEditSchema: yup.ObjectSchema<IProductForm> = yup
    .object()
    .shape({
        name: yup.string().required('Gerekli'),
        description: yup.string().required('Gerekli'),
    });

export default function EditModal({ open, setIsOpen, id }: IEditModalProps) {
    const {
        handleSubmit,
        register,
        formState: { errors },
        reset,
        setValue,
    } = useForm<IProductForm>({ resolver: yupResolver(ProductEditSchema) });
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const { mutate } = useSWRConfig();

    useEffect(() => {
        if (open && id) {
            getSubscriptionProductAPI(id).then((res: any) => {
                setValue('name', res.name);
                setValue('description', res.description);
            });
        }
    }, [open, id, setValue]);

    const onSubmit = (data: IProductForm) => {
        setIsLoading(true);
        updateSubscriptionProductAPI(id, data)
            .then(() => {
                toast.success('Ürün başarıyla güncellendi!');
                setIsOpen(false);
                reset();
                mutate(key => Array.isArray(key) && key[0] === '/api/admin/subscription/products');
            })
            .catch(err => {
                toast.error(err?.response?.data?.message || 'Bir hata oluştu');
            })
            .finally(() => {
                setIsLoading(false);
            });
    };

    return (
        <>
            {open && (
                <Modal title="Ürün Düzenle" isOpen={open} setIsOpen={setIsOpen}>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="flex items-center justify-between my-4">
                            <div className="mt-3 w-full">
                                <Input
                                    {...register('name')}
                                    type="text"
                                    id="name"
                                    label="Adı"
                                    className="block mt-1 w-full"
                                    messages={errors.name?.message}
                                />
                            </div>
                        </div>
                        <div className="flex items-center justify-between my-4">
                            <div className="mt-3 w-full">
                                <Textarea
                                    {...register('description')}
                                    id="description"
                                    label="Açıklama"
                                    className="block mt-1 w-full"
                                    messages={errors.description?.message}
                                />
                            </div>
                        </div>
                        
                        <div className="flex items-center justify-end mt-4">
                            <Button
                                isLoading={isLoading}
                                type={'submit'}
                                label={'Güncelle'}
                            />
                        </div>
                    </form>
                </Modal>
            )}
        </>
    );
}
