import {
    Box, Button, CircularProgress, Divider, Grid,
    Table, TableBody, TableCell, TableContainer, TableRow, Typography
} from "@mui/material";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { IProduct } from "../../model/IProduct";
import NotFound from "../../errors/NotFound";
import { AddShoppingCart, Remove, Add } from "@mui/icons-material";
import { useAppDispatch, useAppSelector } from "../../store/store";
import { addCartItem } from "../../store/cartSlice";
import { catalogSelectors, fetchProductById } from "../../store/catalogSlice";

export default function ProductDetailsPage() {
    const { id } = useParams<{ id: string }>();
    const dispatch = useAppDispatch();

    // Önce cache'e bak (Get Data From Cache)
    const cachedProduct = useAppSelector(state =>
        id ? catalogSelectors.selectById(state, parseInt(id)) : undefined
    );

    const [product, setProduct] = useState<IProduct | null>(cachedProduct ?? null);
    const [loading, setLoading] = useState(!cachedProduct);
    const [quantity, setQuantity] = useState(1);
    const [addLoading, setAddLoading] = useState(false);

    useEffect(() => {
        if (cachedProduct) {
            // Cache'de varsa API'ye gitme
            setProduct(cachedProduct);
            setLoading(false);
        } else if (id) {
            // Cache'de yoksa API'den çek ve cache'e ekle
            dispatch(fetchProductById(parseInt(id)))
                .then(result => setProduct(result.payload as IProduct))
                .finally(() => setLoading(false));
        }
    }, [id, cachedProduct, dispatch]);

    function handleAddToCart() {
        setAddLoading(true);
        dispatch(addCartItem({ productId: product!.id, quantity }))
            .finally(() => setAddLoading(false));
    }

    if (loading) return <CircularProgress />;
    if (!product) return <NotFound />;

    return (
        <div>
            <Grid container spacing={6}>
                <Grid size={{ lg: 4, md: 5, sm: 6, xs: 12 }}>
                    <img
                        src={`http://localhost:5243/images/${product.imageUrl}`}
                        style={{ width: '100%', height: 'auto' }}
                    />
                </Grid>
                <Grid size={{ lg: 8, md: 7, sm: 6, xs: 12 }}>
                    <Typography variant="h3">{product.name}</Typography>
                    <Divider sx={{ mb: 2 }} />
                    <Typography variant="h5" color="secondary">
                        {(product.price / 100).toFixed(2)} ₺
                    </Typography>
                    <TableContainer>
                        <Table>
                            <TableBody>
                                <TableRow>
                                    <TableCell>Name</TableCell>
                                    <TableCell>{product.name}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell>Description</TableCell>
                                    <TableCell>{product.description}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell>Stock</TableCell>
                                    <TableCell>{product.stock}</TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </TableContainer>

                    {/* Miktar seçici + Sepete ekle */}
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2, mt: 3 }}>
                        <Button variant="outlined" size="small" onClick={() => setQuantity(q => Math.max(1, q - 1))}>
                            <Remove />
                        </Button>
                        <Typography>{quantity}</Typography>
                        <Button variant="outlined" size="small" onClick={() => setQuantity(q => q + 1)}>
                            <Add />
                        </Button>
                        <Button
                            variant="contained"
                            color="success"
                            startIcon={<AddShoppingCart />}
                            loading={addLoading}
                            onClick={handleAddToCart}
                        >
                            Add to Cart
                        </Button>
                    </Box>
                </Grid>
            </Grid>
        </div>
    );
}