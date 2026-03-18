import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { useEffect, useState } from "react";
import { Box, CircularProgress, Typography } from "@mui/material";
import requests from "../../api/requests";
import CheckoutPage from "./CheckoutPage";

// Stripe test anahtarını kullanıyoruz, gerçek uygulamada enviroment variable olarak alınmalı
const stripePromise = loadStripe("pk_test_placeholder_key_replace_me");

export default function CheckoutWrapper() {
    const [clientSecret, setClientSecret] = useState<string>("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        requests.Payment.createPaymentIntent({
            customerId: "test-user",
            amount: 1250, // Gerçek senaryoda sepetten alınacak
            currency: "TRY"
        })
        .then(response => {
            setClientSecret(response.clientSecret);
        })
        .catch(error => console.log(error))
        .finally(() => setLoading(false));
    }, []);

    if (loading) return (
        <Box display="flex" justifyContent="center" alignItems="center" height="50vh">
            <CircularProgress />
        </Box>
    );

    if (!clientSecret) return (
        <Box textAlign="center" mt={4}>
            <Typography variant="h5" color="error">Ödeme sistemi şuan kullanılamıyor</Typography>
        </Box>
    );

    return (
        <Elements stripe={stripePromise} options={{ clientSecret }}>
            <CheckoutPage />
        </Elements>
    );
}
