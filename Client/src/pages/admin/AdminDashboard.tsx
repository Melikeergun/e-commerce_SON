import { useEffect, useState } from "react";
import { 
    Box, Button, Paper, Table, TableBody, TableCell, 
    TableContainer, TableHead, TableRow, Typography, 
    IconButton, Dialog, DialogTitle, DialogContent, 
    DialogActions, TextField, Grid
} from "@mui/material";
import { Edit, Delete, Add } from "@mui/icons-material";
import requests from "../../api/requests";
import { IProduct } from "../../model/IProduct";

export default function AdminDashboard() {
    const [products, setProducts] = useState<IProduct[]>([]);
    const [loading, setLoading] = useState(true);
    const [openDialog, setOpenDialog] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Partial<IProduct> | null>(null);

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = () => {
        setLoading(true);
        requests.Catalog.list()
            .then(data => setProducts(data))
            .catch(error => console.log(error))
            .finally(() => setLoading(false));
    };

    const handleOpenDialog = (product?: IProduct) => {
        if (product) {
            setEditingProduct(product);
        } else {
            setEditingProduct({
                name: "",
                description: "",
                price: 0,
                imageUrl: "",
                stock: 0,
                isActive: true,
            });
        }
        setOpenDialog(true);
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
        setEditingProduct(null);
    };

    const handleSave = async () => {
        if (!editingProduct) return;
        
        try {
            if (editingProduct.id) {
                // Update
                await requests.Catalog.update(editingProduct.id, editingProduct);
            } else {
                // Create
                await requests.Catalog.create(editingProduct);
            }
            handleCloseDialog();
            loadProducts();
        } catch (error) {
            console.log(error);
        }
    };

    const handleDelete = async (id: number) => {
        if (window.confirm("Bu ürünü silmek istediğinize emin misiniz?")) {
            try {
                await requests.Catalog.delete(id);
                loadProducts();
            } catch (error) {
                console.log(error);
            }
        }
    };

    if (loading) return <Typography>Yükleniyor...</Typography>;

    return (
        <Box sx={{ p: 3 }}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Typography variant="h4">Ürün Yönetimi</Typography>
                <Button 
                    variant="contained" 
                    startIcon={<Add />} 
                    onClick={() => handleOpenDialog()}
                >
                    Yeni Ürün Ekle
                </Button>
            </Box>

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>ID</TableCell>
                            <TableCell>Görsel</TableCell>
                            <TableCell>Ürün Adı</TableCell>
                            <TableCell>Fiyat</TableCell>
                            <TableCell>Stok</TableCell>
                            <TableCell>Durum</TableCell>
                            <TableCell align="right">İşlemler</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {products.map((product) => (
                            <TableRow key={product.id}>
                                <TableCell>{product.id}</TableCell>
                                <TableCell>
                                    <img 
                                        src={product.imageUrl?.startsWith('http') ? product.imageUrl : `http://localhost:5243/images/${product.imageUrl}`} 
                                        alt={product.name} 
                                        style={{ height: 50, width: 50, objectFit: 'cover' }} 
                                    />
                                </TableCell>
                                <TableCell>{product.name}</TableCell>
                                <TableCell>{product.price} ₺</TableCell>
                                <TableCell>{product.stock}</TableCell>
                                <TableCell>{product.isActive ? "Aktif" : "Pasif"}</TableCell>
                                <TableCell align="right">
                                    <IconButton color="primary" onClick={() => handleOpenDialog(product)}>
                                        <Edit />
                                    </IconButton>
                                    <IconButton color="error" onClick={() => handleDelete(product.id)}>
                                        <Delete />
                                    </IconButton>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            {/* Edit / Create Dialog */}
            <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
                <DialogTitle>{editingProduct?.id ? "Ürünü Düzenle" : "Yeni Ürün Ekle"}</DialogTitle>
                <DialogContent>
                    <Grid container spacing={2} sx={{ mt: 1 }}>
                        <Grid size={{ xs: 12 }}>
                            <TextField
                                fullWidth
                                label="Ürün Adı"
                                value={editingProduct?.name || ""}
                                onChange={(e) => setEditingProduct({...editingProduct, name: e.target.value})}
                            />
                        </Grid>
                        <Grid size={{ xs: 12 }}>
                            <TextField
                                fullWidth
                                multiline
                                rows={3}
                                label="Açıklama"
                                value={editingProduct?.description || ""}
                                onChange={(e) => setEditingProduct({...editingProduct, description: e.target.value})}
                            />
                        </Grid>
                        <Grid size={{ xs: 6 }}>
                            <TextField
                                fullWidth
                                type="number"
                                label="Fiyat (TL)"
                                value={editingProduct?.price || 0}
                                onChange={(e) => setEditingProduct({...editingProduct, price: Number(e.target.value)})}
                            />
                        </Grid>
                        <Grid size={{ xs: 6 }}>
                            <TextField
                                fullWidth
                                type="number"
                                label="Stok"
                                value={editingProduct?.stock || 0}
                                onChange={(e) => setEditingProduct({...editingProduct, stock: Number(e.target.value)})}
                            />
                        </Grid>
                        <Grid size={{ xs: 12 }}>
                            <TextField
                                fullWidth
                                label="Görsel URL (örn. Unsplash URL'si)"
                                value={editingProduct?.imageUrl || ""}
                                onChange={(e) => setEditingProduct({...editingProduct, imageUrl: e.target.value})}
                            />
                            {editingProduct?.imageUrl && (
                                <Box mt={2}>
                                    <img 
                                        src={editingProduct.imageUrl.startsWith('http') ? editingProduct.imageUrl : `http://localhost:5243/images/${editingProduct.imageUrl}`} 
                                        alt="Önizleme" 
                                        style={{ height: 100, objectFit: 'contain' }} 
                                    />
                                </Box>
                            )}
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseDialog}>İptal</Button>
                    <Button variant="contained" onClick={handleSave}>Kaydet</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}
