import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import axios from '@/lib/axios';
import { IConditionForm, IConditionResponse } from '@/types/ICondition';
import { IBasePaginate, IPaginate } from '@/types/IPaginate';
import { AppDispatch } from '@/store';

interface IConditionState {
    isLoading: boolean;
    conditions: IConditionResponse[];
    condition: IConditionResponse | null;
    meta: IBasePaginate;
}

const initialState: IConditionState = {
    isLoading: false,
    conditions: [] || null,
    condition: null,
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
    name: 'condition',
    initialState,

    reducers: {
        startLoading: state => {
            state.isLoading = true;
        },
        endLoading: state => {
            state.isLoading = false;
        },
        getConditions: (
            state,
            action: PayloadAction<IPaginate<IConditionResponse>>,
        ) => {
            state.isLoading = false;
            state.conditions = action.payload.data || [];
            state.meta = {
                current_page: action.payload.current_page,
                last_page: action.payload.last_page,
                total: action.payload.total,
                links: action.payload.links,
                from: action.payload.from,
                to: action.payload.to,
            };
        },
        getCondition: (state, action: PayloadAction<IConditionResponse>) => {
            state.isLoading = false;
            state.condition = action.payload;
        },
        postCondition: (state, action: PayloadAction<IConditionResponse>) => {
            state.isLoading = false;
            state.conditions = [action.payload, ...state.conditions];
        },
        updateCondition: (state, action: PayloadAction<IConditionResponse>) => {
            state.isLoading = false;
            state.conditions = [
                action.payload,
                ...state.conditions.filter(
                    condition => condition.id !== action.payload.id,
                ),
            ];
        },
        deleteCondition: (state, action: PayloadAction<IConditionResponse>) => {
            state.isLoading = false;
            state.conditions = state.conditions.filter(
                condition => condition.id !== action.payload.id,
            );
            if (state.meta) {
                state.meta.total = state.meta.total - 1;
            }
        },
    },
});

export default slice.reducer;

export const getConditions =
    (page: number = 1, query: string = '') =>
    async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading());
        try {
            const res = await axios.get(
                '/api/admin/condition/conditions?page=' +
                    page +
                    '&query=' +
                    query,
            );
            dispatch(slice.actions.getConditions(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };

export const getCondition = (id: number) => async (dispatch: AppDispatch) => {
    dispatch(slice.actions.startLoading());
    try {
        const res = await axios.get('/api/admin/condition/conditions/' + id);
        dispatch(slice.actions.getCondition(res.data));
    } finally {
        dispatch(slice.actions.endLoading());
    }
};

export const postCondition =
    (data: IConditionForm) => async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading());
        try {
            const res = await axios.post(
                '/api/admin/condition/conditions/',
                data,
            );
            dispatch(slice.actions.postCondition(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };

export const updateCondition =
    (id: number, data: IConditionForm) => async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading());
        try {
            const res = await axios.put(
                '/api/admin/condition/conditions/' + id,
                data,
            );
            dispatch(slice.actions.updateCondition(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };

export const deleteCondition =
    (id: number) => async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading);
        try {
            const res = await axios.delete(
                '/api/admin/condition/conditions/' + id,
            );
            dispatch(slice.actions.deleteCondition(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };
