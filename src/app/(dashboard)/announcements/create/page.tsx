'use client';

import { AppDispatch, useDispatch, useSelector } from '@/store';
import toast from 'react-hot-toast';
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useEffect } from 'react';
import { postAnnouncement } from '@/store/slices/announcement';
import TextEditor from '@/components/TextEditor';
import { IAnnouncementForm } from '@/types/IAnnouncement';
import { useRouter } from 'next/navigation';
import { setTitle } from '@/store/slices/root';
import { Button, Input } from '@codenteq/interfeys';

const AnnouncementCreateSchema: yup.ObjectSchema<IAnnouncementForm> = yup
    .object()
    .shape({
        name: yup.string().required('Required'),
        content: yup.string().required('Required'),
        src: yup
            .mixed()
            .test('src', 'You need to provide a file', (value: any) => {
                if (value === undefined) return true;
                return value.length > 0;
            }),
    });

export default function AnnouncementCreatePage() {
    const router = useRouter();
    const dispatch: AppDispatch = useDispatch();

    const { isLoading } = useSelector(state => state.announcement);

    const {
        handleSubmit,
        register,
        setValue,
        getValues,
        reset,
        formState: { errors },
    } = useForm<IAnnouncementForm>({
        resolver: yupResolver<IAnnouncementForm>(AnnouncementCreateSchema),
    });

    const onSubmit = (data: IAnnouncementForm) => {
        const formData = new FormData();

        formData.append('src', data.src[0]);

        for (const key in data) {
            if (key !== 'src') {
                const dataKey = data[key as keyof IAnnouncementForm];
                formData.append(key, dataKey);
            }
        }

        dispatch(postAnnouncement(formData))
            .then(() => {
                toast.success('Başarıyla oluşturuldu!');
                router.push('/announcements');
            })
            .catch(err => {
                toast.error(err?.response?.data?.message);
            });
    };

    useEffect(() => {
        reset({ src: undefined });
        dispatch(setTitle('Oluştur'));
    }, []);

    return (
        <>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="flex items-center justify-between my-4">
                    <div className="mt-3" />
                    <Button
                        isLoading={isLoading}
                        type={'submit'}
                        label={'Kaydet'}
                    />
                </div>

                <div className="mb-3">
                    <Input
                        {...register('src')}
                        type="file"
                        className="border border-zinc-500 dark:border-zinc-500 block mt-1 w-full"
                        accept="image/*"
                        messages={
                            errors.src?.message &&
                            typeof errors.src?.message === 'string'
                                ? errors.src?.message
                                : ''
                        }
                    />
                </div>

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
                    <TextEditor
                        value={getValues('content') || ''}
                        label="İçerik"
                        onChange={content => {
                            setValue('content', content, {
                                shouldValidate: true,
                            });
                        }}
                        className="block mt-1 w-full"
                        messages={errors.content?.message}
                    />
                </div>
            </form>
        </>
    );
}
