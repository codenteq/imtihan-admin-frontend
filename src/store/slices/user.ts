import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AppDispatch } from '@/store';
import axios from '@/lib/axios';
import { IBasePaginate, IPaginate } from '@/types/IPaginate';
import { IUserForm, IUserResponse } from '@/types/IUser';

interface IUserState {
    isLoading: boolean;
    users: IUserResponse[];
    user: IUserResponse | null;
    meta: IBasePaginate;
}

const initialState: IUserState = {
    isLoading: false,
    users: [] || null,
    user: null,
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
    name: 'user',
    initialState,
    reducers: {
        startLoading: state => {
            state.isLoading = true;
        },
        endLoading: state => {
            state.isLoading = false;
        },
        getUsers: (state, action: PayloadAction<IPaginate<IUserResponse>>) => {
            state.isLoading = false;
            state.users = action.payload.data || [];
            state.meta = {
                current_page: action.payload.current_page,
                last_page: action.payload.last_page,
                total: action.payload.total,
                links: action.payload.links,
                from: action.payload.from,
                to: action.payload.to,
            };
        },
        getUser: (state, action: PayloadAction<IUserResponse>) => {
            state.isLoading = false;
            state.user = action.payload;
        },
        postUser: (state, action: PayloadAction<IUserResponse>) => {
            state.isLoading = false;
            state.users = [action.payload, ...state.users];
        },
        updateUser: (state, action: PayloadAction<IUserResponse>) => {
            state.isLoading = false;
            state.users = [
                action.payload,
                ...state.users.filter(user => user.id !== action.payload.id),
            ];
        },
        deleteUser: (state, action: PayloadAction<IUserResponse>) => {
            state.isLoading = false;
            if (state.users) {
                state.users = state.users.filter(
                    user => user.id !== action.payload.id,
                );
            }
            if (state.meta) {
                state.meta.total = state.meta.total - 1;
            }
        },
    },
});

export default slice.reducer;

export const getUsers =
    (page: number = 1, query: string = '') =>
    async (dispatch: AppDispatch) => {
        await dispatch(slice.actions.startLoading());
        try {
            const response = await axios.get(
                '/api/admin/users?page=' + page + '&query=' + query,
            );
            dispatch(slice.actions.getUsers(response.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };

export const getUser = (id: number) => async (dispatch: AppDispatch) => {
    await dispatch(slice.actions.startLoading());
    try {
        const response = await axios.get('/api/admin/users/' + id);
        dispatch(slice.actions.getUser(response.data));
    } finally {
        dispatch(slice.actions.endLoading());
    }
};

export const postUser = (data: IUserForm) => async (dispatch: AppDispatch) => {
    dispatch(slice.actions.startLoading());
    try {
        const response = await axios.post('/api/admin/users/', data);
        dispatch(slice.actions.postUser(response.data));
    } finally {
        dispatch(slice.actions.endLoading());
    }
};

export const updateUser =
    (id: number, data: IUserForm) => async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading());
        try {
            const response = await axios.put('/api/admin/users/' + id, data);
            dispatch(slice.actions.updateUser(response.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };

export const deleteUser = (id: number) => async (dispatch: AppDispatch) => {
    try {
        const response = await axios.delete('/api/admin/users/' + id);
        dispatch(slice.actions.deleteUser(response.data));
    } finally {
        dispatch(slice.actions.endLoading());
    }
};
