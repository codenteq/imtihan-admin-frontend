export interface IStaticPageResponse {
    id: number;
    name: string;
    content: string;
    created_at: Date | any;
    updated_at: Date;
}

export interface IStaticPageForm {
    name: string;
    content: string;
}
