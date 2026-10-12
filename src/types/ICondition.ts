export interface IConditionResponse {
    id: number;
    name: string;
    exam_type_id: number;
    exam_type: number;
    exam_type_category_id: number;
    condition_category: string;
    value: number;
    is_active: boolean;
}

export interface IConditionForm {
    name: string;
    exam_type_id: number;
    exam_type_category_id?: number | null;
    condition_category: string;
    value: number;
    is_active: boolean;
}
