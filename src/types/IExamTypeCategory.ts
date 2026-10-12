import { ICategoryResponse } from '@/types/ICategory';

export interface IExamTypeCategoryResponse {
    id: number;
    exam_type_id: number;
    question_category: ICategoryResponse;
}
