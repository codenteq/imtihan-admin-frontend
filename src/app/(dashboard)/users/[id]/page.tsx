'use client';

import React, { useEffect } from 'react';
import { AppDispatch, useDispatch, useSelector } from '@/store';
import { setTitle } from '@/store/slices/root';
import { Button, Input, Select, Switch } from '@codenteq/interfeys';
import Role from '@/enums/role';
import { useForm } from 'react-hook-form';
import { IUserForm } from '@/types/IUser';
import { yupResolver } from '@hookform/resolvers/yup';
import { getUser, updateUser } from '@/store/slices/user';
import toast from 'react-hot-toast';
import * as yup from 'yup';
import Gender from '@/enums/gender';
import EducationLevel from '@/enums/education-level';
import { useParams } from 'next/navigation';
import moment from 'moment';

const UserUpdateSchema: yup.ObjectSchema<IUserForm> = yup.object().shape({
    full_name: yup.string().required('Required'),
    email: yup.string().required('Required'),
    phone: yup
        .string()
        .matches(/^(\d{12})$/, 'Enter a valid phone number')
        .required('Required'),
    gender: yup.string().required('Required'),
    education_level: yup.string(),
    birth_date: yup.string().required('Required'),
    is_active: yup.boolean().required('Required'),
    role: yup.string().required('Required'),
});

export default function UserEditPage() {
    const dispatch: AppDispatch = useDispatch();
    const { id } = useParams();
    const userId: number = parseInt(id.toString(), 10);
    const { user, isLoading } = useSelector(state => state.user);

    const {
        handleSubmit,
        register,
        formState: { errors, isDirty },
    } = useForm<IUserForm>({
        resolver: yupResolver(UserUpdateSchema),
        values: {
            full_name: user?.full_name || '',
            gender: user?.gender || '',
            email: user?.email || '',
            phone: user?.phone || '',
            education_level: user?.education_level || '',
            birth_date: moment(user?.birth_date).format('YYYY-MM-DD') || '',
            role: user?.role || Role.STUDENT,
            is_active: user?.is_active || false,
        },
    });

    const onSubmit = (data: IUserForm) => {
        dispatch(updateUser(userId, data))
            .then(() => {
                toast.success('Başarıyla güncellendi!');
            })
            .catch(err => {
                toast.error(err?.response?.data?.message);
            });
    };

    useEffect(() => {
        if (id) {
            dispatch(getUser(userId));
        }
        dispatch(setTitle('Düzenle'));
    }, [id]);
    return (
        <>
            <main>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="flex items-center justify-between my-4">
                        <div className="mt-3">
                            <Switch
                                type={'checkbox'}
                                {...register('is_active')}
                                id="is_active"
                                label="Aktif için kontrol edin"
                                defaultChecked={true}
                            />
                        </div>
                    </div>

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

                        <div>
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

                        <div>
                            <Input
                                {...register('email')}
                                type="email"
                                id="email"
                                label="Eposta"
                                className="block mt-1 w-full"
                                messages={errors.email?.message}
                            />
                        </div>

                        <div className="w-full">
                            <Input
                                {...register('phone')}
                                type="tel"
                                id="phone"
                                label="Telefon"
                                minLength={9}
                                maxLength={12}
                                className="block my-1 w-full"
                                helpText={
                                    'Ülke kodu ile birlikte (901234567890)'
                                }
                                messages={errors.phone?.message}
                            />
                        </div>

                        <div>
                            <Select
                                {...register('education_level')}
                                id="education_level"
                                label="Eğitim Seviyesi"
                                className="block mt-1"
                                placeholder="Choose"
                                messages={errors.education_level?.message}>
                                <option value={EducationLevel.PRIMARY}>
                                    İlkokul
                                </option>
                                <option value={EducationLevel.MIDDLE}>
                                    Orta okul
                                </option>
                                <option value={EducationLevel.HIGH}>
                                    Lise
                                </option>
                                <option value={EducationLevel.UNIVERSITY}>
                                    Üniversite
                                </option>
                            </Select>
                        </div>

                        <div className="w-full">
                            <Input
                                {...register('birth_date')}
                                type="date"
                                id="birth_date"
                                label="Doğum Tarihi"
                                className="block mt-1 w-full"
                                messages={errors.birth_date?.message}
                            />
                        </div>

                        <div>
                            <Select
                                {...register('role')}
                                id="role"
                                label="Rol"
                                className="block mt-1"
                                placeholder="Choose"
                                messages={errors.role?.message}>
                                <option value={Role.ADMIN}>Yönetici</option>
                                <option value={Role.STUDENT}>Abone</option>
                            </Select>
                        </div>
                    </div>
                    <div className="flex justify-end w-full">
                        <Button
                            isLoading={isLoading}
                            type={'submit'}
                            label={'Kaydet'}
                            disabled={!isDirty}
                        />
                    </div>
                </form>
            </main>
        </>
    );
}
