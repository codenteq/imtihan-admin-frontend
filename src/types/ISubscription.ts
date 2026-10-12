export interface ISubscriptionProduct {
    id?: number;
    referenceCode: string;
    name: string;
    description: string;
    status: string;
    price: number;
    currencyCode: string;
    pricingType: string;
    paymentInterval: string;
    paymentIntervalCount: number;
    trialPeriodDays: number;
    created_at: string;
    updated_at: string;
}

export interface ISubscriptionPlan {
    id?: number;
    referenceCode: string;
    productReferenceCode: string;
    name: string;
    price: number;
    paymentInterval: string;
    paymentIntervalCount: number;
    trialPeriodDays: number;
    currencyCode: string;
    planPaymentType: string;
    status: string;
    created_at: string;
    updated_at: string;
}

export interface ISubscription {
    id?: number;
    iyzico_id?: string;
    iyzico_plan?: string;
    iyzico_status?: string;
    created_at?: string;
    owner?: {
        email: string;
    };
}
