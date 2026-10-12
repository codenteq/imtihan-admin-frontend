import { combineReducers, Reducer } from 'redux';
import language from '@/store/slices/language';
import user from '@/store/slices/user';
import category from '@/store/slices/category';
import condition from '@/store/slices/condition';
import lesson from '@/store/slices/lesson';
import announcement from '@/store/slices/announcement';
import paymentSetting from '@/store/slices/payment-setting';
import paymentCoupon from '@/store/slices/payment-coupon';
import question from '@/store/slices/question';
import staticPage from '@/store/slices/static-page';
import examType from '@/store/slices/exam-type';
import examTypeCategory from '@/store/slices/exam-type-category';
import root from '@/store/slices/root';

export interface IRootState {
    root: ReturnType<typeof root>;
    language: ReturnType<typeof language>;
    user: ReturnType<typeof user>;
    category: ReturnType<typeof category>;
    condition: ReturnType<typeof condition>;
    lesson: ReturnType<typeof lesson>;
    announcement: ReturnType<typeof announcement>;
    paymentSetting: ReturnType<typeof paymentSetting>;
    paymentCoupon: ReturnType<typeof paymentCoupon>;
    question: ReturnType<typeof question>;
    examType: ReturnType<typeof examType>;
    examTypeCategory: ReturnType<typeof examTypeCategory>;
    staticPage: ReturnType<typeof staticPage>;
}

const rootReducer: Reducer<IRootState> = combineReducers({
    root,
    language,
    user,
    category,
    condition,
    lesson,
    announcement,
    paymentSetting,
    paymentCoupon,
    question,
    examType,
    examTypeCategory,
    staticPage,
});

export { rootReducer };
