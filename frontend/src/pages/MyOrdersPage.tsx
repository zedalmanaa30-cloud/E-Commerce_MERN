import { useEffect } from "react";
import { brand } from "../theme/brand";
import { useAuth } from "../context/Auth/AuthContext";
import { Box, Chip, Container, Typography } from "@mui/material";
import { ORDER_STATUS, ORDER_STATUS_COLOR } from "../constants/orderStatus";
import Footer from "../components/Footer";

const MyOrdersPage = () => {
  const { getMyOrders, myOrders } = useAuth();
  useEffect(() => {
    getMyOrders();
  }, []);
  return (
    <Box sx={{ bgcolor: brand.pageBg }}>
      <Container
        fixed
        sx={{ pt: { xs: 3, md: 5 }, minHeight: "60vh", display: "flex", flexDirection: "column", gap: 2 }}
      >
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, fontSize: { xs: 24, md: 34 } }}>
          طلباتي
        </Typography>

        {!myOrders?.length && (
          <Typography color="text.secondary">لا توجد طلبات حتى الآن</Typography>
        )}

        {myOrders?.map((order: any) => (
          <Box
            key={order._id}
            sx={{
              border: `1px solid ${brand.border}`,
              bgcolor: "#fff",
              p: { xs: 2, sm: 2.5 },
              borderRadius: 3,
              display: "flex",
              flexDirection: "column",
              gap: 1,
            }}
          >
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1 }}>
              <Chip
                label={order.status ?? ORDER_STATUS.PENDING}
                color={ORDER_STATUS_COLOR[(order.status ?? ORDER_STATUS.PENDING) as keyof typeof ORDER_STATUS_COLOR]}
                sx={{ fontWeight: 700 }}
              />
              {order.createdAt && (
                <Typography sx={{ color: "text.secondary", fontSize: 13 }}>
                  {new Date(order.createdAt).toLocaleString("ar")}
                </Typography>
              )}
            </Box>

            {order.fullName && <Typography>الاسم: {order.fullName}</Typography>}

            {order.phoneNumber && <Typography>رقم الهاتف: {order.phoneNumber}</Typography>}

            {order.orderType && (
              <Typography>
                طريقة الاستلام: {order.orderType}
                {order.address ? ` - ${order.address}` : ""}
              </Typography>
            )}

            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5, mt: 1 }}>
              {order.orderItems.map((item: any) => (
                <Box key={item._id} sx={{ display: "flex", alignItems: "center", gap: { xs: 1.5, sm: 2 } }}>
                  <Box
                    component="img"
                    src={item.productImage}
                    sx={{ width: 64, height: 80, objectFit: "cover", borderRadius: 2 }}
                  />
                  <Typography sx={{ flexGrow: 1, minWidth: 0 }}>{item.productTitle}</Typography>
                  <Typography color="text.secondary" sx={{ whiteSpace: "nowrap", fontSize: { xs: 13, sm: 16 } }}>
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