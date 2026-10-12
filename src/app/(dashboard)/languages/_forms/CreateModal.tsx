import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { AppDispatch, useDispatch } from '@/store';
import { postLanguage } from '@/store/slices/language';
import toast from 'react-hot-toast';
import { ILanguageForm } from '@/types/ILanguage';
import { useState } from 'react';
import { Button, Input, Modal, Switch } from '@codenteq/interfeys';

const LanguageCreateSchema: yup.ObjectSchema<ILanguageForm> = yup
    .object()
    .shape({
        name: yup.string().required('Required'),
        code: yup.string().required('Required'),
        is_active: yup.boolean().required(),
    });

interface ICreateModalProps {
    open: boolean;
    // eslint-disable-next-line no-unused-vars
    setIsOpen(value: boolean): void;
}

export default function CreateModal({ open, setIsOpen }: ICreateModalProps) {
    const dispatch: AppDispatch = useDispatch();
    const [isLoading, setIsLoading] = useState(false);

    const {
        handleSubmit,
        register,
        formState: { errors },
    } = useForm<ILanguageForm>({
        resolver: yupResolver(LanguageCreateSchema),
    });

    const onSubmit = (data: ILanguageForm) => {
        setIsLoading(true);
        dispatch(postLanguage(data))
            .then(() => {
                toast.success('Başarıyla oluşturuldu!');
                setIsOpen(false);
            })
            .catch((err: any) => {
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
                                label={'Kaydet'}
                            />
                        </div>
                    </form>
                </Modal>
            )}
        </>
    );
}
