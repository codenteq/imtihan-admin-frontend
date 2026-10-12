'use client';

import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { AppDispatch, useDispatch, useSelector } from '@/store';
import { getCategories, postCategory } from '@/store/slices/category';
import toast from 'react-hot-toast';
import React, { useEffect, useState } from 'react';
import { getLanguages } from '@/store/slices/language';
import { ICategoryForm, ICategoryResponse } from '@/types/ICategory';
import { ILanguageResponse } from '@/types/ILanguage';
import {
    Button,
    Input,
    Modal,
    Select,
    Switch,
    Textarea,
} from '@codenteq/interfeys';

interface ICreateModalProps {
    open: boolean;
    // eslint-disable-next-line no-unused-vars
    setIsOpen: (value: boolean) => void;
}

const CategoryCreateSchema: yup.ObjectSchema<ICategoryForm> = yup
    .object()
    .shape({
        name: yup.string().required('Required'),
        description: yup.string().required('Required'),
        parent_id: yup.number(),
        language_id: yup.number().required('Required'),
    });

export default function CreateModal({ open, setIsOpen }: ICreateModalProps) {
    const {
        handleSubmit,
        register,
        formState: { errors },
        reset,
    } = useForm<ICategoryForm>({ resolver: yupResolver(CategoryCreateSchema) });
    const [mainCategoryChecked, setMainCategoryChecked] = useState(true);

    const dispatch: AppDispatch = useDispatch();

    const { languages } = useSelector(state => state.language);
    const { categories, isLoading } = useSelector(state => state.category);

    const onSubmit = (data: ICategoryForm) => {
        dispatch(postCategory(data))
            .then(() => {
                toast.success('Başarıyla oluşturuldu!');
                setIsOpen(false);
                reset();
            })
            .catch(err => {
                toast.error(err?.response?.data?.message);
            });
    };

    useEffect(() => {
        dispatch(getLanguages());
        dispatch(getCategories());
    }, []);

    return (
        <>
            {open && (
                <Modal title="Oluştur" isOpen={open} setIsOpen={setIsOpen}>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="flex items-center justify-between my-4">
                            <div className="mt-3 w-full">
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
                        <div className="flex items-center justify-between my-4">
                            <div className="mt-3 w-full">
                                <Textarea
                                    {...register('description')}
                                    id="description"
                                    label="Açıklama"
                                    className="block mt-1 w-full"
                                    messages={errors.description?.message}
                                />
                            </div>
                        </div>
                        <div className="flex items-center justify-between my-4">
                            <div className="mt-3">
                                <Switch
                                    type={'checkbox'}
                                    id="checkbox"
                                    label="Ana Kategori"
                                    onChange={() =>
                                        setMainCategoryChecked(
                                            !mainCategoryChecked,
                                        )
                                    }
                                    checked={mainCategoryChecked}
                                />
                            </div>
                        </div>

                        {!mainCategoryChecked && (
                            <div className="flex items-center justify-between my-4">
                                <div className="mt-3 w-full">
                                    <Select
                                        {...register('parent_id')}
                                        id="parent_id"
                                        label="Üst Kategori"
                                        className="block mt-1"
                                        placeholder="Choose"
                                        messages={errors.parent_id?.message}>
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
                        )}

                        <div className="flex items-center justify-between my-4">
                            <div className="mt-3 w-full">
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
                        <div className="flex items-center justify-end mt-4">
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
