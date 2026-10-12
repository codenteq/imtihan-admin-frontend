import { ICategoryResponse } from '@/types/ICategory';
import { ILanguageResponse } from '@/types/ILanguage';

export interface IQuestionResponse {
    id: number;
    name: string;
    description: string;
    category: ICategoryResponse;
    is_image_option: boolean;
    options: IOptionResponse[];
    src: File | null;
    language: ILanguageResponse;
    difficulty: string;
    status: string;
}

interface IOptionResponse {
    id: number;
    description: string;
    is_correct: boolean;
    src: string | null;
}

export interface IQuestionForm {
    name: string;
    description: string;
    category_id: number;
    is_image_option: boolean;
    options?: any;
    src?: string | null;
    language_id: number;
    difficulty: string;
    status: string;
}

export interface IOptionForm {
    id?: number;
    description: string;
    is_correct: boolean;
    src: string;
}
