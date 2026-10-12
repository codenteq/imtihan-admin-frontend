import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AppDispatch } from '@/store';
import axios from '@/lib/axios';
import { IBasePaginate, IPaginate } from '@/types/IPaginate';
import { ICategoryForm, ICategoryResponse } from '@/types/ICategory';

interface ICategoryState {
    isLoading: boolean;
    categories: ICategoryResponse[];
    category: ICategoryResponse | null;
    meta: IBasePaginate;
}

const initialState: ICategoryState = {
    isLoading: false,
    categories: [] || null,
    category: null,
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
    name: 'category',
    initialState,
    reducers: {
        startLoading: state => {
            state.isLoading = true;
        },
        endLoading: state => {
            state.isLoading = false;
        },
        getCategories: (
            state,
            action: PayloadAction<IPaginate<ICategoryResponse>>,
        ) => {
            state.isLoading = false;
            state.categories = action.payload.data || [];
            state.meta = {
                current_page: action.payload.current_page,
                last_page: action.payload.last_page,
                total: action.payload.total,
                links: action.payload.links,
                from: action.payload.from,
                to: action.payload.to,
            };
        },
        getTreeCategories: (
            state,
            action: PayloadAction<ICategoryResponse[]>,
        ) => {
            state.isLoading = false;
            state.categories = action.payload;
        },
        getCategory: (state, action: PayloadAction<ICategoryResponse>) => {
            state.isLoading = false;
            state.category = action.payload;
        },
        postCategory: (state, action: PayloadAction<ICategoryResponse>) => {
            console.log(action.payload);
            state.isLoading = false;
            state.categories = [action.payload, ...state.categories];
        },
        updateCategory: (state, action) => {
            state.isLoading = false;
            state.categories = [
                action.payload,
                ...state.categories.filter(
                    category => category.id !== action.payload.id,
                ),
            ];
        },
        deleteCategory: (state, action) => {
            state.isLoading = false;
            state.categories = state.categories.filter(
                category => category.id !== action.payload.id,
            );
            if (state.meta) {
                state.meta.total = state.meta.total - 1;
            }
        },
    },
});

export default slice.reducer;

export const getCategories =
    (page: number = 1, query: string = '') =>
    async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading());
        try {
            const res = await axios.get(
                '/api/admin/question/categories?page' +
                    page +
                    '&query=' +
                    query,
            );
            dispatch(slice.actions.getCategories(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };

export const getTreeCategories = () => async (dispatch: AppDispatch) => {
    dispatch(slice.actions.startLoading());
    try {
        const res = await axios.get('/api/admin/question/categories/tree');
        dispatch(slice.actions.getTreeCategories(res.data));
    } finally {
        dispatch(slice.actions.endLoading());
    }
};

export const getCategory = (id: number) => async (dispatch: AppDispatch) => {
    await dispatch(slice.actions.startLoading());
    try {
        const res = await axios.get('/api/admin/question/categories/' + id);
        dispatch(slice.actions.getCategory(res.data));
    } finally {
        dispatch(slice.actions.endLoading());
    }
};

export const postCategory =
    (data: ICategoryForm) => async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading());
        try {
            const res = await axios.post(
                '/api/admin/question/categories',
                data,
            );
            dispatch(slice.actions.postCategory(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };

export const updateCategory = (id: number, data: ICategoryForm) =>
    async function (dispatch: AppDispatch) {
        dispatch(slice.actions.startLoading());
        try {
            const res = await axios.put(
                '/api/admin/question/categories/' + id,
                data,
            );
            dispatch(slice.actions.updateCategory(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };

export const deleteCategory = (id: number) => async (dispatch: AppDispatch) => {
    dispatch(slice.actions.startLoading());
    try {
        const res = await axios.delete('/api/admin/question/categories/' + id);
        await dispatch(slice.actions.deleteCategory(res.data));
    } finally {
        dispatch(slice.actions.endLoading());
    }
};
