'use client';

import { AppDispatch, useDispatch, useSelector } from '@/store';
import toast from 'react-hot-toast';
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { getLesson, updateLesson } from '@/store/slices/lesson';
import React, { useEffect } from 'react';
import { getLanguages } from '@/store/slices/language';
import { getCategories } from '@/store/slices/category';
import TextEditor from '@/components/TextEditor';
import { ILessonForm } from '@/types/ILesson';
import { useParams } from 'next/navigation';
import { ICategoryResponse } from '@/types/ICategory';
import { ILanguageResponse } from '@/types/ILanguage';
import { setTitle } from '@/store/slices/root';
import { Button, Input, Select } from '@codenteq/interfeys';

const LessonUpdateSchema: yup.ObjectSchema<ILessonForm> = yup.object().shape({
    name: yup.string().required('Required'),
    content: yup.string().required('Required'),
    category_id: yup.number().required('Required'),
    language_id: yup.number().required('Required'),
});

export default function Edit() {
    const { id } = useParams();
    const lessonId: number = parseInt(id.toString(), 10);
    const dispatch: AppDispatch = useDispatch();
    const { lesson, isLoading } = useSelector(state => state.lesson);
    const { languages } = useSelector(state => state.language);
    const { categories } = useSelector(state => state.category);

    const onSubmit = (data: ILessonForm) => {
        dispatch(updateLesson(lessonId, data))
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
    } = useForm<ILessonForm>({
        resolver: yupResolver(LessonUpdateSchema),
        values: {
            name: lesson?.name || '',
            content: lesson?.content || '',
            category_id: lesson?.category_id || 0,
            language_id: lesson?.language_id || 0,
        },
    });

    useEffect(() => {
        if (id) {
            dispatch(getLesson(lessonId));
            dispatch(getLanguages());
            dispatch(getCategories());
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
                        type="submit"
                        disabled={!isDirty}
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
