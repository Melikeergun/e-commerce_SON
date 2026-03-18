import { useEffect } from "react";
import ProductList from "./ProductList";
import { CircularProgress } from "@mui/material";
import { useAppDispatch, useAppSelector } from "../../store/store";
import { catalogSelectors, fetchProducts } from "../../store/catalogSlice";

export default function CatalogPage() {
    const dispatch = useAppDispatch();

    // Redux'tan ürünleri al (EntityAdapter selector'ı)
    const products = useAppSelector(catalogSelectors.selectAll);
    const status = useAppSelector(state => state.catalog.status);

    useEffect(() => {
        // Eğer ürünler zaten cache'de varsa tekrar çekme (Get Data From Cache)
        if (products.length === 0) {
            dispatch(fetchProducts());
        }
    }, [dispatch, products.length]);

    if (status === "loading") return <CircularProgress />;

    return (
        <ProductList products={products} />
    );
}