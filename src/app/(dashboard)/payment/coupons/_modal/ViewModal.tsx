'use client';

import { AppDispatch, useDispatch, useSelector } from '@/store';
import { useEffect } from 'react';
import { getPaymentCoupon } from '@/store/slices/payment-coupon';
import { Modal } from '@codenteq/interfeys';

interface IViewModalProps {
    open: boolean;
    // eslint-disable-next-line no-unused-vars
    setIsOpen: (value: boolean) => void;
    id: number;
}

export default function ViewModal({ open, setIsOpen, id }: IViewModalProps) {
    const { paymentCoupon, isLoading } = useSelector(
        state => state.paymentCoupon,
    );
    const dispatch: AppDispatch = useDispatch();

    useEffect(() => {
        if (id) {
            dispatch(getPaymentCoupon(id));
        }
    }, [dispatch, id]);

    return (
        <>
            {open && (
                <Modal title="Görüntüle" isOpen={open} setIsOpen={setIsOpen}>
                    <div className="bg-white p-8 dark:bg-black">
                        {isLoading ? (
                            <div
                                role="status"
                                className="max-w-sm animate-pulse">
                                <div className="h-2.5 bg-gray-200 rounded-full dark:bg-gray-700 w-48 mb-4" />
                                <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-700 max-w-[360px] mb-2.5" />
                            </div>
                        ) : (
                            <div className="text-lg">
                                <p>
                                    {paymentCoupon?.code} (%
                                    {paymentCoupon?.discount})
                                </p>
                                <p>
                                    (
                                    {paymentCoupon?.start_date.toLocaleDateString()}
                                    ) to (
                                    {paymentCoupon?.end_date.toLocaleDateString()}
                                    )
                                </p>
                            </div>
                        )}
                    </div>
                </Modal>
            )}
        </>
    );
}
