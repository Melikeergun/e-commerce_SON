import ShoppingCart from "@mui/icons-material/ShoppingCart";
import { AppBar, Badge, Box, Button, IconButton, Stack, Toolbar, Typography } from "@mui/material";
import { NavLink } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/store";
import { signOut } from "../store/accountSlice";

const links = [
    { title: "Home", to: "/" },
    { title: "Catalog", to: "/catalog" },
    { title: "About", to: "/about" },
    { title: "Contact", to: "/contact" },
    { title: "Error", to: "/error" }
];

const authLinks = [
    { title: "Login", to: "/login" },
    { title: "Register", to: "/register" }
];

const navStyles = {
    color: "rgba(255,255,255,0.95)",
    textDecoration: "none",
    "&:hover": { 
        color: "#fff", 
        bgcolor: "rgba(255,255,255,0.1)",
        transform: 'translateY(-1px)'
    },
    p: 2,
    mx: 1,
    borderRadius: 2,
    transition: 'all 0.3s',
    "&.active": { 
        color: "#fff", 
        bgcolor: "rgba(255,255,255,0.2)",
        fontWeight: 'bold'
    }
};

export default function Header() {
    const dispatch = useAppDispatch();
    const { user } = useAppSelector(state => state.account);
    const totalItems = useAppSelector(state =>
        state.cart.cart?.cartItems?.reduce((sum, item) => sum + item.quantity, 0) ?? 0
    );

    return (
        <AppBar position="static" sx={{ 
            mb: 4, 
            background: 'linear-gradient(135deg, #e8d5c4 0%, #d4a574 20%, #c9a88a 40%, #b89a7e 60%, #a88968 80%, #9a7a5d 100%)',
            boxShadow: '0 2px 12px rgba(168, 137, 104, 0.3)'
        }}>
            <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>

                {/* LOGO + NAV */}
                <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Typography variant="h6" sx={{ mr: 3 }}>
                        E-Commerce
                    </Typography>
                    <Stack direction="row">
                        {links.map((link) => (
                            <Button
                                key={link.to}
                                component={NavLink}
                                to={link.to}
                                sx={navStyles}
                            >
                                {link.title}
                            </Button>
                        ))}
                        {user && (
                            <Button component={NavLink} to="/admin" sx={navStyles}>
                                Admin
                            </Button>
                        )}
                    </Stack>
                </Box>

                {/* SAĞ KISIM: CART + AUTH */}
                <Box sx={{ display: "flex", alignItems: "center" }}>
                    <IconButton component={NavLink} to="/cart" size="large" color="inherit">
                        <Badge badgeContent={totalItems} color="secondary">
                            <ShoppingCart />
                        </Badge>
                    </IconButton>

                    {/* Kullancı Logged In ise */}
                    {user ? (
                        <Box sx={{ display: "flex", alignItems: "center", ml: 2, gap: 2 }}>
                            <Typography variant="body1">
                                Hoşgeldin, {user.username}
                            </Typography>
                            <Button 
                                color="inherit" 
                                variant="outlined" 
                                onClick={() => dispatch(signOut())}
                                sx={{ ml: 1 }}
                            >
                                Çıkış Yap
                            </Button>
                        </Box>
                    ) : (
                        <Stack direction="row" sx={{ ml: 2 }}>
                            {authLinks.map((link) => (
                                <Button
                                    key={link.to}
                                    component={NavLink}
                                    to={link.to}
                                    sx={navStyles}
                                >
                                    {link.title}
                                </Button>
                            ))}
                        </Stack>
                    )}
                </Box>

            </Toolbar>
        </AppBar>
    );
}