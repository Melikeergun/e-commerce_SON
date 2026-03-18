import { Link } from "react-router-dom";
import { 
    Container, 
    Card, 
    CardContent, 
    Typography, 
    Button, 
    Box,
    Alert
} from "@mui/material";
import ErrorIcon from '@mui/icons-material/Error';

interface Props {
    errorMessage?: string;
}

export default function PaymentError({ errorMessage = "Ödeme işlemi başarısız oldu" }: Props) {
    return (
        <Container maxWidth="sm" sx={{ mt: 4 }}>
            <Card>
                <CardContent sx={{ textAlign: 'center', py: 4 }}>
                    <ErrorIcon 
                        sx={{ fontSize: 80, color: 'error.main', mb: 2 }} 
                    />
                    
                    <Typography variant="h4" gutterBottom color="error.main">
                        Ödeme Başarısız
                    </Typography>
                    
                    <Alert severity="error" sx={{ mb: 3 }}>
                        {errorMessage}
                    </Alert>
                    
                    <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                        Ödemeniz tamamlanamadı. Lütfen kart bilgilerinizi kontrol edip tekrar deneyiniz.
                    </Typography>

                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
                        <Button 
                            component={Link} 
                            to="/cart" 
                            variant="contained"
                        >
                            Sepete Dön
                        </Button>
                        <Button 
                            component={Link} 
                            to="/catalog" 
                            variant="outlined"
                        >
                            Alışverişe Devam Et
                        </Button>
                    </Box>
                </CardContent>
            </Card>
        </Container>
    );
}