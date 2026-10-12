import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AppDispatch } from '@/store';
import axios from '@/lib/axios';
import { IBasePaginate, IPaginate } from '@/types/IPaginate';
import { ILanguageForm, ILanguageResponse } from '@/types/ILanguage';

interface ILanguageState {
    isLoading: boolean;
    languages: ILanguageResponse[];
    language: ILanguageResponse | null;
    meta: IBasePaginate;
}

const initialState: ILanguageState = {
    isLoading: false,
    languages: [] || null,
    language: null,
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
    name: 'language',
    initialState,
    reducers: {
        startLoading: state => {
            state.isLoading = true;
        },
        endLoading: state => {
            state.isLoading = false;
        },
        getLanguages: (
            state,
            action: PayloadAction<IPaginate<ILanguageResponse>>,
        ) => {
            state.isLoading = false;
            state.languages = action.payload.data || [];

            state.meta = {
                current_page: action.payload.current_page,
                last_page: action.payload.last_page,
                total: action.payload.total,
                links: action.payload.links,
                from: action.payload.from,
                to: action.payload.to,
            };
        },
        getLanguage: (state, action: PayloadAction<ILanguageResponse>) => {
            state.isLoading = false;
            state.language = action.payload;
        },
        postLanguage: (state, action: PayloadAction<ILanguageResponse>) => {
            state.isLoading = false;
            state.languages = [action.payload, ...state.languages];
        },
        updateLanguage: (state, action: PayloadAction<ILanguageResponse>) => {
            state.isLoading = false;
            state.languages = [
                action.payload,
                ...state.languages.filter(
                    language => language.id !== action.payload.id,
                ),
            ];
        },
        deleteLanguage: (state, action: PayloadAction<ILanguageResponse>) => {
            state.isLoading = false;
            state.languages = state.languages.filter(
                language => language.id !== action.payload.id,
            );
            if (state.meta) {
                state.meta.total = state.meta.total - 1;
            }
        },
    },
});

export default slice.reducer;

export const getLanguages =
    (page: number = 1, query: string = '') =>
    async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading());
        try {
            const res = await axios.get(
                `/api/admin/languages?page=${page}&query=${query}`,
            );
            dispatch(slice.actions.getLanguages(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };

export const getLanguage = (id: number) => async (dispatch: AppDispatch) => {
    dispatch(slice.actions.startLoading());
    try {
        const res = await axios.get(`/api/admin/languages/${id}`);
        dispatch(slice.actions.getLanguage(res.data));
    } finally {
        dispatch(slice.actions.endLoading());
    }
};

export const postLanguage =
    (data: ILanguageForm) => async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading());
        try {
            const res = await axios.post('/api/admin/languages/', data);
            dispatch(slice.actions.postLanguage(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };

export const updateLanguage =
    (id: number, data: ILanguageForm) => async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading());
        try {
            const res = await axios.put(`/api/admin/languages/${id}`, data);
            dispatch(slice.actions.updateLanguage(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };

export const deleteLanguage = (id: number) => async (dispatch: AppDispatch) => {
    dispatch(slice.actions.startLoading());
    try {
        const res = await axios.delete(`/api/admin/languages/${id}`);
        dispatch(slice.actions.deleteLanguage(res.data));
    } finally {
        dispatch(slice.actions.endLoading());
    }
};
