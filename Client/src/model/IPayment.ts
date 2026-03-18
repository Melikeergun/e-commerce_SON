export interface IPayment {
    id: number;
    paymentIntentId: string;
    customerId: string;
    amount: number;
    currency: string;
    status: string;
    createdAt: string;
    completedAt?: string;
    errorMessage?: string;
    orderId?: number;
}

export interface ICreatePayment {
    customerId: string;
    amount: number;
    currency?: string;
    orderId?: number;
}

export interface ICardPayment {
    cardNumber: string;
    expiryMonth: string;
    expiryYear: string;
    cvc: string;
    cardHolderName: string;
}