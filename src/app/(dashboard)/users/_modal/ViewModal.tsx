'use client';

import { AppDispatch, useDispatch, useSelector } from '@/store';
import React, { useEffect } from 'react';
import { getUser } from '@/store/slices/user';
import { Avatar, Label, Modal } from '@codenteq/interfeys';
import moment from 'moment/moment';

interface IViewModalProps {
    open: boolean;
    // eslint-disable-next-line no-unused-vars
    setIsOpen: (value: boolean) => void;
    id: number;
}

export default function ViewModal({ open, setIsOpen, id }: IViewModalProps) {
    const { user, isLoading } = useSelector(state => state.user);
    const dispatch: AppDispatch = useDispatch();

    const userSplit: string =
        user?.full_name
            .split(' ')
            .map((name: string) => name[0])
            .join('') || '';

    useEffect(() => {
        if (id) {
            dispatch(getUser(id));
        }
    }, [dispatch, id]);

    return (
        <>
            {open && (
                <Modal
                    title={user?.full_name || ''}
                    isOpen={open}
                    setIsOpen={setIsOpen}>
                    <div className="bg-white dark:bg-black">
                        {isLoading ? (
                            <div
                                role="status"
                                className="max-w-sm animate-pulse">
                                <div className="h-2.5 bg-gray-200 rounded-full dark:bg-gray-700 w-48 mb-4" />
                                <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-700 max-w-[360px] mb-2.5" />
                            </div>
                        ) : (
                            <>
                                <div className="">
                                    <Avatar
                                        className="flex items-center space-x-4"
                                        letter={userSplit}
                                        name={user?.full_name}
                                    />
                                </div>
                                <div className="mt-10 space-y-4">
                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label>Telefon</Label>
                                            <p className="font-medium">
                                                {user?.phone}
                                            </p>
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Cinsiyet</Label>
                                            <p className="font-medium">
                                                {user?.gender}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label>Email</Label>
                                            <p className="font-medium">
                                                {user?.email}
                                            </p>
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Eğitim Seviyesi</Label>
                                            <p className="font-medium">
                                                {user?.education_level}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Doğum Tarihi</Label>
                                        <p className="font-medium">
                                            {moment(user?.birth_date)
                                                .format('DD MMMM YYYY')
                                                .toUpperCase()}
                                        </p>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </Modal>
            )}
        </>
    );
}
