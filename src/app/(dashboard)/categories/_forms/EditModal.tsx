'use client';

import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { AppDispatch, useDispatch, useSelector } from '@/store';
import {
    getCategories,
    getCategory,
    updateCategory,
} from '@/store/slices/category';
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

interface IEditModalProps {
    open: boolean;
    // eslint-disable-next-line no-unused-vars
    setIsOpen: (value: boolean) => void;
    id: number;
}

const CategoryUpdateSchema: yup.ObjectSchema<ICategoryForm> = yup
    .object()
    .shape({
        name: yup.string().required('Required'),
        description: yup.string().required('Required'),
        parent_id: yup.number().nullable(),
        language_id: yup.number().required('Required'),
    });

export default function EditModal({ open, setIsOpen, id }: IEditModalProps) {
    const dispatch: AppDispatch = useDispatch();

    const { languages } = useSelector(state => state.language);
    const { categories, category, isLoading } = useSelector(
        state => state.category,
    );

    const {
        handleSubmit,
        register,
        formState: { errors, isDirty },
    } = useForm<ICategoryForm>({
        resolver: yupResolver(CategoryUpdateSchema),
        values: {
            name: category?.name || '',
            description: category?.description || '',
            parent_id: category?.parent_id || null,
            language_id: category?.language_id || 0,
        },
    });

    const [mainCategoryChecked, setMainCategoryChecked] =
        useState<boolean>(true);
    const onSubmit = (data: ICategoryForm) => {
        console.log('data', data);
        dispatch(updateCategory(id, data))
            .then(() => {
                toast.success('Başarıyla güncellendi!');
                setIsOpen(false);
            })
            .catch(err => {
                toast.error(err?.response?.data?.message);
            });
    };

    useEffect(() => {
        dispatch(getCategory(id));
        dispatch(getLanguages());
        dispatch(getCategories());
    }, [id]);

    useEffect(() => {
        setMainCategoryChecked(category?.parent_id === null);
    }, [category, languages]);

    return (
        <>
            {open && (
                <Modal title="Düzenle" isOpen={open} setIsOpen={setIsOpen}>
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
                                disabled={!isDirty}
                                label={'Kaydet'}
                            />
                        </div>
                    </form>
                </Modal>
            )}
        </>
    );
}
