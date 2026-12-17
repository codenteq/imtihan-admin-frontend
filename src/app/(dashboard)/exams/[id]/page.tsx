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
import { getExamType, updateExamType } from '@/store/slices/exam-type';
import { getLanguages } from '@/store/slices/language';
import { getTreeCategories } from '@/store/slices/category';
import toast from 'react-hot-toast';
import * as yup from 'yup';
import { useParams } from 'next/navigation';

const ExamTypeUpdateSchema: yup.ObjectSchema<IExamTypeForm> = yup
    .object()
    .shape({
        name: yup.string().required('Required'),
        language_id: yup.number().required('Required'),
        question_categories: yup.array().required('Required'),
    });

export default function ExamEditPage() {
    const dispatch: AppDispatch = useDispatch();
    const { id } = useParams();
    const examId: number = parseInt(id.toString(), 10);
    const [isLoading, setIsLoading] = useState(false);
    const [selectedCategories, setSelectedCategories] = useState<number[]>([]);

    const { languages } = useSelector(state => state.language);
    const { categories } = useSelector(state => state.category);
    const { examType } = useSelector(state => state.examType);

    const {
        handleSubmit,
        register,
        formState: { errors },
        setValue,
        reset,
    } = useForm<IExamTypeForm>({
        resolver: yupResolver(ExamTypeUpdateSchema),
        defaultValues: {
            name: '',
            language_id: 0,
            question_categories: [],
        },
    });

    const onSubmit = (data: IExamTypeForm) => {
        setIsLoading(true);
        dispatch(updateExamType(examId, data))
            .then(() => {
                toast.success('Başarıyla güncellendi!');
            })
            .catch(err => {
                toast.error(err?.response?.data?.message);
            })
            .finally(() => {
                setIsLoading(false);
            });
    };

    useEffect(() => {
        setValue('question_categories', selectedCategories);
    }, [selectedCategories, setValue]);

    useEffect(() => {
        dispatch(getExamType(examId));
        dispatch(getLanguages());
        dispatch(getTreeCategories());
    }, [dispatch, examId, id]);

    useEffect(() => {
        if (examType) {
            const cats = Array.isArray(examType.question_categories)
                ? examType.question_categories
                : [];
            setSelectedCategories(cats);
            reset({
                name: examType.name || '',
                language_id: examType.language?.id || 0,
                question_categories: cats,
            });
        }
    }, [examType, reset]);

    useEffect(() => {
        dispatch(setTitle('Düzenle'));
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
                            selectedCategories={selectedCategories}
                            setSelectedCategories={setSelectedCategories}
                            categories={categories}
                        />
                    </div>
                </form>
            </main>
        </>
    );
}
