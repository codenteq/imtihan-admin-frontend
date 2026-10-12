'use client';

import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import React, { useState } from 'react';
import { Button, Input, Modal, Textarea } from '@codenteq/interfeys';
import { createSubscriptionProductAPI } from '@/services/subscription';
import { useSWRConfig } from 'swr';

interface ICreateModalProps {
    open: boolean;
    setIsOpen: (value: boolean) => void;
}

interface IProductForm {
    name: string;
    description: string;
}

const ProductCreateSchema: yup.ObjectSchema<IProductForm> = yup
    .object()
    .shape({
        name: yup.string().required('Gerekli'),
        description: yup.string().required('Gerekli'),
    });

export default function CreateModal({ open, setIsOpen }: ICreateModalProps) {
    const {
        handleSubmit,
        register,
        formState: { errors },
        reset,
    } = useForm<IProductForm>({ resolver: yupResolver(ProductCreateSchema) });
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const { mutate } = useSWRConfig();

    const onSubmit = (data: IProductForm) => {
        setIsLoading(true);
        createSubscriptionProductAPI(data)
            .then(() => {
                toast.success('Ürün başarıyla oluşturuldu!');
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
                <Modal title="Ürün Oluştur" isOpen={open} setIsOpen={setIsOpen}>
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
                                label={'Kaydet'}
                            />
                        </div>
                    </form>
                </Modal>
            )}
        </>
    );
}
