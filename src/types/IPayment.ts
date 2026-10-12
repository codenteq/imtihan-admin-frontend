export interface IPaymentSettingResponse {
    id: number;
    price: number;
    is_default: boolean;
}

export interface IPaymentSettingForm {
    price: number;
    is_default: boolean;
}

// PaymentCoupon

export interface IPaymentCouponResponse {
    id: number;
    code: string;
    discount: number;
    start_date: Date;
    end_date: Date;
}

export interface IPaymentCouponForm {
    code: string;
    discount: number;
    start_date: string;
    end_date: string;
}
