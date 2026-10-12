'use client';

import { AppDispatch, useDispatch, useSelector } from '@/store';
import toast from 'react-hot-toast';
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { postStaticPage } from '@/store/slices/static-page';
import TextEditor from '@/components/TextEditor';
import { IStaticPageForm } from '@/types/IStaticPage';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { setTitle } from '@/store/slices/root';
import { Button, Input } from '@codenteq/interfeys';

const StaticPageCreateSchema: yup.ObjectSchema<IStaticPageForm> = yup
    .object()
    .shape({
        name: yup.string().required('Required'),
        content: yup.string().required('Required'),
    });

export default function StaticPageCreate() {
    const dispatch: AppDispatch = useDispatch();
    const { push } = useRouter();

    const { isLoading } = useSelector(state => state.staticPage);

    const {
        handleSubmit,
        register,
        setValue,
        getValues,
        formState: { errors },
    } = useForm<IStaticPageForm>({
        resolver: yupResolver(StaticPageCreateSchema),
    });

    const onSubmit = (data: IStaticPageForm) => {
        dispatch(postStaticPage(data))
            .then(() => {
                toast.success('Başarıyla oluşturuldu!');
                push('/static-pages');
            })
            .catch(err => {
                toast.error(err?.response?.data?.message);
            });
    };

    useEffect(() => {
        dispatch(setTitle('Oluştur'));
    }, [dispatch]);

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

                <div>
                    <div>
                        <Input
                            {...register('name')}
                            id="name"
                            label="Adı"
                            type="text"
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
