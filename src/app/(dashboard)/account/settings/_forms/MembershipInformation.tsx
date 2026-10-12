'use client';

import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import toast from 'react-hot-toast';
import { AppDispatch, useDispatch, useSelector } from '@/store';
import React, { useEffect } from 'react';
import { deleteUser, getUser, updateUser } from '@/store/slices/account';
import { IMembershipInformationForm } from '@/types/IAccount';
import Gender from '@/enums/gender';
import { Button, InfoCard, Input, Label, Select } from '@codenteq/interfeys';
import Link from 'next/link';
import { ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline';
import moment from 'moment';

const UserUpdateSchema: yup.ObjectSchema<IMembershipInformationForm> = yup
    .object()
    .shape({
        full_name: yup.string().required('Required'),
        address: yup.string(),
        gender: yup.string().required('Required'),
        birth_date: yup.string().required('Required'),
    });

export default function MembershipInformation() {
    const dispatch: AppDispatch = useDispatch();
    const { user, isLoading } = useSelector(state => state.user);

    const {
        handleSubmit,
        register,
        formState: { errors, isDirty },
    } = useForm<IMembershipInformationForm>({
        resolver: yupResolver(UserUpdateSchema),
        values: {
            full_name: user?.full_name || '',
            address: user?.address || '',
            /*avatar: user?.avatar,*/
            gender: user?.gender || '',
            birth_date: moment(user?.birth_date).format('YYYY-MM-DD') || '',
        },
    });

    const onSubmit = (data: IMembershipInformationForm) => {
        data.birth_date = moment(data.birth_date).format('YYYY-MM-DD');
        dispatch(updateUser(data))
            .then(() => {
                toast.success('Başarıyla güncellendi!');
            })
            .catch((err: any) => {
                toast.error(err?.response?.data?.message);
            });
    };

    useEffect(() => {
        dispatch(getUser());
    }, [dispatch]);

    const handleDelete = () => {
        confirm('Emin misiniz?') && dispatch(deleteUser());
    };

    return (
        <>
            <div className="mt-16">
                <div className="mb-6">
                    <h3>Profil bilgileri</h3>
                    <Label>
                        İmtihan’daki deneyiminizi en iyi seviyede tutabilmemiz
                        için gereken bilgilerinizi buradan düzenleyebilirsiniz.
                    </Label>
                </div>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="grid gap-4 mb-6 lg:grid-cols-2">
                        <div>
                            <Input
                                {...register('full_name')}
                                type="text"
                                id="full_name"
                                label="Tam adınız"
                                className="block mt-1 w-full"
                                messages={errors.full_name?.message}
                            />
                        </div>

                        <div className="w-full">
                            <Select
                                {...register('gender')}
                                id="gender"
                                label="Cinsiyet"
                                className="block mt-1"
                                placeholder="Choose"
                                messages={errors.gender?.message}>
                                <option value={Gender.MALE}>Erkek</option>
                                <option value={Gender.FEMALE}>Kadın</option>
                            </Select>
                        </div>

                        <div className="w-full">
                            <Input
                                {...register('address')}
                                type="text"
                                id="address"
                                label="Adres"
                                className="block mt-1 w-full"
                                messages={errors.address?.message}
                            />
                        </div>

                        <div className="w-full">
                            <Input
                                {...register('birth_date')}
                                type="date"
                                id="birth_date"
                                label="Doğum tarihi"
                                className="block mt-1 w-full"
                                messages={errors.birth_date?.message}
                            />
                        </div>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                        <button
                            onClick={() => handleDelete()}
                            className="underline text-sm text-red-600 hover:text-red-400">
                            Hesabımı sil
                        </button>

                        <Button
                            isLoading={isLoading}
                            type={'submit'}
                            disabled={!isDirty}
                            label={'Kaydet'}
                        />
                    </div>
                </form>

                <div className="mt-4">
                    <h3 className="text-zinc-700 dark:text-zinc-400 font-semibold text-xl mb-2.5">
                        Sorularınız mı var?
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        <InfoCard className="max-w-sm p-6 bg-zinc-50 dark:bg-zinc-950">
                            <p className="mb-5 text-base text-zinc-900 dark:text-zinc-400">
                                Oturumu nasıl kapatabilirim?
                            </p>
                            <Link
                                href="https://support.imtihantech.com/account-help#oturumu-kapatma"
                                target="_blank"
                                className="inline-flex items-center text-blue-500 hover:text-blue-400">
                                Detaylı bilgi
                                <ArrowTopRightOnSquareIcon className="w-4 h-4 ml-1.5" />
                            </Link>
                        </InfoCard>
                    </div>
                </div>
            </div>
        </>
    );
}
