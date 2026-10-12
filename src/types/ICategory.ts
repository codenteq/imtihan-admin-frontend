export interface ICategoryResponse {
    id: number;
    name: string;
    description: string;
    parent_id: number;
    children: ICategoryResponse[];
    children_tree?: ICategoryResponse[];
    language_id: number;
}

export interface ICategoryForm {
    name: string;
    description: string;
    parent_id?: number | null;
    language_id: number;
}
