import { Box, Button, Paper, Table, TableBody, TableCell, TableContainer, TableRow } from "@mui/material";
import { useAppSelector } from "../../store/store";

export default function CartSummary() {
    const cart = useAppSelector(state => state.cart.cart);

    const subtotal = cart?.cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0) ?? 0;

    return (
        <TableContainer component={Paper} variant="outlined">
            <Table>
                <TableBody>
                    <TableRow>
                        <TableCell>Subtotal</TableCell>
                        <TableCell align="right">{(subtotal / 100).toFixed(2)} ₺</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell>Shipping</TableCell>
                        <TableCell align="right">Free</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell><strong>Total</strong></TableCell>
                        <TableCell align="right"><strong>{(subtotal / 100).toFixed(2)} ₺</strong></TableCell>
                    </TableRow>
                </TableBody>
            </Table>
            <Box sx={{ p: 2 }}>
                <Button variant="contained" fullWidth>Checkout</Button>
            </Box>
        </TableContainer>
    );
}
