'use client';

import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { AppDispatch, useDispatch, useSelector } from '@/store';
import toast from 'react-hot-toast';
import { IPaymentCouponForm } from '@/types/IPayment';
import { postPaymentCoupon } from '@/store/slices/payment-coupon';
import { Button, Input, Modal } from '@codenteq/interfeys';
import moment from 'moment/moment';

interface ICreateModalProps {
    open: boolean;
    // eslint-disable-next-line no-unused-vars
    setIsOpen: (value: boolean) => void;
}

const PaymentCouponCreateSchema: yup.ObjectSchema<IPaymentCouponForm> = yup
    .object()
    .shape({
        code: yup.string().required('Required'),
        discount: yup.number().required('Required'),
        start_date: yup.string().required('Required'),
        end_date: yup.string().required('Required'),
    });

export default function CreateModal({ open, setIsOpen }: ICreateModalProps) {
    const {
        handleSubmit,
        register,
        formState: { errors },
    } = useForm<IPaymentCouponForm>({
        resolver: yupResolver(PaymentCouponCreateSchema),
    });

    const dispatch: AppDispatch = useDispatch();
    const { isLoading } = useSelector(state => state.paymentCoupon);

    const onSubmit = (data: IPaymentCouponForm) => {
        moment(data.start_date).format('YYYY-MM-DD');
        dispatch(postPaymentCoupon(data))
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
                        <div className="grid gap-4 mb-6 lg:grid-cols-2">
                            <div>
                                <Input
                                    {...register('code')}
                                    type="text"
                                    id="code"
                                    label="Kodu"
                                    className="block mt-1 w-full"
                                    messages={errors.code?.message}
                                />
                            </div>
                            <div>
                                <Input
                                    {...register('discount')}
                                    type="number"
                                    id="discount"
                                    label="İndirim"
                                    className="block mt-1 w-full"
                                    messages={errors.discount?.message}
                                />
                            </div>
                            <div>
                                <Input
                                    {...register('start_date')}
                                    type="date"
                                    id="start_date"
                                    label="Başlangıç tarihi"
                                    className="block mt-1 w-full"
                                    messages={errors.start_date?.message}
                                />
                            </div>
                            <div>
                                <Input
                                    {...register('end_date')}
                                    type="date"
                                    id="end_date"
                                    label="Bitiş tarihi"
                                    className="block mt-1 w-full"
                                    messages={errors.end_date?.message}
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
