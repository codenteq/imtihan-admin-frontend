import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AppDispatch } from '@/store';
import axios from '@/lib/axios';
import { IPaymentCouponForm, IPaymentCouponResponse } from '@/types/IPayment';
import { IBasePaginate, IPaginate } from '@/types/IPaginate';

interface IPaymentCouponState {
    isLoading: boolean;
    paymentCoupons: IPaymentCouponResponse[];
    paymentCoupon: IPaymentCouponResponse | null;
    meta: IBasePaginate;
}

const initialState: IPaymentCouponState = {
    isLoading: false,
    paymentCoupons: [],
    paymentCoupon: null,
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
    name: 'paymentCoupon',
    initialState,

    reducers: {
        startLoading: state => {
            state.isLoading = true;
        },
        endLoading: state => {
            state.isLoading = false;
        },
        getPaymentCoupons: (
            state,
            action: PayloadAction<IPaginate<IPaymentCouponResponse>>,
        ) => {
            state.isLoading = false;
            state.paymentCoupons = action.payload.data || [];
            state.meta = {
                current_page: action.payload.current_page,
                last_page: action.payload.last_page,
                total: action.payload.total,
                links: action.payload.links,
                from: action.payload.from,
                to: action.payload.to,
            };
        },
        getPaymentCoupon: (
            state,
            action: PayloadAction<IPaymentCouponResponse>,
        ) => {
            state.isLoading = false;
            state.paymentCoupon = action.payload;
        },
        postPaymentCoupon: (
            state,
            action: PayloadAction<IPaymentCouponResponse>,
        ) => {
            state.isLoading = false;
            state.paymentCoupons = [action.payload, ...state.paymentCoupons];
        },
        updatePaymentCoupon: (
            state,
            action: PayloadAction<IPaymentCouponResponse>,
        ) => {
            state.isLoading = false;
            state.paymentCoupons = [
                action.payload,
                ...state.paymentCoupons.filter(
                    paymentCoupon => paymentCoupon.id !== action.payload.id,
                ),
            ];
        },
        deletePaymentCoupon: (
            state,
            action: PayloadAction<IPaymentCouponResponse>,
        ) => {
            state.isLoading = false;
            state.paymentCoupons = state.paymentCoupons.filter(
                paymentCoupon => paymentCoupon.id !== action.payload.id,
            );
            if (state.meta) {
                state.meta.total = state.meta.total - 1;
            }
        },
    },
});

export default slice.reducer;

export const getPaymentCoupons =
    (page: number = 1, query: string = '') =>
    async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading());
        try {
            const res = await axios.get(
                '/api/admin/payment/coupons?page=' + page + '&query=' + query,
            );
            dispatch(slice.actions.getPaymentCoupons(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };

export const getPaymentCoupon =
    (id: number) => async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading());
        try {
            const res = await axios.get('/api/admin/payment/coupons/' + id);
            dispatch(slice.actions.getPaymentCoupon(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };

export const postPaymentCoupon =
    (data: IPaymentCouponForm) => async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading());
        try {
            const res = await axios.post('/api/admin/payment/coupons/', data);
            dispatch(slice.actions.postPaymentCoupon(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };

export const updatePaymentCoupon =
    (id: number, data: IPaymentCouponForm) => async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading());
        try {
            const res = await axios.put(
                '/api/admin/payment/coupons/' + id,
                data,
            );
            dispatch(slice.actions.updatePaymentCoupon(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };

export const deletePaymentCoupon =
    (id: number) => async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading);
        try {
            const res = await axios.delete('/api/admin/payment/coupons/' + id);
            dispatch(slice.actions.deletePaymentCoupon(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };
