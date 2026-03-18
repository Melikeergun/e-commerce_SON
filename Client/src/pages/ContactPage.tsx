import { Box, Button, Container, Grid, Paper, TextField, Typography } from "@mui/material";
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { useState } from "react";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Form gönderme işlemi burada yapılabilir
        console.log('Form submitted:', formData);
        alert('Mesajınız başarıyla gönderildi!');
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <Container maxWidth="lg">
            {/* Header */}
            <Box sx={{ textAlign: 'center', mb: 6 }}>
                <Typography variant="h3" component="h1" gutterBottom fontWeight="bold">
                    Bize Ulaşın
                </Typography>
                <Typography variant="h6" color="text.secondary">
                    Sorularınız, önerileriniz veya görüşleriniz için bize ulaşabilirsiniz
                </Typography>
            </Box>

            <Grid container spacing={4}>
                {/* Contact Form */}
                <Grid item xs={12} md={7}>
                    <Paper elevation={3} sx={{ p: 4 }}>
                        <Typography variant="h5" gutterBottom fontWeight="bold" sx={{ mb: 3 }}>
                            Mesaj Gönderin
                        </Typography>
                        <Box component="form" onSubmit={handleSubmit}>
                            <TextField
                                fullWidth
                                label="Adınız Soyadınız"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                sx={{ mb: 2 }}
                            />
                            <TextField
                                fullWidth
                                label="E-posta Adresiniz"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                sx={{ mb: 2 }}
                            />
                            <TextField
                                fullWidth
                                label="Konu"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                                sx={{ mb: 2 }}
                            />
                            <TextField
                                fullWidth
                                label="Mesajınız"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                multiline
                                rows={6}
                                sx={{ mb: 3 }}
                            />
                            <Button
                                type="submit"
                                variant="contained"
                                size="large"
                                fullWidth
                                sx={{ bgcolor: '#667eea', py: 1.5 }}
                            >
                                Mesaj Gönder
                            </Button>
                        </Box>
                    </Paper>
                </Grid>

                {/* Contact Info */}
                <Grid item xs={12} md={5}>
                    <Paper elevation={3} sx={{ p: 4, mb: 3 }}>
                        <Typography variant="h5" gutterBottom fontWeight="bold" sx={{ mb: 3 }}>
                            İletişim Bilgileri
                        </Typography>
                        
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 3 }}>
                            <EmailIcon sx={{ color: '#667eea', mr: 2, mt: 0.5 }} />
                            <Box>
                                <Typography variant="subtitle1" fontWeight="bold">
                                    E-posta
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    info@modernecommerce.com
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    destek@modernecommerce.com
                                </Typography>
                            </Box>
                        </Box>

                        <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 3 }}>
                            <PhoneIcon sx={{ color: '#667eea', mr: 2, mt: 0.5 }} />
                            <Box>
                                <Typography variant="subtitle1" fontWeight="bold">
                                    Telefon
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    +90 (212) 555 0123
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    +90 (212) 555 0124
                                </Typography>
                            </Box>
                        </Box>

                        <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 3 }}>
                            <LocationOnIcon sx={{ color: '#667eea', mr: 2, mt: 0.5 }} />
                            <Box>
                                <Typography variant="subtitle1" fontWeight="bold">
                                    Adres
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    Maslak Mahallesi, Teknoloji Caddesi
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    No: 123, Sarıyer / İstanbul
                                </Typography>
                            </Box>
                        </Box>

                        <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
                            <AccessTimeIcon sx={{ color: '#667eea', mr: 2, mt: 0.5 }} />
                            <Box>
                                <Typography variant="subtitle1" fontWeight="bold">
                                    Çalışma Saatleri
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    Pazartesi - Cuma: 09:00 - 18:00
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    Cumartesi: 10:00 - 16:00
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    Pazar: Kapalı
                                </Typography>
                            </Box>
                        </Box>
                    </Paper>

                    {/* Map Placeholder */}
                    <Paper elevation={3} sx={{ p: 0, overflow: 'hidden' }}>
                        <Box
                            sx={{
                                width: '100%',
                                height: 250,
                                bgcolor: '#e0e0e0',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}
                        >
                            <Typography variant="body2" color="text.secondary">
                                Harita Konumu
                            </Typography>
                        </Box>
                    </Paper>
                </Grid>
            </Grid>

            {/* FAQ Section */}
            <Box sx={{ mt: 6, mb: 4 }}>
                <Typography variant="h5" align="center" gutterBottom fontWeight="bold" sx={{ mb: 4 }}>
                    Sıkça Sorulan Sorular
                </Typography>
                <Grid container spacing={3}>
                    <Grid item xs={12} md={6}>
                        <Paper elevation={2} sx={{ p: 3 }}>
                            <Typography variant="h6" gutterBottom fontWeight="bold">
                                Sipariş nasıl verebilirim?
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Ürünleri sepete ekleyip, ödeme sayfasından siparişinizi tamamlayabilirsiniz.
                            </Typography>
                        </Paper>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Paper elevation={2} sx={{ p: 3 }}>
                            <Typography variant="h6" gutterBottom fontWeight="bold">
                                Kargo ücreti ne kadar?
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                1000 TL üzeri alışverişlerde kargo ücretsizdir.
                            </Typography>
                        </Paper>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Paper elevation={2} sx={{ p: 3 }}>
                            <Typography variant="h6" gutterBottom fontWeight="bold">
                                İade süreci nasıl işler?
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                14 gün içinde ürünü iade edebilir, paranızı geri alabilirsiniz.
                            </Typography>
                        </Paper>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Paper elevation={2} sx={{ p: 3 }}>
                            <Typography variant="h6" gutterBottom fontWeight="bold">
                                Hangi ödeme yöntemlerini kabul ediyorsunuz?
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Kredi kartı, banka kartı ve havale/EFT ile ödeme yapabilirsiniz.
                            </Typography>
                        </Paper>
                    </Grid>
                </Grid>
            </Box>
        </Container>
    );
}