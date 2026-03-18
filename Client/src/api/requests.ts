import axios, { AxiosError, AxiosResponse } from "axios";
import { toast } from "react-toastify";
import { router } from "../router/Routes";

axios.defaults.baseURL = "http://localhost:5243/api";
// Cookie'leri isteklerle birlikte göndermek için CORS kimlik bilgileri ayarı
axios.defaults.withCredentials = true;

// İstek yapılmadan önce araya gir
axios.interceptors.request.use(config => {
    // Local storage'dan token'ı al
    const token = localStorage.getItem("user");
    // Token varsa Authorization header'ına ekle (Bearer şeması ile)
    if (token) {
        config.headers.Authorization = `Bearer ${JSON.parse(token).token}`;
    }
    return config;
});

// Gelen yanıtı işlemeden önce araya gir
axios.interceptors.response.use(response => {
    return response;
}, (error: AxiosError) => {
    const { data, status } = error.response as AxiosResponse;
    switch (status) {
        case 400:
            if (data.errors) {
                const modelErrors: string[] = [];
                for (const key in data.errors) {
                    if (data.errors.hasOwnProperty(key)) {
                        modelErrors.push(data.errors[key]);
                    }
                }
                throw modelErrors;
            }
            toast.error(data.title);
            break;
        case 401:
            toast.error(data.title || "Unauthorized");
            break;
        case 404:
            toast.error(data.title || "Not found");
            break;
        case 500:
            router.navigate("server-error", { state: { error: data, status: status } });
            break;
        default:
            break;
    }
    return Promise.reject(error.response);
});


const queries = {
    get: (url: string) => axios.get(url).then((response: AxiosResponse) => response.data),
    post: (url: string, body: {}) => axios.post(url, body).then((response: AxiosResponse) => response.data),
    put: (url: string, body: {}) => axios.put(url, body).then((response: AxiosResponse) => response.data),
    delete: (url: string) => axios.delete(url).then((response: AxiosResponse) => response.data),
}

const Errors = {
    get400Error: () => queries.get("/error/bad-request"),
    get401Error: () => queries.get("/error/unauthorized"),
    get404Error: () => queries.get("/error/not-found"),
    get500Error: () => queries.get("/error/server-error"),
    getValidationError: () => queries.get("/error/validation-error"),
}

const Catalog = {
    list: () => queries.get('/products'),
    details: (id: number) => queries.get(`/products/${id}`),
    create: (values: any) => queries.post('/products', values),
    update: (id: number, values: any) => queries.put(`/products/${id}`, values),
    delete: (id: number) => queries.delete(`/products/${id}`)
}

const Cart = {
    get: () => queries.get("cart"),
    addItem: (productId: number, quantity = 1) => queries.post(`cart?productId=${productId}&quantity=${quantity}`, {}),
    deleteItem: (productId: number, quantity = 1) => queries.delete(`cart?productId=${productId}&quantity=${quantity}`)
}

// Yeni Account endpoint'leri
const Account = {
    login: (values: any) => queries.post('account/login', values),
    register: (values: any) => queries.post('account/register', values),
    currentUser: () => queries.get('account/currentUser'),
    // Eğer Sepeti login olana aktarmak istersen buraya ek route koyabilirsin (şimdilik cookie ile yürüyor)
}

const Payment = {
    createPaymentIntent: (data: any) => queries.post("/payment/create-payment-intent", data),
    processPayment: (paymentIntentId: string, cardData: any) => queries.post(`/payment/process-payment/${paymentIntentId}`, cardData),
    getPayment: (paymentIntentId: string) => queries.get(`/payment/${paymentIntentId}`)
}

const Orders = {
    list: () => queries.get("/orders"),
    details: (id: number) => queries.get(`/orders/${id}`),
    create: (values: any) => queries.post("/orders", values)
}

const requests = {
    Catalog, Errors, Cart, Account, Payment, Orders
}

export default requests;
