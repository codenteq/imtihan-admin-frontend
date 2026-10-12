'use client';

import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { AppDispatch, useDispatch, useSelector } from '@/store';
import { getLanguage, updateLanguage } from '@/store/slices/language';
import toast from 'react-hot-toast';
import { useEffect, useState } from 'react';
import { ILanguageForm } from '@/types/ILanguage';
import { Button, Input, Modal, Switch } from '@codenteq/interfeys';

const LanguageUpdateSchema: yup.ObjectSchema<ILanguageForm> = yup
    .object()
    .shape({
        is_active: yup.boolean().required('Required'),
        name: yup.string().required('Required'),
        code: yup.string().required('Required'),
    });

interface IEditModalProps {
    open: boolean;
    // eslint-disable-next-line no-unused-vars
    setIsOpen(value: boolean): void;
    id: number;
}

export default function EditModal({ open, setIsOpen, id }: IEditModalProps) {
    const dispatch: AppDispatch = useDispatch();
    const { language } = useSelector(state => state.language);
    const [isLoading, setIsLoading] = useState(false);

    const {
        handleSubmit,
        register,
        formState: { errors, isDirty },
    } = useForm<ILanguageForm>({
        resolver: yupResolver(LanguageUpdateSchema),
        values: {
            name: language?.name || '',
            code: language?.code || '',
            is_active: language?.is_active || false,
        },
    });

    const onSubmit = (data: ILanguageForm) => {
        setIsLoading(true);
        dispatch(updateLanguage(id, data))
            .then(() => {
                toast.success('Başarıyla güncellendi!');
                setIsOpen(false);
            })
            .catch(err => {
                toast.error(err?.response?.data?.message);
            });
    };

    useEffect(() => {
        dispatch(getLanguage(id));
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
                                    id="is_active"
                                    label="Aktif için kontrol edin"
                                    {...register('is_active')}
                                    defaultValue={1}
                                />
                            </div>
                        </div>

                        <div className="grid gap-4 mb-6 lg:grid-cols-2">
                            <div>
                                <Input
                                    {...register('name')}
                                    type="text"
                                    id="name"
                                    label="Adı"
                                    className="block mt-1 w-full"
                                    messages={errors.name?.message}
                                />
                            </div>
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
