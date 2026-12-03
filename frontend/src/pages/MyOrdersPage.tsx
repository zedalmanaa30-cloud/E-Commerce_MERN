import { useEffect } from "react";
import { useAuth } from "../context/Auth/AuthContext";
import { Box, Chip, Container, Typography } from "@mui/material";
import Footer from "../components/Footer";
import { ORDER_STATUS, ORDER_STATUS_COLOR, type OrderStatus } from "../constants/orderStatus";

const MyOrdersPage = () => {
  const { getMyOrders, myOrders } = useAuth();
  useEffect(() => {
    getMyOrders();
  }, []);
  return (
    <Box sx={{ bgcolor: "#f6f5f3" }}>
      <Container
        fixed
        sx={{ pt: 5, minHeight: "60vh", display: "flex", flexDirection: "column", gap: 2 }}
      >
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
          طلباتي
        </Typography>

        {!myOrders?.length && (
          <Typography color="text.secondary">لا توجد طلبات حتى الآن</Typography>
        )}

        {myOrders?.map((order: any) => (
          <Box
            key={order._id}
            sx={{
              border: "1px solid #ececec",
              bgcolor: "#fff",
              p: 2.5,
              borderRadius: 3,
              display: "flex",
              flexDirection: "column",
              gap: 1,
            }}
          >


            <Box>
              <Chip
                label={order.status ?? ORDER_STATUS.PENDING}
                color={ORDER_STATUS_COLOR[(order.status ?? ORDER_STATUS.PENDING) as OrderStatus]}
                size="small"
                sx={{ fontWeight: 700 }}
              />
            </Box>

            {order.fullName && <Typography>الاسم: {order.fullName}</Typography>}

            {order.phoneNumber && <Typography>رقم الهاتف: {order.phoneNumber}</Typography>}

            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5, mt: 1 }}>
              {order.orderItems.map((item: any) => (
                <Box key={item._id} sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <Box
                    component="img"
                    src={item.productImage}
                    sx={{ width: 64, height: 80, objectFit: "cover", borderRadius: 2 }}
                  />
                  <Typography sx={{ flexGrow: 1 }}>{item.productTitle}</Typography>
                  <Typography color="text.secondary">
                    {item.quantity}x{item.unitPrice} ل.س.ج
                  </Typography>
                </Box>
              ))}
            </Box>

            <Typography variant="h6" sx={{ mt: 1, fontWeight: 800 }}>
              الإجمالي: {order.total} ل.س.ج
            </Typography>
          </Box>
        ))}
      </Container>
      <Footer />
    </Box>
  );
};

export default MyOrdersPage;