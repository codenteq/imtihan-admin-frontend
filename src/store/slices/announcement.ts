import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AppDispatch } from '@/store';
import axios from '@/lib/axios';
import { IAnnouncementResponse } from '@/types/IAnnouncement';
import { IBasePaginate, IPaginate } from '@/types/IPaginate';

interface IAnnouncementState {
    isLoading: boolean;
    announcements: IAnnouncementResponse[];
    announcement: IAnnouncementResponse | null;
    meta: IBasePaginate;
}

const initialState: IAnnouncementState = {
    isLoading: false,
    announcements: [],
    announcement: null,
    meta: {
        current_page: 1,
        last_page: 1,
        total: 0,
        links: {},
        from: 0,
        to: 0,
    },
};

const slice = createSlice({
    name: 'announcement',
    initialState,

    reducers: {
        startLoading: state => {
            state.isLoading = true;
        },
        endLoading: state => {
            state.isLoading = false;
        },
        getAnnouncements: (
            state,
            action: PayloadAction<IPaginate<IAnnouncementResponse>>,
        ) => {
            state.isLoading = false;
            state.announcements = action.payload.data || [];
            state.meta = {
                current_page: action.payload.current_page,
                last_page: action.payload.last_page,
                total: action.payload.total,
                links: action.payload.links,
                from: action.payload.from,
                to: action.payload.to,
            };
        },
        getAnnouncement: (
            state,
            action: PayloadAction<IAnnouncementResponse>,
        ) => {
            state.isLoading = false;
            state.announcement = action.payload;
        },
        postAnnouncement: (
            state,
            action: PayloadAction<IAnnouncementResponse>,
        ) => {
            state.isLoading = false;
            state.announcements = [action.payload, ...state.announcements];
        },
        updateAnnouncement: (
            state,
            action: PayloadAction<IAnnouncementResponse>,
        ) => {
            state.isLoading = false;
            state.announcements = [
                action.payload,
                ...state.announcements.filter(
                    announcement => announcement.id !== action.payload.id,
                ),
            ];
        },
        deleteAnnouncement: (
            state,
            action: PayloadAction<IAnnouncementResponse>,
        ) => {
            state.isLoading = false;
            state.announcements = state.announcements.filter(
                announcement => announcement.id !== action.payload.id,
            );
            if (state.meta) {
                state.meta.total = state.meta.total - 1;
            }
        },
    },
});

export default slice.reducer;

export const getAnnouncements =
    (page: number = 1, query: string = '') =>
    async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading());
        try {
            const res = await axios.get(
                '/api/admin/announcements?page=' + page + '&query=' + query,
            );
            dispatch(slice.actions.getAnnouncements(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };

export const getAnnouncement =
    (id: number) => async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading());
        try {
            const res = await axios.get('/api/admin/announcements/' + id);
            dispatch(slice.actions.getAnnouncement(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };

export const postAnnouncement =
    (data: FormData) => async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading());
        try {
            const res = await axios.post('/api/admin/announcements/', data, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            dispatch(slice.actions.postAnnouncement(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };

export const updateAnnouncement =
    (id: number, data: FormData) => async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading());
        try {
            const res = await axios.put(
                '/api/admin/announcements/' + id,
                data,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                },
            );
            dispatch(slice.actions.updateAnnouncement(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };

export const deleteAnnouncement =
    (id: number) => async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading);
        try {
            const res = await axios.delete('/api/admin/announcements/' + id);
            dispatch(slice.actions.deleteAnnouncement(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };
