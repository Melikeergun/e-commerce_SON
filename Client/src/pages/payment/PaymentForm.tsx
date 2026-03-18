import { useState } from "react";
import { Card, CardContent, Button, Typography, Box, CircularProgress, Alert } from "@mui/material";
import { useStripe, useElements, PaymentElement } from "@stripe/react-stripe-js";

interface Props {
    amount: number;
    onPaymentSuccess: (paymentId: string) => void;
    onPaymentError: (error: string) => void;
}

export default function PaymentForm({ amount, onPaymentSuccess, onPaymentError }: Props) {
    const stripe = useStripe();
    const elements = useElements();
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!stripe || !elements) return;

        setLoading(true);
        setErrorMsg(null);

        const { error, paymentIntent } = await stripe.confirmPayment({
            elements,
            redirect: "if_required"
        });

        if (error) {
            setErrorMsg(error.message || "Ödeme başarısız");
            onPaymentError(error.message || "Ödeme başarısız");
        } else if (paymentIntent && paymentIntent.status === "succeeded") {
            // Ödeme başarılı, backend'e order oluşturma isteği at
            // Şimdilik sadece onPaymentSuccess ile devam ediliyor
            onPaymentSuccess(paymentIntent.id);
        }

        setLoading(false);
    };

    return (
        <Card>
            <CardContent>
                <form onSubmit={handleSubmit}>
                    <Typography variant="h6" gutterBottom>
                        Kart Bilgileri
                    </Typography>
                    <Typography variant="h5" color="primary" gutterBottom>
                        Toplam: {amount.toFixed(2)} ₺
                    </Typography>

                    {errorMsg && <Alert severity="error" sx={{ mb: 2 }}>{errorMsg}</Alert>}

                    <Box sx={{ mb: 3 }}>
                        <PaymentElement />
                    </Box>

                    <Button 
                        type="submit" 
                        fullWidth 
                        variant="contained" 
                        disabled={!stripe || loading}
                        startIcon={loading ? <CircularProgress size={20} /> : null}
                    >
                        {loading ? "İşleniyor..." : "Ödemeyi Tamamla"}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}