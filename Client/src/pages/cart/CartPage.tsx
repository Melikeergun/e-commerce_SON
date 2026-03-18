import {
    Box, Button, Grid, IconButton, Paper,
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Typography
} from "@mui/material";
import { Add, Delete, Remove } from "@mui/icons-material";
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../store/store";
import { addCartItem, removeCartItem } from "../../store/cartSlice";
import CartSummary from "./CartSummary";

export default function CartPage() {
    const dispatch = useAppDispatch();
    const cart = useAppSelector(state => state.cart.cart);
    const [loadingItem, setLoadingItem] = useState<number | null>(null);

    function handleAdd(productId: number) {
        setLoadingItem(productId);
        dispatch(addCartItem({ productId, quantity: 1 }))
            .finally(() => setLoadingItem(null));
    }

    function handleRemove(productId: number) {
        setLoadingItem(productId);
        dispatch(removeCartItem({ productId, quantity: 1 }))
            .finally(() => setLoadingItem(null));
    }

    function handleDelete(productId: number, quantity: number) {
        setLoadingItem(productId);
        dispatch(removeCartItem({ productId, quantity }))
            .finally(() => setLoadingItem(null));
    }

    if (!cart || cart.cartItems.length === 0) {
        return (
            <Box sx={{ textAlign: "center", mt: 8 }}>
                <Typography variant="h5">Sepetiniz boş</Typography>
            </Box>
        );
    }

    return (
        <Grid container spacing={4}>
            {/* Ürün Listesi */}
            <Grid size={{ xs: 12, md: 8 }}>
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Ürün</TableCell>
                                <TableCell align="center">Adet</TableCell>
                                <TableCell align="right">Fiyat</TableCell>
                                <TableCell align="right">Toplam</TableCell>
                                <TableCell />
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {cart.cartItems.map((item) => (
                                <TableRow key={item.productId}>
                                    <TableCell>
                                        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                                            <img
                                                src={`http://localhost:5243/images/${item.imageUrl}`}
                                                style={{ width: 50, height: 50, objectFit: "contain" }}
                                            />
                                            <Typography>{item.name}</Typography>
                                        </Box>
                                    </TableCell>

                                    <TableCell align="center">
                                        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1 }}>
                                            <IconButton
                                                size="small"
                                                color="error"
                                                disabled={loadingItem === item.productId}
                                                onClick={() => handleRemove(item.productId)}
                                            >
                                                <Remove />
                                            </IconButton>
                                            <Typography>{item.quantity}</Typography>
                                            <IconButton
                                                size="small"
                                                color="success"
                                                disabled={loadingItem === item.productId}
                                                onClick={() => handleAdd(item.productId)}
                                            >
                                                <Add />
                                            </IconButton>
                                        </Box>
                                    </TableCell>

                                    <TableCell align="right">
                                        {(item.price / 100).toFixed(2)} ₺
                                    </TableCell>
                                    <TableCell align="right">
                                        {((item.price * item.quantity) / 100).toFixed(2)} ₺
                                    </TableCell>
                                    <TableCell>
                                        <Button
                                            color="error"
                                            startIcon={<Delete />}
                                            disabled={loadingItem === item.productId}
                                            onClick={() => handleDelete(item.productId, item.quantity)}
                                        >
                                            Remove
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Grid>

            {/* Özet */}
            <Grid size={{ xs: 12, md: 4 }}>
                <CartSummary />
            </Grid>
        </Grid>
    );
}
