import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { 
    Container, 
    Card, 
    CardContent, 
    Typography, 
    Button, 
    Box,
    CircularProgress,
    Alert
} from "@mui/material";
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { IPayment } from "../../model/IPayment";
import requests from "../../api/requests";

export default function PaymentSuccess() {
    const { paymentIntentId } = useParams<{ paymentIntentId: string }>();
    const [payment, setPayment] = useState<IPayment | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (paymentIntentId) {
            fetchPayment();
        }
    }, [paymentIntentId]);

    const fetchPayment = async () => {
        try {
            const paymentData = await requests.Payment.getPayment(paymentIntentId!);
            setPayment(paymentData);
        } catch (err: any) {
            setError("Ödeme bilgileri alınamadı");
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <Container maxWidth="sm" sx={{ mt: 4, textAlign: 'center' }}>
                <CircularProgress />
                <Typography sx={{ mt: 2 }}>Ödeme bilgileri yükleniyor...</Typography>
            </Container>
        );
    }

    if (error || !payment) {
        return (
            <Container maxWidth="sm" sx={{ mt: 4 }}>
                <Alert severity="error">{error || "Ödeme bulunamadı"}</Alert>
            </Container>
        );
    }

    return (
        <Container maxWidth="sm" sx={{ mt: 4 }}>
            <Card>
                <CardContent sx={{ textAlign: 'center', py: 4 }}>
                    <CheckCircleIcon 
                        sx={{ fontSize: 80, color: 'success.main', mb: 2 }} 
                    />
                    
                    <Typography variant="h4" gutterBottom color="success.main">
                        Ödeme Başarılı!
                    </Typography>
                    
                    <Typography variant="h6" gutterBottom>
                        {(payment.amount / 100).toFixed(2)} {payment.currency}
                    </Typography>
                    
                    <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                        Ödemeniz başarıyla tamamlandı. Siparişiniz hazırlanmaya başlandı.
                    </Typography>

                    <Box sx={{ bgcolor: 'grey.100', p: 2, borderRadius: 1, mb: 3 }}>
                        <Typography variant="body2" color="text.secondary">
                            Ödeme ID: {payment.paymentIntentId}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Tarih: {new Date(payment.createdAt).toLocaleString('tr-TR')}
                        </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
                        <Button 
                            component={Link} 
                            to="/catalog" 
                            variant="outlined"
                        >
                            Alışverişe Devam Et
                        </Button>
                        <Button 
                            component={Link} 
                            to="/orders" 
                            variant="contained"
                        >
                            Siparişlerim
                        </Button>
                    </Box>
                </CardContent>
            </Card>
        </Container>
    );
}