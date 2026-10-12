import { IExamTypeCategoryResponse } from '@/types/IExamTypeCategory';
import { IBasePaginate } from '@/types/IPaginate';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import axios from '@/lib/axios';

export interface IExamTypeCategory {
    isLoading: boolean;
    examTypeCategories: IExamTypeCategoryResponse[];
    meta: IBasePaginate;
}

const initialState: IExamTypeCategory = {
    isLoading: false,
    examTypeCategories: [],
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
    name: 'IExamTypeCategory',
    initialState,
    reducers: {
        startLoading: state => {
            state.isLoading = true;
        },
        endLoading: state => {
            state.isLoading = false;
        },
        getExamTypeCategories: (
            state,
            action: PayloadAction<IExamTypeCategoryResponse[]>,
        ) => {
            state.isLoading = false;
            state.examTypeCategories = action.payload;
        },
    },
});

export default slice.reducer;

export function getExamTypeCategories(id: number) {
    return async (dispatch: any) => {
        await dispatch(slice.actions.startLoading());
        try {
            const res = await axios.get(
                '/api/admin/exam-type-categories/' + id,
            );
            dispatch(slice.actions.getExamTypeCategories(res.data));
        } catch (error) {
            dispatch(slice.actions.endLoading());
        }
    };
}
