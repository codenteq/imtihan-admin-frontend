'use client';

import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { AppDispatch, useDispatch, useSelector } from '@/store';
import {
    getPaymentSetting,
    updatePaymentSetting,
} from '@/store/slices/payment-setting';
import toast from 'react-hot-toast';
import { useEffect } from 'react';
import { IPaymentSettingForm } from '@/types/IPayment';
import { Button, Input, Modal, Switch } from '@codenteq/interfeys';

interface IEditModalProps {
    open: boolean;
    // eslint-disable-next-line no-unused-vars
    setIsOpen: (value: boolean) => void;
    id: number;
}

const PaymentSettingUpdateSchema: yup.ObjectSchema<IPaymentSettingForm> = yup
    .object()
    .shape({
        price: yup.number().required('Required'),
        is_default: yup.boolean().required(),
    });

export default function EditModal({ open, setIsOpen, id }: IEditModalProps) {
    const dispatch: AppDispatch = useDispatch();
    const { paymentSetting, isLoading } = useSelector(
        state => state.paymentSetting,
    );

    const {
        handleSubmit,
        register,
        formState: { errors, isDirty },
    } = useForm<IPaymentSettingForm>({
        resolver: yupResolver(PaymentSettingUpdateSchema),
        values: {
            price: paymentSetting?.price || 0,
            is_default: paymentSetting?.is_default || false,
        },
    });

    const onSubmit = (data: IPaymentSettingForm) => {
        dispatch(updatePaymentSetting(id, data))
            .then(() => {
                toast.success('Başarıyla güncellendi!');
                setIsOpen(false);
            })
            .catch((err: any) => {
                toast.error(err?.response?.data?.message);
            });
    };

    useEffect(() => {
        if (id) {
            dispatch(getPaymentSetting(id));
        }
    }, [id]);

    return (
        <>
            {open && (
                <Modal title="Düzenle" isOpen={open} setIsOpen={setIsOpen}>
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
                        </div>
                        <div className="flex justify-end w-full">
                            <Button
                                isLoading={isLoading}
                                type={'submit'}
                                disabled={!isDirty}
                                label={'Kaydet'}
                            />
                        </div>
                    </form>
                </Modal>
            )}
        </>
    );
}
