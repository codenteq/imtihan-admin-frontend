import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AppDispatch } from '@/store';
import axios from '@/lib/axios';
import { IStaticPageForm, IStaticPageResponse } from '@/types/IStaticPage';
import { IBasePaginate, IPaginate } from '@/types/IPaginate';

interface IStaticPageState {
    isLoading: boolean;
    staticPages: IStaticPageResponse[];
    staticPage: IStaticPageResponse | null;
    meta: IBasePaginate;
}

const initialState: IStaticPageState = {
    isLoading: false,
    staticPages: [],
    staticPage: null,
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
    name: 'staticPage',
    initialState,

    reducers: {
        startLoading: state => {
            state.isLoading = true;
        },
        endLoading: state => {
            state.isLoading = false;
        },
        getStaticPages: (
            state,
            action: PayloadAction<IPaginate<IStaticPageResponse>>,
        ) => {
            state.isLoading = false;
            state.staticPages = action.payload.data || [];
            state.meta = {
                current_page: action.payload.current_page,
                last_page: action.payload.last_page,
                total: action.payload.total,
                links: action.payload.links,
                from: action.payload.from,
                to: action.payload.to,
            };
        },
        getStaticPage: (state, action: PayloadAction<IStaticPageResponse>) => {
            state.isLoading = false;
            state.staticPage = action.payload;
        },
        postStaticPage: (state, action: PayloadAction<IStaticPageResponse>) => {
            state.isLoading = false;
            state.staticPages = [action.payload, ...state.staticPages];
        },
        updateStaticPage: (
            state,
            action: PayloadAction<IStaticPageResponse>,
        ) => {
            state.isLoading = false;
            state.staticPages = [
                action.payload,
                ...state.staticPages.filter(
                    staticPage => staticPage.id !== action.payload.id,
                ),
            ];
        },
        deleteStaticPage: (
            state,
            action: PayloadAction<IStaticPageResponse>,
        ) => {
            state.isLoading = false;
            state.staticPages = state.staticPages.filter(
                staticPage => staticPage.id !== action.payload.id,
            );
            if (state.meta) {
                state.meta.total = state.meta.total - 1;
            }
        },
    },
});

export default slice.reducer;

export const getStaticPages =
    (page: number = 1, query: string = '') =>
    async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading());
        try {
            const res = await axios.get(
                '/api/admin/static-pages?page=' + page + '&query=' + query,
            );
            dispatch(slice.actions.getStaticPages(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };

export const getStaticPage = (id: number) => async (dispatch: AppDispatch) => {
    dispatch(slice.actions.startLoading());
    try {
        const res = await axios.get('/api/admin/static-pages/' + id);
        dispatch(slice.actions.getStaticPage(res.data));
    } finally {
        dispatch(slice.actions.endLoading());
    }
};

export const postStaticPage =
    (data: IStaticPageForm) => async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading());
        try {
            const res = await axios.post('/api/admin/static-pages/', data);
            dispatch(slice.actions.postStaticPage(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };

export const updateStaticPage =
    (id: number, data: IStaticPageForm) => async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading());
        try {
            const res = await axios.put('/api/admin/static-pages/' + id, data);
            dispatch(slice.actions.updateStaticPage(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };

export const deleteStaticPage =
    (id: number) => async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading);
        try {
            const res = await axios.delete('/api/admin/static-pages/' + id);
            dispatch(slice.actions.deleteStaticPage(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };
