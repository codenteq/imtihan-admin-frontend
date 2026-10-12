'use client';

import { AppDispatch, useDispatch, useSelector } from '@/store';
import toast from 'react-hot-toast';
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { postLesson } from '@/store/slices/lesson';
import React, { useEffect, useState } from 'react';
import { getLanguages } from '@/store/slices/language';
import { getCategories } from '@/store/slices/category';
import { ILessonForm } from '@/types/ILesson';
import { ILanguageResponse } from '@/types/ILanguage';
import { ICategoryResponse } from '@/types/ICategory';
import { useRouter } from 'next/navigation';
import { setTitle } from '@/store/slices/root';
import { Button, Input, Select } from '@codenteq/interfeys';
import TextEditor from '@/components/TextEditor';

const LessonCreateSchema: yup.ObjectSchema<ILessonForm> = yup.object().shape({
    name: yup.string().required('Required'),
    content: yup.string().required('Required'),
    category_id: yup.number().required('Required'),
    language_id: yup.number().required('Required'),
});

export default function Create() {
    const dispatch: AppDispatch = useDispatch();
    const { push } = useRouter();
    const { languages } = useSelector(state => state.language);
    const { categories } = useSelector(state => state.category);
    const [isLoading, setIsLoading] = useState(false);

    const {
        handleSubmit,
        register,
        setValue,
        getValues,
        formState: { errors },
    } = useForm<ILessonForm>({ resolver: yupResolver(LessonCreateSchema) });

    const onSubmit = (data: ILessonForm) => {
        setIsLoading(true);
        dispatch(postLesson(data))
            .then(() => {
                toast.success('Başarıyla oluşturuldu!');
                push('/lessons');
            })
            .catch(err => {
                toast.error(err?.response?.data?.message);
            });
    };

    useEffect(() => {
        dispatch(setTitle('Oluştur'));
        dispatch(getLanguages());
    }, [dispatch]);

    useEffect(() => {
        dispatch(getCategories());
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

                <div className="grid gap-4 mb-6 lg:grid-cols-2">
                    <div>
                        <Select
                            {...register('category_id')}
                            id="category_id"
                            label="Kategori"
                            className="block mt-1"
                            placeholder="Choose"
                            messages={errors.category_id?.message}>
                            {categories.map((category: ICategoryResponse) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </Select>
                    </div>
                    <div>
                        <Select
                            {...register('language_id')}
                            id="language_id"
                            label="Dil"
                            className="block mt-1"
                            placeholder="Choose"
                            messages={errors.language_id?.message}>
                            {languages.map((language: ILanguageResponse) => (
                                <option key={language.id} value={language.id}>
                                    {language.name}
                                </option>
                            ))}
                        </Select>
                    </div>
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
