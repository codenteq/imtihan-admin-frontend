export interface IAnnouncementResponse {
    id: number;
    name: string;
    content: string;
    src: string;
}

export interface IAnnouncementForm {
    name: string;
    content: string;
    src?: any | null;
}
