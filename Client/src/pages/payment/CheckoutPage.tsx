import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
    Container, 
    Grid, 
    Typography, 
    Box,
    Alert
} from "@mui/material";
import PaymentForm from "./PaymentForm";
import PaymentError from "./PaymentError";
import requests from "../../api/requests";

export default function CheckoutPage() {
    const navigate = useNavigate();
    const [paymentError, setPaymentError] = useState<string | null>(null);
    
    // Mock sepet tutarı - gerçek uygulamada sepetten gelecek
    const totalAmount = 1250.00;

    const handlePaymentSuccess = async (paymentId: string) => {
        try {
            // Ödeme başarılı olduğunda siparişi oluştur
            await requests.Orders.create({
                shippingAddress: {
                    name: "Test Kullanıcı",
                    addressLine1: "Test Adres 1",
                    addressLine2: "",
                    city: "İstanbul",
                    zipCode: "34000"
                }
            });
            navigate(`/payment/success/${paymentId}`);
        } catch (error) {
            setPaymentError("Sipariş oluşturulurken bir hata oluştu.");
            console.log(error);
        }
    };

    const handlePaymentError = (error: string) => {
        setPaymentError(error);
    };

    const handleRetryPayment = () => {
        setPaymentError(null);
    };

    return (
        <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
            <Typography variant="h4" gutterBottom>
                Ödeme
            </Typography>

            <Grid container spacing={4}>
                <Grid size={{ xs: 12, md: 8 }}>
                    {paymentError ? (
                        <Box>
                            <PaymentError errorMessage={paymentError} />
                            <Box sx={{ mt: 2, textAlign: 'center' }}>
                                <button 
                                    onClick={handleRetryPayment}
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        color: '#1976d2',
                                        textDecoration: 'underline',
                                        cursor: 'pointer'
                                    }}
                                >
                                    Tekrar Dene
                                </button>
                            </Box>
                        </Box>
                    ) : (
                        <PaymentForm
                            amount={totalAmount}
                            onPaymentSuccess={handlePaymentSuccess}
                            onPaymentError={handlePaymentError}
                        />
                    )}
                </Grid>

                <Grid size={{ xs: 12, md: 4 }}>
                    <Box sx={{ bgcolor: 'grey.50', p: 3, borderRadius: 2 }}>
                        <Typography variant="h6" gutterBottom>
                            Sipariş Özeti
                        </Typography>
                        
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                            <Typography>Ara Toplam:</Typography>
                            <Typography>{totalAmount.toFixed(2)} ₺</Typography>
                        </Box>
                        
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                            <Typography>Kargo:</Typography>
                            <Typography>Ücretsiz</Typography>
                        </Box>
                        
                        <hr />
                        
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                            <Typography variant="h6">Toplam:</Typography>
                            <Typography variant="h6">{totalAmount.toFixed(2)} ₺</Typography>
                        </Box>

                        <Alert severity="info" sx={{ mt: 2 }}>
                            Test kartı: 4242 4242 4242 4242
                            <br />
                            CVV: 123, Tarih: 12/25
                        </Alert>
                    </Box>
                </Grid>
            </Grid>
        </Container>
    );
}