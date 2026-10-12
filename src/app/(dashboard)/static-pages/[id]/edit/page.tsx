'use client';

import { AppDispatch, useDispatch, useSelector } from '@/store';
import toast from 'react-hot-toast';
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { getStaticPage, updateStaticPage } from '@/store/slices/static-page';
import { useEffect } from 'react';
import TextEditor from '@/components/TextEditor';
import { IStaticPageForm } from '@/types/IStaticPage';
import { useParams } from 'next/navigation';
import { setTitle } from '@/store/slices/root';
import { Button, Input } from '@codenteq/interfeys';

const StaticPageUpdateSchema: yup.ObjectSchema<IStaticPageForm> = yup
    .object()
    .shape({
        name: yup.string().required('Required'),
        content: yup.string().required('Required'),
    });

export default function Edit() {
    const { id } = useParams();
    const staticPageId: number = parseInt(id.toString(), 10);
    const dispatch: AppDispatch = useDispatch();
    const { staticPage, isLoading } = useSelector(state => state.staticPage);

    const onSubmit = (data: IStaticPageForm) => {
        dispatch(updateStaticPage(staticPageId, data))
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
    } = useForm<IStaticPageForm>({
        resolver: yupResolver(StaticPageUpdateSchema),
        values: {
            name: staticPage?.name || '',
            content: staticPage?.content || '',
        },
    });

    useEffect(() => {
        if (id) {
            dispatch(getStaticPage(staticPageId));
        }
        dispatch(setTitle('Düzenle'));
    }, [id]);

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

                <div>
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
                </div>

                <div className="mt-5">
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
                </div>
            </form>
        </>
    );
}
