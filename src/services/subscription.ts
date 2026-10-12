import axios from '@/lib/axios';
import { IPaginate } from '@/types/IPaginate';
import { ISubscriptionProduct, ISubscriptionPlan, ISubscription } from '@/types/ISubscription';

export async function getSubscriptionProductsAPI(page = 1): Promise<IPaginate<ISubscriptionProduct>> {
    return await axios.get(`/api/admin/subscription/products?page=${page}`).then(res => res.data);
}

export async function getSubscriptionProductAPI(id: string): Promise<ISubscriptionProduct> {
    return await axios.get(`/api/admin/subscription/products/${id}`).then(res => res.data);
}

export async function createSubscriptionProductAPI(data: any): Promise<ISubscriptionProduct> {
    return await axios.post('/api/admin/subscription/products', data).then(res => res.data);
}

export async function updateSubscriptionProductAPI(id: string, data: any): Promise<ISubscriptionProduct> {
    return await axios.put(`/api/admin/subscription/products/${id}`, data).then(res => res.data);
}

export async function deleteSubscriptionProductAPI(id: string): Promise<void> {
    await axios.delete(`/api/admin/subscription/products/${id}`);
}

export async function getSubscriptionPlansAPI(page = 1): Promise<IPaginate<ISubscriptionPlan>> {
    return await axios.get(`/api/admin/subscription/plans?page=${page}`).then(res => res.data);
}

export async function getSubscriptionPlanAPI(id: string): Promise<ISubscriptionPlan> {
    return await axios.get(`/api/admin/subscription/plans/${id}`).then(res => res.data);
}

export async function createSubscriptionPlanAPI(data: any): Promise<ISubscriptionPlan> {
    return await axios.post('/api/admin/subscription/plans', data).then(res => res.data);
}

export async function updateSubscriptionPlanAPI(id: string, data: any): Promise<ISubscriptionPlan> {
    return await axios.put(`/api/admin/subscription/plans/${id}`, data).then(res => res.data);
}

export async function deleteSubscriptionPlanAPI(id: string): Promise<void> {
    await axios.delete(`/api/admin/subscription/plans/${id}`);
}

export async function getSubscriptionsAPI(page = 1): Promise<IPaginate<ISubscription>> {
    // Laravel's paginate() already returns current_page, data, total directly
    return await axios.get(`/api/admin/subscription/subscriptions?page=${page}`).then(res => res.data);
}

export async function getSubscriptionAPI(id: string): Promise<ISubscription> {
    return await axios.get(`/api/admin/subscription/subscriptions/${id}`).then(res => res.data.data);
}

export async function cancelSubscriptionAPI(id: string): Promise<ISubscription> {
    return await axios.put(`/api/admin/subscription/subscriptions/${id}/cancel`).then(res => res.data.data);
}
