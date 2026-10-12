export interface ILessonResponse {
    id: number;
    name: string;
    content: string;
    category_id: number;
    language_id: number;
}

export interface ILessonForm {
    name: string;
    content: string;
    category_id: number;
    language_id: number;
}
