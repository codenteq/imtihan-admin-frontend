export interface IUserResponse {
    id: number;
    full_name: string;
    phone: string;
    email: string;
    gender: string;
    education_level: string;
    birth_date: Date | null;
    address: string | null;
    is_active: boolean;
    role: string;
}

export interface IUserForm {
    full_name: string;
    phone: string;
    email: string;
    gender: string;
    education_level?: string;
    birth_date: string | null;
    is_active: boolean;
    role: string;
}
