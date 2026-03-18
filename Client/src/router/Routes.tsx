import { createBrowserRouter, Navigate } from "react-router-dom";
import AboutPage from "../pages/AboutPage";
import ContactPage from "../pages/ContactPage";
import HomePage from "../pages/HomePage";
import App from "../component/App";
import CatalogPage from "../pages/catalog/CatalogPage";
import ProductDetails from "../pages/catalog/ProductDetails";
import ErrorPage from "../pages/ErrorPage";
import ServerError from "../errors/ServerError";
import NotFound from "../errors/NotFound";
import CartPage from "../pages/cart/CartPage";
import LoginPage from "../pages/account/LoginPage";
import RegisterPage from "../pages/account/RegisterPage";
import RequireAuth from "./RequireAuth";
import CheckoutWrapper from "../pages/payment/CheckoutWrapper";
import PaymentSuccess from "../pages/payment/PaymentSuccess";
import AdminDashboard from "../pages/admin/AdminDashboard";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                index: true,
                element: <HomePage />
            },
            {
                path: "about",
                element: <AboutPage />
            },
            {
                path: "contact",
                element: <ContactPage />
            },
            {
                path: "catalog",
                element: <CatalogPage />
            },
            {
                path: "catalog/:id",
                element: <ProductDetails />
            },
            {
                element: <RequireAuth />,
                children: [
                    {
                        path: "cart",
                        element: <CartPage />
                    },
                    {
                        path: "checkout",
                        element: <CheckoutWrapper />
                    }
                ]
            },
            {
                path: "payment/success/:paymentIntentId",
                element: <PaymentSuccess />
            },
            {
                element: <RequireAuth />,
                children: [
                    {
                        path: "admin",
                        element: <AdminDashboard />
                    }
                ]
            },
            {
                path: "login",
                element: <LoginPage />
            },
            {
                path: "register",
                element: <RegisterPage />
            },
            {
                path: "error",
                element: <ErrorPage />
            },
            {
                path: "server-error",
                element: <ServerError />
            },
            {
                path: "not-found",
                element: <NotFound/>
            },
            {
                path: "*",
                element: <Navigate to="/not-found"/>
            },
           
        ]
    }
])