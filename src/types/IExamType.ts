import { ILanguageResponse } from '@/types/ILanguage';

export interface IExamTypeResponse {
    id: number;
    name: string;
    language: ILanguageResponse;
    question_categories?: number[];
    created_at: string;
    updated_at: string;
}

export interface IExamTypeForm {
    name: string;
    language_id: number;
    question_categories: number[];
}
