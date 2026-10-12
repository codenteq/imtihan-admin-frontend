'use client';

import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import React, { useEffect, useState } from 'react';
import { Button, Input, Modal, Select } from '@codenteq/interfeys';
import { getSubscriptionPlanAPI, getSubscriptionProductsAPI, updateSubscriptionPlanAPI } from '@/services/subscription';
import useSWR, { useSWRConfig } from 'swr';

interface IEditModalProps {
    open: boolean;
    setIsOpen: (value: boolean) => void;
    id: string;
}

interface IPlanForm {
    name: string;
    trial_period_days?: number;
}

const PlanEditSchema: yup.ObjectSchema<IPlanForm> = yup
    .object()
    .shape({
        name: yup.string().required('Gerekli'),
        trial_period_days: yup.number().typeError('Geçerli bir sayı girin').min(0, 'Geçerli bir sayı girin'),
    });

export default function EditModal({ open, setIsOpen, id }: IEditModalProps) {
    const {
        handleSubmit,
        register,
        formState: { errors },
        reset,
        setValue,
    } = useForm<IPlanForm>({ 
        resolver: yupResolver(PlanEditSchema),
    });
    
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const { mutate } = useSWRConfig();
    
    useEffect(() => {
        if (open && id) {
            getSubscriptionPlanAPI(id).then((res: any) => {
                setValue('name', res.name);
                setValue('trial_period_days', res.trialPeriodDays || 0);
            });
        }
    }, [open, id, setValue]);

    const onSubmit = (data: IPlanForm) => {
        setIsLoading(true);
        updateSubscriptionPlanAPI(id, data)
            .then(() => {
                toast.success('Plan başarıyla güncellendi!');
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
                <Modal title="Plan Düzenle" isOpen={open} setIsOpen={setIsOpen}>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="flex items-center justify-between my-4 gap-4">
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
                                    {...register('trial_period_days')}
                                    type="number"
                                    id="trial_period_days"
                                    label="Deneme Süresi (Gün)"
                                    className="block mt-1 w-full"
                                    messages={errors.trial_period_days?.message}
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
