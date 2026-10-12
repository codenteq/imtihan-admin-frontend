'use client';

import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import React, { useState } from 'react';
import { Button, Input, Modal, Select } from '@codenteq/interfeys';
import { createSubscriptionPlanAPI, getSubscriptionProductsAPI } from '@/services/subscription';
import useSWR, { useSWRConfig } from 'swr';

interface ICreateModalProps {
    open: boolean;
    setIsOpen: (value: boolean) => void;
}

interface IPlanForm {
    product_reference_code: string;
    name: string;
    price: number;
    currency_code: string;
    payment_interval: string;
    plan_payment_type: string;
    payment_interval_count: number;
    recurrence_count: number;
    trial_period_days?: number;
}

const PlanCreateSchema: yup.ObjectSchema<IPlanForm> = yup
    .object()
    .shape({
        product_reference_code: yup.string().required('Gerekli'),
        name: yup.string().required('Gerekli'),
        price: yup.number().typeError('Geçerli bir sayı girin').min(0, 'Sıfırdan büyük olmalı').required('Gerekli'),
        currency_code: yup.string().oneOf(['TRY', 'USD', 'EUR', 'GBP', 'IRR']).required('Gerekli'),
        payment_interval: yup.string().oneOf(['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY']).required('Gerekli'),
        plan_payment_type: yup.string().oneOf(['RECURRING']).required('Gerekli'),
        payment_interval_count: yup.number().typeError('Geçerli bir sayı girin').min(1, 'En az 1 olmalı').required('Gerekli'),
        recurrence_count: yup.number().typeError('Geçerli bir sayı girin').min(1, 'En az 1 olmalı').required('Gerekli'),
        trial_period_days: yup.number().typeError('Geçerli bir sayı girin').min(0, 'Geçerli bir sayı girin'),
    });

export default function CreateModal({ open, setIsOpen }: ICreateModalProps) {
    const {
        handleSubmit,
        register,
        formState: { errors },
        reset,
    } = useForm<IPlanForm>({ 
        resolver: yupResolver(PlanCreateSchema),
        defaultValues: {
            currency_code: 'TRY',
            payment_interval: 'MONTHLY',
            plan_payment_type: 'RECURRING',
            payment_interval_count: 1,
            recurrence_count: 12,
            trial_period_days: 0,
        }
    });
    
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const { mutate } = useSWRConfig();
    
    const { data: productsData } = useSWR(
        ['/api/admin/subscription/products', 'all'],
        () => getSubscriptionProductsAPI(1) // Assuming first page covers it for now, or you can implement a separate fetch all endpoint
    );

    const onSubmit = (data: IPlanForm) => {
        setIsLoading(true);
        createSubscriptionPlanAPI(data)
            .then(() => {
                toast.success('Plan başarıyla oluşturuldu!');
                setIsOpen(false);
                reset();
                mutate(key => Array.isArray(key) && key[0] === '/api/admin/subscription/plans');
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
                <Modal title="Plan Oluştur" isOpen={open} setIsOpen={setIsOpen}>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="flex items-center justify-between my-4 gap-4">
                            <div className="w-full">
                                <Select
                                    {...register('product_reference_code')}
                                    id="product_reference_code"
                                    label="Ürün"
                                    className="block mt-1 w-full"
                                    placeholder="Ürün Seçin"
                                    messages={errors.product_reference_code?.message}>
                                    {productsData?.data?.map(
                                        (product) => (
                                            <option
                                                key={product.referenceCode}
                                                value={product.referenceCode}>
                                                {product.name}
                                            </option>
                                        ),
                                    )}
                                </Select>
                            </div>
                            <div className="w-full">
                                <Input
                                    {...register('name')}
                                    type="text"
                                    id="name"
                                    label="Plan Adı"
                                    className="block mt-1 w-full"
                                    messages={errors.name?.message}
                                />
                            </div>
                        </div>
                        
                        <div className="flex items-center justify-between my-4 gap-4">
                            <div className="w-full">
                                <Input
                                    {...register('price')}
                                    type="number"
                                    step="0.01"
                                    id="price"
                                    label="Fiyat"
                                    className="block mt-1 w-full"
                                    messages={errors.price?.message}
                                />
                            </div>
                            <div className="w-full">
                                <Select
                                    {...register('currency_code')}
                                    id="currency_code"
                                    label="Para Birimi"
                                    className="block mt-1 w-full"
                                    messages={errors.currency_code?.message}>
                                    <option value="TRY">TRY</option>
                                    <option value="USD">USD</option>
                                    <option value="EUR">EUR</option>
                                </Select>
                            </div>
                        </div>

                        <div className="flex items-center justify-between my-4 gap-4">
                            <div className="w-full">
                                <Select
                                    {...register('payment_interval')}
                                    id="payment_interval"
                                    label="Ödeme Sıklığı (Aralık)"
                                    className="block mt-1 w-full"
                                    messages={errors.payment_interval?.message}>
                                    <option value="DAILY">Günlük</option>
                                    <option value="WEEKLY">Haftalık</option>
                                    <option value="MONTHLY">Aylık</option>
                                    <option value="YEARLY">Yıllık</option>
                                </Select>
                            </div>
                            <div className="w-full">
                                <Input
                                    {...register('payment_interval_count')}
                                    type="number"
                                    id="payment_interval_count"
                                    label="Aralık Sayısı (Örn: 1 Ay)"
                                    className="block mt-1 w-full"
                                    messages={errors.payment_interval_count?.message}
                                />
                            </div>
                        </div>
                        
                        <div className="flex items-center justify-between my-4 gap-4">
                            <div className="w-full">
                                <Input
                                    {...register('recurrence_count')}
                                    type="number"
                                    id="recurrence_count"
                                    label="Tekrar Sayısı"
                                    className="block mt-1 w-full"
                                    messages={errors.recurrence_count?.message}
                                />
                            </div>
                            <div className="w-full">
                                <Input
                                    {...register('trial_period_days')}
                                    type="number"
                                    id="trial_period_days"
                                    label="Deneme Süresi (Gün)"
                                    className="block mt-1 w-full"
                                    messages={errors.trial_period_days?.message}
                                />
                            </div>
                        </div>

                        <div className="hidden">
                            <Input
                                {...register('plan_payment_type')}
                                type="hidden"
                                id="plan_payment_type"
                                value="RECURRING"
                            />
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
