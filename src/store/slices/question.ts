import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import axios from '@/lib/axios';
import { AppDispatch } from '@/store';
import { IBasePaginate, IPaginate } from '@/types/IPaginate';
import { IQuestionResponse } from '@/types/IQuestion';

interface IQuestionState {
    isLoading: boolean;
    questions: IQuestionResponse[];
    question: IQuestionResponse | null;
    meta: IBasePaginate;
}

const initialState: IQuestionState = {
    isLoading: false,
    questions: [],
    question: null,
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
    name: 'question',
    initialState,

    reducers: {
        startLoading: state => {
            state.isLoading = true;
        },
        endLoading: state => {
            state.isLoading = false;
        },
        getQuestions: (
            state,
            action: PayloadAction<IPaginate<IQuestionResponse>>,
        ) => {
            state.isLoading = false;
            state.questions = action.payload.data || [];
            state.meta = {
                current_page: action.payload.current_page,
                last_page: action.payload.last_page,
                total: action.payload.total,
                links: action.payload.links,
                from: action.payload.from,
                to: action.payload.to,
            };
        },
        getQuestion: (state, action: PayloadAction<IQuestionResponse>) => {
            state.isLoading = false;
            state.question = action.payload;
        },
        postQuestion: (state, action: PayloadAction<IQuestionResponse>) => {
            state.isLoading = false;
            state.questions = [action.payload, ...state.questions];
        },
        updateQuestion: (state, action: PayloadAction<IQuestionResponse>) => {
            state.isLoading = false;
            state.questions = [
                action.payload,
                ...state.questions.filter(
                    question => question.id !== action.payload.id,
                ),
            ];
        },
        deleteQuestion: (state, action: PayloadAction<IQuestionResponse>) => {
            state.isLoading = false;
            state.questions = state.questions.filter(
                question => question.id !== action.payload.id,
            );
            if (state.meta) {
                state.meta.total = state.meta.total - 1;
            }
        },
    },
});

export default slice.reducer;

export const getQuestions =
    (page: number = 1, query: string = '') =>
    async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading());
        try {
            const res = await axios.get(
                '/api/admin/questions?page=' + page + '&query=' + query,
            );
            dispatch(slice.actions.getQuestions(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };

export const getQuestion = (id: number) => async (dispatch: AppDispatch) => {
    dispatch(slice.actions.startLoading());
    try {
        const res = await axios.get('/api/admin/questions/' + id);
        dispatch(slice.actions.getQuestion(res.data));
    } finally {
        dispatch(slice.actions.endLoading());
    }
};

export const postQuestion =
    (data: FormData) => async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading());
        try {
            const res = await axios.post('/api/admin/questions', data, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            dispatch(slice.actions.postQuestion(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };

export const updateQuestion =
    (id: number, data: any) => async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading());
        try {
            const res = await axios.put(
                '/api/admin/questions/' + id,
                data /*{
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            }*/,
            );
            dispatch(slice.actions.updateQuestion(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };

export const deleteQuestion = (id: number) => async (dispatch: AppDispatch) => {
    dispatch(slice.actions.startLoading());
    try {
        const res = await axios.delete('/api/admin/questions/' + id);
        dispatch(slice.actions.deleteQuestion(res.data));
    } finally {
        dispatch(slice.actions.endLoading());
    }
};
