import { Box, Button, Container, Grid, Paper, Typography, Card, CardContent, CardMedia } from "@mui/material";
import { Link } from "react-router-dom";
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import StarIcon from '@mui/icons-material/Star';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';

export default function HomePage() {
    const categories = [
        { name: 'Elektronik', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop', color: '#d4a574' },
        { name: 'Moda', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=300&fit=crop', color: '#c9a88a' },
        { name: 'Ev & Yaşam', image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=400&h=300&fit=crop', color: '#b89a7e' },
        { name: 'Spor', image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=300&fit=crop', color: '#a88968' },
    ];

    return (
        <Box>
            {/* Hero Section - Daha Kompakt */}
            <Box
                sx={{
                    position: 'relative',
                    background: 'linear-gradient(135deg, #e8d5c4 0%, #d4a574 25%, #c9a88a 50%, #b89a7e 75%, #a88968 100%)',
                    overflow: 'hidden',
                    mb: 8
                }}
            >
                <Container maxWidth="lg">
                    <Grid container spacing={4} alignItems="center" sx={{ py: 6 }}>
                        <Grid item xs={12} md={6}>
                            <Box sx={{ color: 'white', zIndex: 2, position: 'relative' }}>
                                <Typography 
                                    variant="h2" 
                                    component="h1" 
                                    gutterBottom 
                                    fontWeight="800"
                                    sx={{ 
                                        fontSize: { xs: '2rem', md: '2.5rem' },
                                        lineHeight: 1.2,
                                        mb: 2
                                    }}
                                >
                                    Modern E-Commerce
                                </Typography>
                                <Typography 
                                    variant="h6" 
                                    paragraph 
                                    sx={{ 
                                        mb: 3, 
                                        opacity: 0.95,
                                        fontSize: { xs: '1rem', md: '1.1rem' },
                                        lineHeight: 1.6
                                    }}
                                >
                                    En kaliteli ürünleri en uygun fiyatlarla keşfedin. Güvenli alışveriş, hızlı teslimat.
                                </Typography>
                                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 4 }}>
                                    <Button
                                        component={Link}
                                        to="/catalog"
                                        variant="contained"
                                        size="large"
                                        sx={{
                                            bgcolor: 'white',
                                            color: '#a88968',
                                            px: 4,
                                            py: 1.5,
                                            fontSize: '1rem',
                                            fontWeight: 'bold',
                                            borderRadius: 2,
                                            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                                            '&:hover': {
                                                bgcolor: '#f5f5f5',
                                                transform: 'translateY(-2px)',
                                                boxShadow: '0 6px 16px rgba(0,0,0,0.2)'
                                            },
                                            transition: 'all 0.3s'
                                        }}
                                        startIcon={<ShoppingCartIcon />}
                                    >
                                        Alışverişe Başla
                                    </Button>
                                    <Button
                                        component={Link}
                                        to="/about"
                                        variant="outlined"
                                        size="large"
                                        sx={{
                                            borderColor: 'white',
                                            color: 'white',
                                            px: 4,
                                            py: 1.5,
                                            fontSize: '1rem',
                                            fontWeight: 'bold',
                                            borderRadius: 2,
                                            borderWidth: 2,
                                            '&:hover': {
                                                borderWidth: 2,
                                                bgcolor: 'rgba(255,255,255,0.1)',
                                                transform: 'translateY(-2px)'
                                            },
                                            transition: 'all 0.3s'
                                        }}
                                    >
                                        Keşfet
                                    </Button>
                                </Box>
                                
                                {/* Stats - Tek Satırda */}
                                <Box sx={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                                    <Box>
                                        <Typography variant="h5" fontWeight="bold">10K+</Typography>
                                        <Typography variant="body2" sx={{ opacity: 0.9 }}>Ürün</Typography>
                                    </Box>
                                    <Box>
                                        <Typography variant="h5" fontWeight="bold">50K+</Typography>
                                        <Typography variant="body2" sx={{ opacity: 0.9 }}>Müşteri</Typography>
                                    </Box>
                                    <Box>
                                        <Typography variant="h5" fontWeight="bold">99%</Typography>
                                        <Typography variant="body2" sx={{ opacity: 0.9 }}>Memnuniyet</Typography>
                                    </Box>
                                </Box>
                            </Box>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <Box
                                sx={{
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center'
                                }}
                            >
                                <Box
                                    component="img"
                                    src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=400&fit=crop"
                                    alt="Shopping"
                                    sx={{
                                        width: '100%',
                                        maxWidth: 400,
                                        borderRadius: 3,
                                        boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
                                    }}
                                />
                            </Box>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* Categories Section - Tek Satırda */}
            <Container maxWidth="lg" sx={{ mb: 8 }}>
                <Typography variant="h3" align="center" gutterBottom fontWeight="bold" sx={{ mb: 2 }}>
                    Popüler Kategoriler
                </Typography>
                <Typography variant="body1" align="center" color="text.secondary" sx={{ mb: 6 }}>
                    İhtiyacınız olan her şey bir tık uzağınızda
                </Typography>
                <Grid container spacing={3}>
                    {categories.map((category, index) => (
                        <Grid item xs={6} sm={3} key={index}>
                            <Card 
                                component={Link}
                                to={category.name === 'Elektronik' ? '/catalog' : '#'}
                                onClick={(e) => {
                                    if (category.name !== 'Elektronik') {
                                        e.preventDefault();
                                        alert(`${category.name} kategorisi henüz eklenmedi. Yakında hizmetinizde!`);
                                    }
                                }}
                                sx={{ 
                                    height: '100%',
                                    cursor: 'pointer',
                                    textDecoration: 'none',
                                    transition: 'all 0.3s',
                                    background: index === 0 ? 'linear-gradient(135deg, #e8d5c4 0%, #d4a574 50%, #c9a88a 100%)' :
                                               index === 1 ? 'linear-gradient(135deg, #d4a574 0%, #c9a88a 50%, #b89a7e 100%)' :
                                               index === 2 ? 'linear-gradient(135deg, #c9a88a 0%, #b89a7e 50%, #a88968 100%)' :
                                               'linear-gradient(135deg, #b89a7e 0%, #a88968 50%, #9a7a5d 100%)',
                                    '&:hover': {
                                        transform: 'translateY(-8px)',
                                        boxShadow: 6
                                    }
                                }}
                            >
                                <CardMedia
                                    component="img"
                                    height="180"
                                    image={category.image}
                                    alt={category.name}
                                />
                                <CardContent sx={{ textAlign: 'center', bgcolor: 'transparent', color: 'white', py: 2 }}>
                                    <Typography variant="h6" fontWeight="bold">
                                        {category.name}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Container>

            {/* Features Section - Daha Modern */}
            <Box sx={{ bgcolor: '#faf8f6', py: 8, mb: 8 }}>
                <Container maxWidth="lg">
                    <Typography variant="h3" align="center" gutterBottom fontWeight="bold" sx={{ mb: 2 }}>
                        Neden Bizi Tercih Etmelisiniz?
                    </Typography>
                    <Typography variant="body1" align="center" color="text.secondary" sx={{ mb: 6 }}>
                        Müşteri memnuniyeti odaklı hizmet anlayışımız
                    </Typography>
                    <Grid container spacing={4}>
                        <Grid item xs={12} sm={6} md={3}>
                            <Paper 
                                elevation={0}
                                sx={{ 
                                    p: 4, 
                                    textAlign: 'center', 
                                    height: '100%',
                                    borderRadius: 3,
                                    background: 'linear-gradient(135deg, #e8d5c4 0%, #d4a574 50%, #c9a88a 100%)',
                                    transition: 'all 0.3s',
                                    '&:hover': {
                                        boxShadow: 6,
                                        transform: 'translateY(-5px)'
                                    }
                                }}
                            >
                                <Box
                                    sx={{
                                        width: 80,
                                        height: 80,
                                        borderRadius: '50%',
                                        background: 'linear-gradient(135deg, #fff 0%, #f5f5f5 100%)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        margin: '0 auto 20px',
                                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                                    }}
                                >
                                    <LocalShippingIcon sx={{ fontSize: 40, color: '#a88968' }} />
                                </Box>
                                <Typography variant="h6" gutterBottom fontWeight="bold">
                                    Hızlı Teslimat
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    Siparişleriniz 24 saat içinde kargoya teslim edilir
                                </Typography>
                            </Paper>
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                            <Paper 
                                elevation={0}
                                sx={{ 
                                    p: 4, 
                                    textAlign: 'center', 
                                    height: '100%',
                                    borderRadius: 3,
                                    background: 'linear-gradient(135deg, #d4a574 0%, #c9a88a 50%, #b89a7e 100%)',
                                    transition: 'all 0.3s',
                                    '&:hover': {
                                        boxShadow: 6,
                                        transform: 'translateY(-5px)'
                                    }
                                }}
                            >
                                <Box
                                    sx={{
                                        width: 80,
                                        height: 80,
                                        borderRadius: '50%',
                                        background: 'linear-gradient(135deg, #fff 0%, #f5f5f5 100%)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        margin: '0 auto 20px',
                                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                                    }}
                                >
                                    <VerifiedUserIcon sx={{ fontSize: 40, color: '#a88968' }} />
                                </Box>
                                <Typography variant="h6" gutterBottom fontWeight="bold">
                                    Güvenli Ödeme
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    256-bit SSL şifreleme ile güvenli alışveriş
                                </Typography>
                            </Paper>
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                            <Paper 
                                elevation={0}
                                sx={{ 
                                    p: 4, 
                                    textAlign: 'center', 
                                    height: '100%',
                                    borderRadius: 3,
                                    background: 'linear-gradient(135deg, #c9a88a 0%, #b89a7e 50%, #a88968 100%)',
                                    transition: 'all 0.3s',
                                    '&:hover': {
                                        boxShadow: 6,
                                        transform: 'translateY(-5px)'
                                    }
                                }}
                            >
                                <Box
                                    sx={{
                                        width: 80,
                                        height: 80,
                                        borderRadius: '50%',
                                        background: 'linear-gradient(135deg, #fff 0%, #f5f5f5 100%)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        margin: '0 auto 20px',
                                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                                    }}
                                >
                                    <SupportAgentIcon sx={{ fontSize: 40, color: '#a88968' }} />
                                </Box>
                                <Typography variant="h6" gutterBottom fontWeight="bold">
                                    7/24 Destek
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    Müşteri hizmetlerimiz her zaman yanınızda
                                </Typography>
                            </Paper>
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                            <Paper 
                                elevation={0}
                                sx={{ 
                                    p: 4, 
                                    textAlign: 'center', 
                                    height: '100%',
                                    borderRadius: 3,
                                    background: 'linear-gradient(135deg, #b89a7e 0%, #a88968 50%, #9a7a5d 100%)',
                                    transition: 'all 0.3s',
                                    '&:hover': {
                                        boxShadow: 6,
                                        transform: 'translateY(-5px)'
                                    }
                                }}
                            >
                                <Box
                                    sx={{
                                        width: 80,
                                        height: 80,
                                        borderRadius: '50%',
                                        background: 'linear-gradient(135deg, #fff 0%, #f5f5f5 100%)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        margin: '0 auto 20px',
                                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                                    }}
                                >
                                    <ShoppingCartIcon sx={{ fontSize: 40, color: '#a88968' }} />
                                </Box>
                                <Typography variant="h6" gutterBottom fontWeight="bold">
                                    Kolay İade
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    14 gün içinde ücretsiz iade hakkı
                                </Typography>
                            </Paper>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* Testimonials */}
            <Container maxWidth="lg" sx={{ mb: 8 }}>
                <Typography variant="h3" align="center" gutterBottom fontWeight="bold" sx={{ mb: 2 }}>
                    Müşterilerimiz Ne Diyor?
                </Typography>
                <Typography variant="body1" align="center" color="text.secondary" sx={{ mb: 6 }}>
                    Binlerce mutlu müşterimizden bazıları
                </Typography>
                <Grid container spacing={4}>
                    {[1, 2, 3].map((item) => (
                        <Grid item xs={12} md={4} key={item}>
                            <Paper elevation={2} sx={{ p: 4, borderRadius: 3, height: '100%' }}>
                                <Box sx={{ display: 'flex', mb: 2 }}>
                                    {[...Array(5)].map((_, i) => (
                                        <StarIcon key={i} sx={{ color: '#ffc107', fontSize: 20 }} />
                                    ))}
                                </Box>
                                <Typography variant="body1" paragraph color="text.secondary">
                                    "Harika bir alışveriş deneyimi! Ürünler kaliteli, teslimat çok hızlı. Kesinlikle tavsiye ederim."
                                </Typography>
                                <Typography variant="subtitle2" fontWeight="bold">
                                    Müşteri {item}
                                </Typography>
                            </Paper>
                        </Grid>
                    ))}
                </Grid>
            </Container>

            {/* CTA Section */}
            <Box
                sx={{
                    background: 'linear-gradient(135deg, #e8d5c4 0%, #d4a574 25%, #c9a88a 50%, #b89a7e 75%, #a88968 100%)',
                    color: 'white',
                    py: 8,
                    borderRadius: 4,
                    mx: 2
                }}
            >
                <Container maxWidth="md">
                    <Box sx={{ textAlign: 'center' }}>
                        <TrendingUpIcon sx={{ fontSize: 60, mb: 2 }} />
                        <Typography variant="h3" gutterBottom fontWeight="bold">
                            Binlerce Ürün Sizi Bekliyor!
                        </Typography>
                        <Typography variant="h6" paragraph sx={{ mb: 4, opacity: 0.9 }}>
                            Teknoloji, moda, ev & yaşam ve daha fazlası... Hemen keşfetmeye başlayın.
                        </Typography>
                        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
                            <Button
                                component={Link}
                                to="/catalog"
                                variant="contained"
                                size="large"
                                sx={{ 
                                    bgcolor: 'white', 
                                    color: '#a88968',
                                    px: 5,
                                    py: 2,
                                    fontSize: '1.1rem',
                                    fontWeight: 'bold',
                                    borderRadius: 3,
                                    '&:hover': {
                                        bgcolor: '#f5f5f5'
                                    }
                                }}
                                startIcon={<LocalOfferIcon />}
                            >
                                Ürünleri İncele
                            </Button>
                            <Button
                                component={Link}
                                to="/about"
                                variant="outlined"
                                size="large"
                                sx={{ 
                                    borderColor: 'white', 
                                    color: 'white',
                                    px: 5,
                                    py: 2,
                                    fontSize: '1.1rem',
                                    fontWeight: 'bold',
                                    borderRadius: 3,
                                    borderWidth: 2,
                                    '&:hover': {
                                        borderWidth: 2,
                                        bgcolor: 'rgba(255,255,255,0.1)'
                                    }
                                }}
                            >
                                Hakkımızda
                            </Button>
                        </Box>
                    </Box>
                </Container>
            </Box>
        </Box>
    );
}