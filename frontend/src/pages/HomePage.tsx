import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";
import { useCallback, useEffect, useState } from "react";
import type { Product } from "../types/product";
import { BASE_URL } from "../constants/baseUrl";
import { Box, Typography } from "@mui/material";

const HomePage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState(false);
  const fetchProducts = useCallback(async () => {
    try {
      const response = await fetch(`${BASE_URL}/product`);
      const data = await response.json();
      setProducts(data);
    } catch {
      setError(true);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);
  if (error) {
    return (
      <Box sx={{ textAlign: "center", py: 10 }}>
        <Typography variant="h6">تعذر تحميل المنتجات، حاول مرة أخرى</Typography>
      </Box>
    );
  }
  return (
    <>
      <Box sx={{ bgcolor: "#ffffff", pt: 6 }}>
        <Container maxWidth="xl">
          <Typography variant="h5" sx={{ fontWeight: 800, mb: 3 ,color:"#ff69b4" }}>
            وصل حديثا
          </Typography>
          <Grid container spacing={{ xs: 2, md: 3 }}>
            {products.map((p) => (
              <Grid key={p._id} size={{ xs: 6, sm: 4, md: 3 }}>
                <ProductCard {...p} onUpdated={fetchProducts} />
              </Grid>
            ))}
          </Grid>
        </Container>
        <Footer />
      </Box>
    </>
  );
};
export default HomePage;
