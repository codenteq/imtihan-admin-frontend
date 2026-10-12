import { IExamTypeForm, IExamTypeResponse } from '@/types/IExamType';
import { IBasePaginate, IPaginate } from '@/types/IPaginate';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import axios from '@/lib/axios';
import { AppDispatch } from '@/store';

export interface IExamType {
    isLoading: boolean;
    examTypes: IExamTypeResponse[];
    examType: IExamTypeResponse | null;
    meta: IBasePaginate;
}

const initialState: IExamType = {
    isLoading: false,
    examTypes: [],
    examType: null,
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
    name: 'examType',
    initialState,
    reducers: {
        startLoading: state => {
            state.isLoading = true;
        },
        endLoading: state => {
            state.isLoading = false;
        },
        getExamTypes: (
            state,
            action: PayloadAction<IPaginate<IExamTypeResponse>>,
        ) => {
            state.isLoading = false;
            state.examTypes = action.payload.data || [];
            state.meta = {
                current_page: action.payload.current_page,
                last_page: action.payload.last_page,
                total: action.payload.total,
                links: action.payload.links,
                from: action.payload.from,
                to: action.payload.to,
            };
        },
        getExamType: (state, action: PayloadAction<IExamTypeResponse>) => {
            state.isLoading = false;
            state.examType = action.payload;
        },
        postExamType: (state, action: PayloadAction<IExamTypeResponse>) => {
            state.isLoading = false;
            state.examTypes = [action.payload, ...state.examTypes];
        },
        updateExamType: (state, action: PayloadAction<IExamTypeResponse>) => {
            state.isLoading = false;
            state.examTypes = [
                action.payload,
                ...state.examTypes.filter(
                    examType => examType.id !== action.payload.id,
                ),
            ];
        },
        deleteExamType: (state, action: PayloadAction<IExamTypeResponse>) => {
            state.isLoading = false;
            if (state.examTypes) {
                state.examTypes = state.examTypes.filter(
                    examType => examType.id !== action.payload.id,
                );
            }
            if (state.meta) {
                state.meta.total = state.meta.total - 1;
            }
        },
    },
});

export default slice.reducer;

export function getExamTypes(page: number = 1, query: string = '') {
    return async (dispatch: any) => {
        await dispatch(slice.actions.startLoading());
        try {
            const res = await axios.get(
                '/api/admin/exam-types?page=' + page + '&query=' + query,
            );
            dispatch(slice.actions.getExamTypes(res.data));
        } catch (error) {
            dispatch(slice.actions.endLoading());
        }
    };
}

export const getExamType = (id: number) => async (dispatch: AppDispatch) => {
    await dispatch(slice.actions.startLoading());
    try {
        const response = await axios.get('/api/admin/exam-types/' + id);
        dispatch(slice.actions.getExamType(response.data));
    } finally {
        dispatch(slice.actions.endLoading());
    }
};

export const postExamType =
    (data: IExamTypeForm) => async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading());
        try {
            const response = await axios.post('/api/admin/exam-types/', data);
            dispatch(slice.actions.postExamType(response.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };

export const updateExamType =
    (id: number, data: IExamTypeForm) => async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading());
        try {
            const response = await axios.put(
                '/api/admin/exam-types/' + id,
                data,
            );
            dispatch(slice.actions.updateExamType(response.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };

export const deleteExamType = (id: number) => async (dispatch: AppDispatch) => {
    try {
        const response = await axios.delete('/api/admin/exam-types/' + id);
        dispatch(slice.actions.deleteExamType(response.data));
    } finally {
        dispatch(slice.actions.endLoading());
    }
};
