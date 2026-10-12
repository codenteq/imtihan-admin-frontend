import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AppDispatch } from '@/store';
import axios from '@/lib/axios';
import { IBasePaginate, IPaginate } from '@/types/IPaginate';
import { IPaymentSettingForm, IPaymentSettingResponse } from '@/types/IPayment';

interface IPaymentSettingState {
    isLoading: boolean;
    paymentSettings: IPaymentSettingResponse[];
    paymentSetting: IPaymentSettingResponse | null;
    meta: IBasePaginate;
}

const initialState: IPaymentSettingState = {
    isLoading: false,
    paymentSettings: [],
    paymentSetting: null,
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
    name: 'paymentSetting',
    initialState,

    reducers: {
        startLoading: state => {
            state.isLoading = true;
        },
        endLoading: state => {
            state.isLoading = false;
        },
        getPaymentSettings: (
            state,
            action: PayloadAction<IPaginate<IPaymentSettingResponse>>,
        ) => {
            state.isLoading = false;
            state.paymentSettings = action.payload.data || [];
            state.meta = {
                current_page: action.payload.current_page,
                last_page: action.payload.last_page,
                total: action.payload.total,
                links: action.payload.links,
                from: action.payload.from,
                to: action.payload.to,
            };
        },
        getPaymentSetting: (
            state,
            action: PayloadAction<IPaymentSettingResponse>,
        ) => {
            state.isLoading = false;
            state.paymentSetting = action.payload;
        },
        postPaymentSetting: (
            state,
            action: PayloadAction<IPaymentSettingResponse>,
        ) => {
            state.isLoading = false;
            state.paymentSettings = [action.payload, ...state.paymentSettings];
        },
        updatePaymentSetting: (
            state,
            action: PayloadAction<IPaymentSettingResponse>,
        ) => {
            state.isLoading = false;
            state.paymentSettings = [
                action.payload,
                ...state.paymentSettings.filter(
                    paymentSetting => paymentSetting.id !== action.payload.id,
                ),
            ];
        },
        deletePaymentSetting: (
            state,
            action: PayloadAction<IPaymentSettingResponse>,
        ) => {
            state.isLoading = false;
            state.paymentSettings = state.paymentSettings.filter(
                paymentSetting => paymentSetting.id !== action.payload.id,
            );
            if (state.meta) {
                state.meta.total = state.meta.total - 1;
            }
        },
    },
});

export default slice.reducer;

export const getPaymentSettings =
    (page: number = 1, query: string = '') =>
    async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading());
        try {
            const res = await axios.get(
                '/api/admin/payment/settings?page=' + page + '&query=' + query,
            );
            dispatch(slice.actions.getPaymentSettings(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };

export const getPaymentSetting =
    (id: number) => async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading());
        try {
            const res = await axios.get('/api/admin/payment/settings/' + id);
            dispatch(slice.actions.getPaymentSetting(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };

export const postPaymentSetting =
    (data: IPaymentSettingForm) => async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading());
        try {
            const res = await axios.post('/api/admin/payment/settings/', data);
            dispatch(slice.actions.postPaymentSetting(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };

export const updatePaymentSetting =
    (id: number, data: IPaymentSettingForm) =>
    async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading());
        try {
            const res = await axios.put(
                '/api/admin/payment/settings/' + id,
                data,
            );
            dispatch(slice.actions.updatePaymentSetting(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };

export const deletePaymentSetting =
    (id: number) => async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading);
        try {
            const res = await axios.delete('/api/admin/payment/settings/' + id);
            dispatch(slice.actions.deletePaymentSetting(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };
