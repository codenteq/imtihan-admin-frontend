'use client';

import React, { useEffect, useState } from 'react';
import { AppDispatch, useDispatch, useSelector } from '@/store';
import { setTitle } from '@/store/slices/root';
import { Button, Input, Select } from '@codenteq/interfeys';
import { ILanguageResponse } from '@/types/ILanguage';
import CategoryTree from '@/app/(dashboard)/exams/_forms/CategoryTree';
import { useForm } from 'react-hook-form';
import { IExamTypeForm } from '@/types/IExamType';
import { yupResolver } from '@hookform/resolvers/yup';
import { postExamType } from '@/store/slices/exam-type';
import toast from 'react-hot-toast';
import { getLanguages } from '@/store/slices/language';
import { getTreeCategories } from '@/store/slices/category';
import * as yup from 'yup';
import { useRouter } from 'next/navigation';

const ExamTypeCreateSchema: yup.ObjectSchema<IExamTypeForm> = yup
    .object()
    .shape({
        name: yup.string().required('Required'),
        language_id: yup.number().required('Required'),
        question_categories: yup.array().required('Required'),
    });

export default function ExamCreatePage() {
    const dispatch: AppDispatch = useDispatch();
    const { push } = useRouter();
    const [selectedCategories, setSelectedCategories] = useState<number[]>([]);

    const { languages } = useSelector(state => state.language);
    const { categories } = useSelector(state => state.category);
    const { isLoading } = useSelector(state => state.examType);

    const {
        handleSubmit,
        register,
        formState: { errors },
        setValue,
    } = useForm<IExamTypeForm>({
        resolver: yupResolver(ExamTypeCreateSchema),
    });

    const onSubmit = (data: IExamTypeForm) => {
        dispatch(postExamType(data))
            .then(() => {
                toast.success('Başarıyla oluşturuldu!');
                push('/exams');
            })
            .catch((err: any) => {
                toast.error(err?.response?.data?.message);
            });
    };

    useEffect(() => {
        dispatch(getLanguages());
        dispatch(getTreeCategories());
    }, []);

    useEffect(() => {
        setValue('question_categories', selectedCategories);
    }, [selectedCategories]);

    useEffect(() => {
        dispatch(setTitle('Oluştur'));
    }, [dispatch]);
    return (
        <>
            <main>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="flex justify-end w-full">
                        <Button
                            isLoading={isLoading}
                            type={'submit'}
                            label={'Kaydet'}
                        />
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
                            <Select
                                {...register('language_id')}
                                id="language_id"
                                label="Dil"
                                className="block mt-1"
                                placeholder="Choose"
                                messages={errors.language_id?.message}>
                                {languages.map(
                                    (language: ILanguageResponse) => (
                                        <option
                                            key={language.id}
                                            value={language.id}>
                                            {language.name}
                                        </option>
                                    ),
                                )}
                            </Select>
                        </div>
                    </div>
                    <div>
                        <CategoryTree
                            setSelectedCategories={setSelectedCategories}
                            categories={categories}
                        />
                    </div>
                </form>
            </main>
        </>
    );
}
