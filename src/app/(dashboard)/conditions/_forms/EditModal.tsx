'use client';

import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { AppDispatch, useDispatch, useSelector } from '@/store';
import { getCondition, updateCondition } from '@/store/slices/condition';
import toast from 'react-hot-toast';
import React, { useEffect } from 'react';
import { IConditionForm } from '@/types/ICondition';
import { Button, Input, Modal, Select, Switch } from '@codenteq/interfeys';
import { IExamTypeResponse } from '@/types/IExamType';
import { IExamTypeCategoryResponse } from '@/types/IExamTypeCategory';
import ConditionCategory from '@/enums/condition-category';
import { getExamTypeCategories } from '@/store/slices/exam-type-category';

interface IEditModalProps {
    open: boolean;
    // eslint-disable-next-line no-unused-vars
    setIsOpen: (value: boolean) => void;
    id: number;
}

const ConditionUpdateSchema: yup.ObjectSchema<IConditionForm> = yup
    .object()
    .shape({
        name: yup.string().required('Required'),
        exam_type_id: yup.number().required('Required'),
        exam_type_category_id: yup.number().nullable(),
        condition_category: yup.string().required('Required'),
        value: yup.number().required('Required'),
        is_active: yup.boolean().required('Required'),
    });

export default function EditModal({ open, setIsOpen, id }: IEditModalProps) {
    const dispatch: AppDispatch = useDispatch();
    const { condition, isLoading } = useSelector(state => state.condition);
    const { examTypes } = useSelector(state => state.examType);
    const { examTypeCategories } = useSelector(state => state.examTypeCategory);

    const {
        handleSubmit,
        register,
        setValue,
        formState: { errors, isDirty },
    } = useForm<IConditionForm>({
        resolver: yupResolver(ConditionUpdateSchema),
        values: {
            name: condition?.name || '',
            exam_type_id: condition?.exam_type_id || 0,
            exam_type_category_id: condition?.exam_type_category_id,
            condition_category: condition?.condition_category || '',
            value: condition?.value || 0,
            is_active: condition?.is_active || false,
        },
    });

    const onSubmit = (data: IConditionForm) => {
        dispatch(updateCondition(id, data))
            .then(() => {
                toast.success('Başarıyla güncellendi!');
                setIsOpen(false);
            })
            .catch(err => {
                toast.error(err?.response?.data?.message);
            });
    };

    const handleExamTypeChange = (event: any) => {
        const selectedExamTypeId = event.target.value;
        dispatch(getExamTypeCategories(selectedExamTypeId));
    };

    useEffect(() => {
        if (id) {
            dispatch(getCondition(id));
        }
    }, [id]);

    useEffect(() => {
        if (condition) {
            dispatch(getExamTypeCategories(condition.exam_type_id));
            setValue('exam_type_category_id', condition.exam_type_category_id);
        }
    }, [condition]);

    return (
        <>
            {open && (
                <Modal title="Düzenle" isOpen={open} setIsOpen={setIsOpen}>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="flex items-center justify-between my-4">
                            <div className="mt-3">
                                <Switch
                                    type={'checkbox'}
                                    id="is_active"
                                    label="Aktif için kontrol edin"
                                    {...register('is_active')}
                                    defaultValue={1}
                                />
                            </div>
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
                                <Input
                                    {...register('value')}
                                    type="number"
                                    id="value"
                                    label="Değer"
                                    className="block mt-1 w-full"
                                    messages={errors.value?.message}
                                />
                            </div>

                            <div className="w-full">
                                <Select
                                    {...register('exam_type_id')}
                                    id="exam_type_id"
                                    label="Sınav Tipi"
                                    onChange={handleExamTypeChange}
                                    className="block mt-1"
                                    placeholder="Choose"
                                    messages={errors.exam_type_id?.message}>
                                    {examTypes.map(
                                        (examType: IExamTypeResponse) => (
                                            <option
                                                key={examType.id}
                                                value={examType.id}>
                                                {examType.name}
                                            </option>
                                        ),
                                    )}
                                </Select>
                            </div>

                            <div className="w-full">
                                <Select
                                    {...register('exam_type_category_id')}
                                    id="exam_type_category_id"
                                    label="Sınav Tipi Kategorisi"
                                    className="block mt-1"
                                    placeholder="Choose"
                                    messages={
                                        errors.exam_type_category_id?.message
                                    }>
                                    {examTypeCategories.map(
                                        (
                                            examTypeCategory: IExamTypeCategoryResponse,
                                        ) => (
                                            <option
                                                key={examTypeCategory.id}
                                                value={examTypeCategory.id}>
                                                {
                                                    examTypeCategory
                                                        .question_category.name
                                                }
                                            </option>
                                        ),
                                    )}
                                </Select>
                            </div>

                            <div className="w-full">
                                <Select
                                    {...register('condition_category')}
                                    id="condition_category"
                                    label="Koşul Kategorisi"
                                    className="block mt-1"
                                    placeholder="Choose"
                                    messages={
                                        errors.condition_category?.message
                                    }>
                                    <option value={ConditionCategory.MAX_SCORE}>
                                        Maksimum puan
                                    </option>
                                    <option value={ConditionCategory.LENGTH}>
                                        Soru adedi
                                    </option>
                                    <option value={ConditionCategory.TİME}>
                                        Zaman
                                    </option>
                                    <option
                                        value={ConditionCategory.PENALTY_RATİO}>
                                        Ceza oranı
                                    </option>
                                </Select>
                            </div>
                        </div>
                        <div className="flex justify-end w-full">
                            <Button
                                isLoading={isLoading}
                                type={'submit'}
                                label={'Kaydet'}
                                disabled={!isDirty}
                            />
                        </div>
                    </form>
                </Modal>
            )}
        </>
    );
}
