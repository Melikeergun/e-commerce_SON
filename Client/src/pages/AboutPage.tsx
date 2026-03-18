import { Box, Container, Grid, Paper, Typography, Avatar, Chip } from "@mui/material";
import BusinessIcon from '@mui/icons-material/Business';
import GroupsIcon from '@mui/icons-material/Groups';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import SecurityIcon from '@mui/icons-material/Security';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import VisibilityIcon from '@mui/icons-material/Visibility';
import StarIcon from '@mui/icons-material/Star';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import SpeedIcon from '@mui/icons-material/Speed';
import FavoriteIcon from '@mui/icons-material/Favorite';

export default function AboutPage() {
    return (
        <Box sx={{ bgcolor: '#faf8f6', minHeight: '100vh', py: 4 }}>
            <Container maxWidth="lg">
                {/* Hero Section */}
                <Box sx={{ 
                    textAlign: 'center', 
                    mb: 6,
                    background: 'linear-gradient(135deg, #e8d5c4 0%, #d4a574 25%, #c9a88a 50%, #b89a7e 75%, #a88968 100%)',
                    borderRadius: 4,
                    py: 6,
                    px: 3,
                    color: '#fff',
                    position: 'relative',
                    overflow: 'hidden',
                    '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)',
                    }
                }}>
                    <Box sx={{ position: 'relative', zIndex: 1 }}>
                        <Chip 
                            label="2024'ten Beri" 
                            sx={{ 
                                bgcolor: 'rgba(255,255,255,0.2)', 
                                color: '#fff', 
                                mb: 2,
                                fontWeight: 'bold'
                            }} 
                        />
                        <Typography variant="h3" component="h1" gutterBottom fontWeight="bold" sx={{ mb: 2 }}>
                            Modern E-Commerce
                        </Typography>
                        <Typography variant="h6" sx={{ maxWidth: 700, mx: 'auto', opacity: 0.95, fontWeight: 300 }}>
                            Müşteri memnuniyeti odaklı, güvenilir ve kaliteli hizmet anlayışıyla e-ticaret sektöründe fark yaratan bir platformuz.
                        </Typography>
                    </Box>
                </Box>

                {/* Stats Section */}
                <Grid container spacing={3} sx={{ mb: 6 }} justifyContent="center">
                    <Grid item xs={6} md={3}>
                        <Paper elevation={0} sx={{ 
                            p: 3, 
                            textAlign: 'center',
                            borderRadius: 3,
                            background: 'linear-gradient(135deg, #e8d5c4 0%, #d4a574 50%, #c9a88a 100%)',
                            transition: 'all 0.3s',
                            '&:hover': { transform: 'translateY(-5px)', boxShadow: 3 }
                        }}>
                            <Avatar sx={{ 
                                width: 60, 
                                height: 60, 
                                mx: 'auto', 
                                mb: 2,
                                background: 'linear-gradient(135deg, #fff 0%, #f5f5f5 100%)',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                            }}>
                                <BusinessIcon sx={{ fontSize: 30, color: '#a88968' }} />
                            </Avatar>
                            <Typography variant="h4" fontWeight="bold" color="primary" sx={{ textAlign: 'center' }}>10K+</Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>Ürün Çeşidi</Typography>
                        </Paper>
                    </Grid>
                    <Grid item xs={6} md={3}>
                        <Paper elevation={0} sx={{ 
                            p: 3, 
                            textAlign: 'center',
                            borderRadius: 3,
                            background: 'linear-gradient(135deg, #d4a574 0%, #c9a88a 50%, #b89a7e 100%)',
                            transition: 'all 0.3s',
                            '&:hover': { transform: 'translateY(-5px)', boxShadow: 3 }
                        }}>
                            <Avatar sx={{ 
                                width: 60, 
                                height: 60, 
                                mx: 'auto', 
                                mb: 2,
                                background: 'linear-gradient(135deg, #fff 0%, #f5f5f5 100%)',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                            }}>
                                <GroupsIcon sx={{ fontSize: 30, color: '#a88968' }} />
                            </Avatar>
                            <Typography variant="h4" fontWeight="bold" color="primary" sx={{ textAlign: 'center' }}>50K+</Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>Mutlu Müşteri</Typography>
                        </Paper>
                    </Grid>
                    <Grid item xs={6} md={3}>
                        <Paper elevation={0} sx={{ 
                            p: 3, 
                            textAlign: 'center',
                            borderRadius: 3,
                            background: 'linear-gradient(135deg, #c9a88a 0%, #b89a7e 50%, #a88968 100%)',
                            transition: 'all 0.3s',
                            '&:hover': { transform: 'translateY(-5px)', boxShadow: 3 }
                        }}>
                            <Avatar sx={{ 
                                width: 60, 
                                height: 60, 
                                mx: 'auto', 
                                mb: 2,
                                background: 'linear-gradient(135deg, #fff 0%, #f5f5f5 100%)',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                            }}>
                                <EmojiEventsIcon sx={{ fontSize: 30, color: '#a88968' }} />
                            </Avatar>
                            <Typography variant="h4" fontWeight="bold" color="primary" sx={{ textAlign: 'center' }}>99%</Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>Memnuniyet</Typography>
                        </Paper>
                    </Grid>
                    <Grid item xs={6} md={3}>
                        <Paper elevation={0} sx={{ 
                            p: 3, 
                            textAlign: 'center',
                            borderRadius: 3,
                            background: 'linear-gradient(135deg, #b89a7e 0%, #a88968 50%, #9a7a5d 100%)',
                            transition: 'all 0.3s',
                            '&:hover': { transform: 'translateY(-5px)', boxShadow: 3 }
                        }}>
                            <Avatar sx={{ 
                                width: 60, 
                                height: 60, 
                                mx: 'auto', 
                                mb: 2,
                                background: 'linear-gradient(135deg, #fff 0%, #f5f5f5 100%)',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                            }}>
                                <SupportAgentIcon sx={{ fontSize: 30, color: '#a88968' }} />
                            </Avatar>
                            <Typography variant="h4" fontWeight="bold" color="primary" sx={{ textAlign: 'center' }}>24/7</Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>Destek</Typography>
                        </Paper>
                    </Grid>
                </Grid>

                {/* Mission & Vision */}
                <Grid container spacing={3} sx={{ mb: 6 }}>
                    <Grid item xs={12} md={6}>
                        <Paper elevation={0} sx={{ 
                            p: 4, 
                            height: '100%',
                            borderRadius: 3,
                            background: 'linear-gradient(135deg, #e8d5c4 0%, #d4a574 50%, #c9a88a 100%)',
                            color: '#fff',
                            position: 'relative',
                            overflow: 'hidden'
                        }}>
                            <Box sx={{ position: 'relative', zIndex: 1 }}>
                                <RocketLaunchIcon sx={{ fontSize: 50, mb: 2, opacity: 0.9 }} />
                                <Typography variant="h5" gutterBottom fontWeight="bold">
                                    Misyonumuz
                                </Typography>
                                <Typography variant="body2" sx={{ opacity: 0.95, lineHeight: 1.8 }}>
                                    Müşterilerimize en kaliteli ürünleri en uygun fiyatlarla sunmak, güvenli ve hızlı bir alışveriş deneyimi sağlamak. Müşteri memnuniyetini her zaman ön planda tutarak, sektörde güvenilir bir marka olmak.
                                </Typography>
                            </Box>
                        </Paper>
                    </Grid>
                    <Grid item xs={12} md={6}>
                        <Paper elevation={0} sx={{ 
                            p: 4, 
                            height: '100%',
                            borderRadius: 3,
                            background: 'linear-gradient(135deg, #d4a574 0%, #c9a88a 50%, #b89a7e 100%)',
                            color: '#fff',
                            position: 'relative',
                            overflow: 'hidden'
                        }}>
                            <Box sx={{ position: 'relative', zIndex: 1 }}>
                                <VisibilityIcon sx={{ fontSize: 50, mb: 2, opacity: 0.9 }} />
                                <Typography variant="h5" gutterBottom fontWeight="bold">
                                    Vizyonumuz
                                </Typography>
                                <Typography variant="body2" sx={{ opacity: 0.95, lineHeight: 1.8 }}>
                                    Türkiye'nin en güvenilir ve tercih edilen e-ticaret platformlarından biri olmak. Teknoloji ve müşteri odaklı yaklaşımımızla sektörde öncü konuma gelmek, müşterilerimize her zaman en iyi hizmeti sunmak.
                                </Typography>
                            </Box>
                        </Paper>
                    </Grid>
                </Grid>

                {/* Values Section */}
                <Box sx={{ mb: 6 }}>
                    <Typography variant="h5" align="center" gutterBottom fontWeight="bold" sx={{ mb: 3 }}>
                        Değerlerimiz
                    </Typography>
                    <Grid container spacing={2} justifyContent="center">
                        <Grid item xs={4}>
                            <Paper elevation={0} sx={{ 
                                p: 2.5, 
                                textAlign: 'center',
                                borderRadius: 3,
                                height: '100%',
                                transition: 'all 0.3s',
                                border: '2px solid #f0f0f0',
                                background: 'linear-gradient(135deg, #e8d5c4 0%, #d4a574 50%, #c9a88a 100%)',
                                '&:hover': { 
                                    transform: 'translateY(-8px)', 
                                    boxShadow: '0 12px 40px rgba(212, 165, 116, 0.3)',
                                    borderColor: '#d4a574'
                                }
                            }}>
                                <Box sx={{ 
                                    width: 60, 
                                    height: 60, 
                                    borderRadius: '50%',
                                    background: 'linear-gradient(135deg, #fff 0%, #f5f5f5 100%)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    mx: 'auto',
                                    mb: 1.5,
                                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                                }}>
                                    <VerifiedUserIcon sx={{ fontSize: 30, color: '#a88968' }} />
                                </Box>
                                <Typography variant="subtitle2" gutterBottom fontWeight="bold" sx={{ color: '#fff' }}>Güvenilirlik</Typography>
                                <Typography variant="caption" sx={{ lineHeight: 1.5, display: 'block', color: 'rgba(255,255,255,0.95)' }}>
                                    Müşterilerimizin güvenini kazanmak ve korumak en önemli önceliğimizdir.
                                </Typography>
                            </Paper>
                        </Grid>
                        <Grid item xs={4}>
                            <Paper elevation={0} sx={{ 
                                p: 2.5, 
                                textAlign: 'center',
                                borderRadius: 3,
                                height: '100%',
                                transition: 'all 0.3s',
                                border: '2px solid #f0f0f0',
                                background: 'linear-gradient(135deg, #d4a574 0%, #c9a88a 50%, #b89a7e 100%)',
                                '&:hover': { 
                                    transform: 'translateY(-8px)', 
                                    boxShadow: '0 12px 40px rgba(201, 168, 138, 0.3)',
                                    borderColor: '#c9a88a'
                                }
                            }}>
                                <Box sx={{ 
                                    width: 60, 
                                    height: 60, 
                                    borderRadius: '50%',
                                    background: 'linear-gradient(135deg, #fff 0%, #f5f5f5 100%)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    mx: 'auto',
                                    mb: 1.5,
                                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                                }}>
                                    <StarIcon sx={{ fontSize: 30, color: '#a88968' }} />
                                </Box>
                                <Typography variant="subtitle2" gutterBottom fontWeight="bold" sx={{ color: '#fff' }}>Kalite</Typography>
                                <Typography variant="caption" sx={{ lineHeight: 1.5, display: 'block', color: 'rgba(255,255,255,0.95)' }}>
                                    Sadece kaliteli ve güvenilir ürünleri müşterilerimize sunuyoruz.
                                </Typography>
                            </Paper>
                        </Grid>
                        <Grid item xs={4}>
                            <Paper elevation={0} sx={{ 
                                p: 2.5, 
                                textAlign: 'center',
                                borderRadius: 3,
                                height: '100%',
                                transition: 'all 0.3s',
                                border: '2px solid #f0f0f0',
                                background: 'linear-gradient(135deg, #c9a88a 0%, #b89a7e 50%, #a88968 100%)',
                                '&:hover': { 
                                    transform: 'translateY(-8px)', 
                                    boxShadow: '0 12px 40px rgba(184, 154, 126, 0.3)',
                                    borderColor: '#b89a7e'
                                }
                            }}>
                                <Box sx={{ 
                                    width: 60, 
                                    height: 60, 
                                    borderRadius: '50%',
                                    background: 'linear-gradient(135deg, #fff 0%, #f5f5f5 100%)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    mx: 'auto',
                                    mb: 1.5,
                                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                                }}>
                                    <SpeedIcon sx={{ fontSize: 30, color: '#a88968' }} />
                                </Box>
                                <Typography variant="subtitle2" gutterBottom fontWeight="bold" sx={{ color: '#fff' }}>Hız</Typography>
                                <Typography variant="caption" sx={{ lineHeight: 1.5, display: 'block', color: 'rgba(255,255,255,0.95)' }}>
                                    Siparişlerinizi en kısa sürede hazırlıyor ve kargoya teslim ediyoruz.
                                </Typography>
                            </Paper>
                        </Grid>
                    </Grid>
                </Box>

                {/* Why Choose Us */}
                <Paper elevation={0} sx={{ 
                    p: 5, 
                    borderRadius: 4,
                    background: 'linear-gradient(135deg, #e8d5c4 0%, #d4a574 25%, #c9a88a 50%, #b89a7e 75%, #a88968 100%)',
                    color: '#fff',
                    textAlign: 'center'
                }}>
                    <FavoriteIcon sx={{ fontSize: 60, mb: 2, opacity: 0.9 }} />
                    <Typography variant="h4" gutterBottom fontWeight="bold">
                        Neden Bizi Seçmelisiniz?
                    </Typography>
                    <Typography variant="body1" sx={{ maxWidth: 800, mx: 'auto', opacity: 0.95, lineHeight: 1.8 }}>
                        Modern E-Commerce olarak, müşteri memnuniyetini her şeyin üstünde tutuyoruz. Geniş ürün yelpazemiz, rekabetçi fiyatlarımız, hızlı kargo hizmetimiz ve 7/24 müşteri desteğimizle yanınızdayız. Güvenli alışveriş deneyimi ve kolay iade süreçlerimizle alışverişinizi keyifli hale getiriyoruz.
                    </Typography>
                </Paper>
            </Container>
        </Box>
    );
}
