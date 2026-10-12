'use client';

import * as yup from 'yup';
import { AppDispatch, useDispatch, useSelector } from '@/store';
import { useEffect } from 'react';
import {
    getAnnouncement,
    updateAnnouncement,
} from '@/store/slices/announcement';
import toast from 'react-hot-toast';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import createImageUrl from '@/lib/image';
import Image from 'next/image';
import TextEditor from '@/components/TextEditor';
import { useParams } from 'next/navigation';
import { IAnnouncementForm } from '@/types/IAnnouncement';
import { setTitle } from '@/store/slices/root';
import { Button, Input } from '@codenteq/interfeys';

const AnnouncementUpdateSchema: yup.ObjectSchema<IAnnouncementForm> = yup
    .object()
    .shape({
        name: yup.string().required('Required'),
        content: yup.string().required('Required'),
        src: yup
            .mixed()
            .test(
                'src',
                'You need to provide a file',
                (value: any) => value.length > 0,
            ),
    });

export default function AnnouncementEditPage() {
    const { id } = useParams();
    const announcementId: number = parseInt(id.toString(), 10);
    const dispatch: AppDispatch = useDispatch();
    const { announcement, isLoading } = useSelector(
        state => state.announcement,
    );

    const onSubmit = (data: IAnnouncementForm) => {
        const formData = new FormData();

        if (typeof data.src[0] === 'object') {
            formData.append('src', data.src[0]);
        }

        for (const key in data) {
            if (key !== 'src') {
                const dataKey = data[key as keyof IAnnouncementForm];
                formData.append(key, dataKey);
            }
        }

        dispatch(updateAnnouncement(announcementId, formData))
            .then(() => {
                toast.success('Başarıyla güncellendi!');
            })
            .catch(err => {
                toast.error(err?.response?.data?.message);
            });
    };

    const {
        register,
        handleSubmit,
        setValue,
        getValues,
        formState: { errors, isDirty },
    } = useForm<IAnnouncementForm>({
        resolver: yupResolver(AnnouncementUpdateSchema),
        values: {
            src: announcement?.src,
            name: announcement?.name || '',
            content: announcement?.content || '',
        },
    });

    useEffect(() => {
        if (!id) return;
        dispatch(getAnnouncement(announcementId));
        dispatch(setTitle('Düzenle'));
    }, [dispatch, id]);

    return (
        <>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="flex items-center justify-between my-4">
                    <div className="mt-3" />
                    <Button
                        isLoading={isLoading}
                        type={'submit'}
                        disabled={!isDirty}
                        label={'Kaydet'}
                    />
                </div>

                <Image
                    src={createImageUrl(announcement?.src || '')}
                    width={96}
                    height={96}
                    alt={announcement?.name || ''}
                    className="border rounded-full"
                />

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
