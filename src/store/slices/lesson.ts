import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AppDispatch } from '@/store';
import axios from '@/lib/axios';
import { ILessonForm, ILessonResponse } from '@/types/ILesson';
import { IBasePaginate, IPaginate } from '@/types/IPaginate';

interface ILessonState {
    isLoading: boolean;
    lessons: ILessonResponse[];
    lesson: ILessonResponse | null;
    meta: IBasePaginate;
}

const initialState: ILessonState = {
    isLoading: false,
    lessons: [],
    lesson: null,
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
    name: 'lesson',
    initialState,

    reducers: {
        startLoading: state => {
            state.isLoading = true;
        },
        endLoading: state => {
            state.isLoading = false;
        },
        getLessons: (
            state,
            action: PayloadAction<IPaginate<ILessonResponse>>,
        ) => {
            state.isLoading = false;
            state.lessons = action.payload.data || [];
            state.meta = {
                current_page: action.payload.current_page,
                last_page: action.payload.last_page,
                total: action.payload.total,
                links: action.payload.links,
                from: action.payload.from,
                to: action.payload.to,
            };
        },
        getLesson: (state, action: PayloadAction<ILessonResponse>) => {
            state.isLoading = false;
            state.lesson = action.payload;
        },
        postLesson: (state, action: PayloadAction<ILessonResponse>) => {
            state.isLoading = false;
            state.lessons = [action.payload, ...state.lessons];
        },
        updateLesson: (state, action: PayloadAction<ILessonResponse>) => {
            state.isLoading = false;
            state.lessons = [
                action.payload,
                ...state.lessons.filter(
                    lesson => lesson.id !== action.payload.id,
                ),
            ];
        },
        deleteLesson: (state, action: PayloadAction<ILessonResponse>) => {
            state.isLoading = false;
            state.lessons = state.lessons.filter(
                lesson => lesson.id !== action.payload.id,
            );
            if (state.meta) {
                state.meta.total = state.meta.total - 1;
            }
        },
    },
});

export default slice.reducer;

export const getLessons =
    (page: number = 1, query: string = '') =>
    async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading());
        try {
            const res = await axios.get(
                '/api/admin/lessons?page=' + page + '&query=' + query,
            );
            dispatch(slice.actions.getLessons(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };

export const getLesson = (id: number) => async (dispatch: AppDispatch) => {
    dispatch(slice.actions.startLoading());
    try {
        const res = await axios.get('/api/admin/lessons/' + id);
        dispatch(slice.actions.getLesson(res.data));
    } finally {
        dispatch(slice.actions.endLoading());
    }
};

export const postLesson =
    (data: ILessonForm) => async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading());
        try {
            const res = await axios.post('/api/admin/lessons/', data);
            dispatch(slice.actions.postLesson(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };

export const updateLesson =
    (id: number, data: ILessonForm) => async (dispatch: AppDispatch) => {
        dispatch(slice.actions.startLoading());
        try {
            const res = await axios.put('/api/admin/lessons/' + id, data);
            dispatch(slice.actions.updateLesson(res.data));
        } finally {
            dispatch(slice.actions.endLoading());
        }
    };

export const deleteLesson = (id: number) => async (dispatch: AppDispatch) => {
    dispatch(slice.actions.startLoading);
    try {
        const res = await axios.delete('/api/admin/lessons/' + id);
        dispatch(slice.actions.deleteLesson(res.data));
    } finally {
        dispatch(slice.actions.endLoading());
    }
};
