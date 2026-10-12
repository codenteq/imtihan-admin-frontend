'use client';

import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { AppDispatch, useDispatch } from '@/store';
import { postPaymentSetting } from '@/store/slices/payment-setting';
import toast from 'react-hot-toast';
import { IPaymentSettingForm } from '@/types/IPayment';
import { useState } from 'react';
import { Button, Input, Modal, Switch } from '@codenteq/interfeys';

interface ICreateModalProps {
    open: boolean;
    // eslint-disable-next-line no-unused-vars
    setIsOpen: (value: boolean) => void;
}

const PaymentSettingCreateSchema: yup.ObjectSchema<IPaymentSettingForm> = yup
    .object()
    .shape({
        price: yup.number().required('Required'),
        is_default: yup.boolean().required(),
    });

export default function CreateModal({ open, setIsOpen }: ICreateModalProps) {
    const {
        handleSubmit,
        register,
        formState: { errors },
    } = useForm<IPaymentSettingForm>({
        resolver: yupResolver(PaymentSettingCreateSchema),
    });

    const dispatch: AppDispatch = useDispatch();
    const [isLoading, setIsLoading] = useState(false);

    const onSubmit = (data: IPaymentSettingForm) => {
        setIsLoading(true);
        dispatch(postPaymentSetting(data))
            .then(() => {
                toast.success('Başarıyla oluşturuldu!');
                setIsOpen(false);
            })
            .catch(err => {
                toast.error(err?.response?.data?.message);
            });
    };

    return (
        <>
            {open && (
                <Modal title="Oluştur" isOpen={open} setIsOpen={setIsOpen}>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="flex items-center justify-between my-4">
                            <div className="mt-3">
                                <Switch
                                    type={'checkbox'}
                                    id="is_default"
                                    label="Aktif için kontrol edin"
                                    {...register('is_default')}
                                    defaultValue={1}
                                />
                            </div>
                        </div>

                        <div className="mb-6">
                            <div>
                                <Input
                                    {...register('price')}
                                    type="number"
                                    id="price"
                                    label="Fiyat"
                                    className="block mt-1 w-full"
                                    messages={errors.price?.message}
                                />
                            </div>
                        </div>
                        <div className="flex justify-end w-full">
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
