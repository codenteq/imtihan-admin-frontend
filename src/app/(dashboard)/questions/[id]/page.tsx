'use client';

import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import toast from 'react-hot-toast';
import { MinusCircleIcon, PlusCircleIcon } from '@heroicons/react/24/outline';
import { AppDispatch, useDispatch, useSelector } from '@/store';
import { getLanguages } from '@/store/slices/language';
import { getCategories } from '@/store/slices/category';
import { getQuestion, updateQuestion } from '@/store/slices/question';
import { IOptionForm, IQuestionForm } from '@/types/IQuestion';
import { QuestionDifficulty } from '@/enums/question-difficulty';
import { ICategoryResponse } from '@/types/ICategory';
import { ILanguageResponse } from '@/types/ILanguage';
import createImageUrl from '@/lib/image';
import {
    Button,
    Input,
    Label,
    Radio,
    Select,
    Switch,
} from '@codenteq/interfeys';
import TextEditor from '@/components/TextEditor';
import QuestionStatus from '@/enums/question-status';

const QuestionEditSchema: yup.ObjectSchema<IQuestionForm> = yup.object().shape({
    name: yup.string().required('Required'),
    description: yup.string().required('Required'),
    language_id: yup.number().required('Required'),
    category_id: yup.number().required('Required'),
    is_image_option: yup.boolean().required('Required'),
    src: yup.mixed(),
    options: yup.mixed(),
    difficulty: yup.string().required('Required'),
    status: yup.string().required('Required'),
});

export default function QuestionEditPage() {
    const dispatch: AppDispatch = useDispatch();
    const { id } = useParams();
    const questionId = parseInt(id.toString(), 10);
    const [inputCount, setInputCount] = useState<number>(4);
    const [isQuestionImage, setIsQuestionImage] = useState<boolean>(false);
    const [isOptionImage, setIsOptionImage] = useState<boolean>(false);
    const [isCorrect, setIsCorrect] = useState<number | null>(null);

    const { languages } = useSelector(state => state.language);
    const { categories } = useSelector(state => state.category);
    const { question, isLoading } = useSelector(state => state.question);

    const {
        handleSubmit,
        register,
        setValue,
        getValues,
        formState: { errors, isDirty },
    } = useForm<IQuestionForm>({
        resolver: yupResolver(QuestionEditSchema),
        values: {
            name: question?.name || '',
            description: question?.description || '',
            language_id: question?.language.id || 0,
            category_id: question?.category.id || 0,
            is_image_option: question?.is_image_option || false,
            difficulty: question?.difficulty || '',
            status: question?.status || '',
            options: question?.options || [],
        },
    });

    const handleAddInput = () => {
        setInputCount(inputCount + 1);
    };

    const handleFileUploadRequest = (data: IQuestionForm) => {
        const formData = new FormData();

        if (data?.src) formData.append('src', data.src[0]);

        for (const key in data) {
            if (
                key !== 'src' &&
                key !== 'options' &&
                key !== 'is_image_option'
            ) {
                const dataKey = data[key as keyof IQuestionForm];
                formData.append(key, dataKey);
            }
        }

        if (isOptionImage) {
            data.options.forEach((option: IOptionForm, index: number) => {
                formData.append(`options[${index}][src]`, option.src[0]);
                if (index === isCorrect) {
                    formData.append(`options[${index}][is_correct]`, '1');
                }
            });
        } else {
            data.options.forEach((option: IOptionForm, index: number) => {
                formData.append(
                    `options[${index}][description]`,
                    option.description,
                );
                if (index === isCorrect) {
                    formData.append(`options[${index}][is_correct]`, '1');
                }
            });
        }

        formData.append('is_image_option', isOptionImage ? '1' : '0');

        return formData;
    };

    const onSubmit = (data: IQuestionForm) => {
        let formData: FormData | IQuestionForm = data;

        if (isQuestionImage || isOptionImage) {
            formData = handleFileUploadRequest(data);
        }

        dispatch(updateQuestion(questionId, formData))
            .then(() => {
                toast.success('Başarıyla güncellendi!');
            })
            .catch(err => {
                toast.error(err?.response?.data?.message);
            });
    };

    useEffect(() => {
        if (!id) return;

        dispatch(getLanguages());
        dispatch(getCategories());
        dispatch(getQuestion(questionId));
    }, [dispatch, questionId]);

    useEffect(() => {
        if (!id) return;

        const isCorrectIndex = question?.options?.findIndex(function (
            option: any,
        ) {
            return option.is_correct === true;
        });

        setIsOptionImage(question?.is_image_option || false);
        setIsCorrect(isCorrectIndex || null);
        setInputCount(question?.options?.length || 0);
    }, [question]);

    useEffect(() => {
        const options = getValues('options') as IOptionForm[];
        const updatedOptions = options.map((option, index) => ({
            ...option,
            is_correct: index === isCorrect,
        }));
        setValue('options', updatedOptions);
    }, [isCorrect, getValues, setValue]);

    return (
        <>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="flex items-center justify-end my-4">
                    <Button
                        isLoading={isLoading}
                        type={'submit'}
                        disabled={!isDirty}
                        label={'Kaydet'}
                    />
                </div>

                <div className="flex flex-col gap-4 mb-6">
                    <div>
                        <Input
                            type="text"
                            {...register('name')}
                            id="name"
                            label="Adı"
                            className="block mt-1 w-full"
                            messages={errors.name?.message}
                        />
                    </div>
                    <div className="w-full">
                        <Select
                            {...register('difficulty')}
                            id="difficulty"
                            label="Zorluk"
                            className="block mt-1"
                            placeholder="Choose"
                            messages={errors.difficulty?.message}>
                            <option value={QuestionDifficulty.EASY}>
                                Kolay
                            </option>
                            <option value={QuestionDifficulty.MEDIUM}>
                                Orta
                            </option>
                            <option value={QuestionDifficulty.HARD}>Zor</option>
                        </Select>
                    </div>
                    <div className="w-full">
                        <Select
                            {...register('status')}
                            id="status"
                            label="Soru Durumu"
                            className="block mt-1"
                            placeholder="Choose"
                            messages={errors.status?.message}>
                            <option value={QuestionStatus.DRAFT}>Taslak</option>
                            <option value={QuestionStatus.PENDING}>
                                Onaylanmayı bekliyor
                            </option>
                            <option value={QuestionStatus.PUBLISHED}>
                                Yayınlanmış
                            </option>
                        </Select>
                    </div>
                    <div>
                        <TextEditor
                            value={getValues('description') || ''}
                            label="Açıklama"
                            onChange={content => {
                                setValue('description', content, {
                                    shouldValidate: true,
                                });
                            }}
                            className="block mt-1 w-full"
                            messages={errors.description?.message}
                        />
                    </div>
                    <div className="flex flex-col items-center justify-between m-1">
                        <div className="mt-3 w-full">
                            <Switch
                                type={'checkbox'}
                                id="checkbox"
                                label="Soru resmi"
                                onChange={() =>
                                    setIsQuestionImage(!isQuestionImage)
                                }
                                checked={isQuestionImage}
                            />
                        </div>
                        {isQuestionImage && (
                            <div className="mt-3 w-full">
                                <Input
                                    {...register('src')}
                                    type="file"
                                    className="border border-zinc-500 dark:border-zinc-500 block mt-1 w-full"
                                    accept="image/*"
                                />
                            </div>
                        )}
                    </div>

                    <div className="flex w-full gap-x-4">
                        <div className="w-full">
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
                        <div className="w-full">
                            <Select
                                {...register('category_id')}
                                id="category_id"
                                label="Kategori"
                                className="block mt-1"
                                placeholder="Choose"
                                messages={errors.category_id?.message}>
                                {categories.map(
                                    (category: ICategoryResponse) => (
                                        <option
                                            key={category.id}
                                            value={category.id}>
                                            {category.name}
                                        </option>
                                    ),
                                )}
                            </Select>
                        </div>
                    </div>

                    <div className="mt-3 w-full">
                        <Switch
                            type={'checkbox'}
                            {...register('is_image_option')}
                            id="is_image_option"
                            label="Seçenek resmi"
                            onChange={() => setIsOptionImage(!isOptionImage)}
                            checked={isOptionImage}
                        />
                    </div>

                    {isOptionImage ? (
                        <>
                            {Array.from({ length: inputCount }).map(
                                (_, index: number) => (
                                    <div
                                        key={index}
                                        className="flex items-end gap-x-4 gap-y-10">
                                        <div className="w-full">
                                            <Image
                                                width={100}
                                                height={100}
                                                src={createImageUrl(
                                                    question?.options[index]
                                                        ?.src || '',
                                                )}
                                                alt="option"
                                            />
                                            <Input
                                                {...register(
                                                    `options[${index}].src` as any,
                                                )}
                                                label={`Seçenek ${index + 1}`}
                                                type="file"
                                                className="border border-zinc-500 dark:border-zinc-500 block mt-1 w-full"
                                                accept="image/*"
                                                messages={
                                                    errors.options?.message &&
                                                    typeof errors.options
                                                        ?.message === 'string'
                                                        ? errors.options
                                                              ?.message
                                                        : ''
                                                }
                                            />
                                        </div>
                                        <Label
                                            htmlFor={`is_correct_${index}`}
                                            className="inline-flex items-center">
                                            <Radio
                                                type={'radio'}
                                                id={`is_correct_${index}`}
                                                {...register(
                                                    `options.${index}.is_correct`,
                                                )}
                                                onClick={() =>
                                                    setIsCorrect(index)
                                                }
                                                checked={isCorrect === index}
                                                className="form-radio w-10 h-10 mt-4"
                                            />
                                        </Label>
                                    </div>
                                ),
                            )}
                        </>
                    ) : (
                        <>
                            {Array.from({ length: inputCount }).map(
                                (_, index) => (
                                    <div
                                        key={index}
                                        className="w-full flex items-center gap-x-4">
                                        <div className="w-full">
                                            <Input
                                                {...register(
                                                    `options.${index}.description`,
                                                )}
                                                label={`Seçenek ${index + 1}`}
                                                type="text"
                                                className="block mt-1 w-full"
                                                messages={
                                                    errors.options?.message &&
                                                    typeof errors.options
                                                        ?.message === 'string'
                                                        ? errors.options
                                                              ?.message
                                                        : ''
                                                }
                                            />
                                        </div>
                                        <label
                                            htmlFor={`is_correct_${index}`}
                                            className="inline-flex items-center">
                                            <Radio
                                                type={'radio'}
                                                id={`is_correct_${index}`}
                                                {...register(
                                                    `options.${index}.is_correct`,
                                                )}
                                                onClick={() =>
                                                    setIsCorrect(index)
                                                }
                                                checked={isCorrect === index}
                                                className="form-radio w-10 h-10 mt-4"
                                            />
                                        </label>
                                    </div>
                                ),
                            )}
                        </>
                    )}
                </div>

                <div className="w-full flex flex-r justify-center items-center">
                    <MinusCircleIcon
                        className="w-9 h-9 text-zinc-900 dark:text-zinc-500 cursor-pointer"
                        onClick={() => setInputCount(inputCount - 1)}
                    />
                    <PlusCircleIcon
                        className="w-9 h-9 text-zinc-900 dark:text-zinc-500 cursor-pointer"
                        onClick={handleAddInput}
                    />
                </div>
            </form>
        </>
    );
}
