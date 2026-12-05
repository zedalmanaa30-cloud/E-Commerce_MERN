import { useCallback, useEffect, useState } from "react";
import { Box, Button, Chip, CircularProgress, Container, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import FriendlyToast from "../components/FriendlyToast";
import { BASE_URL } from "../constants/baseUrl";
import { useAuth } from "../context/Auth/AuthContext";
import { brand } from "../theme/brand";
import { ORDER_STATUS, ORDER_STATUS_COLOR, type OrderStatus } from "../constants/orderStatus";

interface OrderItem {
  _id: string;
  productTitle: string;
  productImage: string;
  unitPrice: number;
  quantity: number;
  size: string;
  color: string;
  colorLabel?: string;
  colorHex?: string;
}

interface Order {
  _id: string;
  fullName: string;
  phoneNumber: string;
  address: string;
  orderType: string;
  total: number;
  status?: OrderStatus;
  createdAt?: string;
  orderItems: OrderItem[];
}

const card = {
  bgcolor: "#fff",
  border: `1px solid ${brand.border}`,
  borderRadius: 3,
  p: 2.5,
};

const AdminOrdersPage = () => {
  const { token } = useAuth();
  const navigate = useNavigate();

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | OrderStatus>("all");
  const [toast, setToast] = useState({ open: false, message: "" });
  const showToast = (message: string) => setToast({ open: true, message });

  // جلب جميع الطلبات (يُستخدم أيضا كـ "ريفرش" بعد كل تعديل)
  const fetchOrders = useCallback(async () => {
    try {
      const response = await fetch(`${BASE_URL}/user/admin/orders`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.status === 401) {
        navigate("/login", { replace: true }); // توكن منتهي أو غير صالح
        return;
      }
      if (response.status === 403) {
        navigate("/", { replace: true }); // مسجّل لكن ليس أدمن
        return;
      }
      if (!response.ok) {
        showToast("عذرًا 🙏 تعذر تحميل الطلبات، حاول مرة أخرى");
        return;
      }
      setOrders(await response.json());
    } catch {
      showToast("عذرًا 🙏 تعذر الاتصال بالسيرفر، حاول مرة أخرى");
    } finally {
      setLoading(false);
    }
  }, [token, navigate]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const updateStatus = async (orderId: string, status: OrderStatus) => {
    setUpdatingId(orderId);
    try {
      const response = await fetch(`${BASE_URL}/user/admin/orders/${orderId}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      if (response.status === 401) {
        navigate("/login", { replace: true });
        return;
      }
      if (response.status === 409) {
        // تم اتخاذ قرار على هذا الطلب مسبقا (مثلا من نافذة أخرى): نحدّث الصفحة فقط
        showToast("تنبيه 😊 تم اتخاذ قرار بشأن هذا الطلب مسبقا");
        await fetchOrders();
        return;
      }
      if (!response.ok) {
        showToast("عذرًا 🙏 تعذر تحديث حالة الطلب، حاول مرة أخرى");
        return;
      }
      await fetchOrders(); // تحديث الصفحة لإظهار الحالة الجديدة
    } catch {
      showToast("عذرًا 🙏 تعذر الاتصال بالسيرفر، حاول مرة أخرى");
    } finally {
      setUpdatingId(null);
    }
  };

  const getStatus = (o: Order) => o.status ?? ORDER_STATUS.PENDING;
  const filteredOrders = [...orders]
    .sort((x, y) => new Date(y.createdAt ?? 0).getTime() - new Date(x.createdAt ?? 0).getTime())
    .filter((o) => filter === "all" || getStatus(o) === filter);

  const renderOrder = (order: Order) => {
    const status = getStatus(order);
    const isUpdating = updatingId === order._id;
    // القرار نهائي: بعد التأكيد أو الإلغاء يتعطل الزران ولا يمكن التراجع
    const isLocked = status !== ORDER_STATUS.PENDING;

    return (
      <Box key={order._id} sx={{ ...card, display: "flex", flexDirection: "column", gap: 1.5 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 1,
          }}
        >
          <Chip
            label={status}
            color={ORDER_STATUS_COLOR[status]}
            sx={{ fontWeight: 700 }}
          />
          {order.createdAt && (
            <Typography sx={{ color: "text.secondary", fontSize: 13 }}>
              {new Date(order.createdAt).toLocaleString("ar")}
            </Typography>
          )}
        </Box>

        <Box>
          <Typography>
            <b>الاسم الثلاثي:</b> {order.fullName}
          </Typography>
          <Typography>
            <b>رقم الهاتف:</b> {order.phoneNumber}
          </Typography>
          <Typography>
            <b>طريقة الاستلام:</b> {order.orderType} - {order.address}
          </Typography>
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5, mt: 1 }}>
          {order.orderItems.map((item) => (
            <Box
              key={item._id}
              sx={{ display: "flex", alignItems: "center", gap: 2, flexWrap: "wrap" }}
            >
              <Box
                component="img"
                src={item.productImage}
                alt={item.productTitle}
                sx={{ width: 70, height: 90, objectFit: "cover", borderRadius: 2 }}
              />
              <Box sx={{ flexGrow: 1 }}>
                <Typography sx={{ fontWeight: 700 }}>{item.productTitle}</Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap" }}>
                  <Typography sx={{ color: "text.secondary", fontSize: 14 }}>اللون:</Typography>
                  {item.colorHex && (
                    <Box
                      sx={{
                        width: 16,
                        height: 16,
                        borderRadius: "50%",
                        bgcolor: item.colorHex,
                        border: "1px solid #ccc",
                      }}
                    />
                  )}
                  <Typography sx={{ color: "text.secondary", fontSize: 14 }}>
                    {item.colorLabel ?? item.color} | القياس: {item.size}
                  </Typography>
                </Box>
              </Box>
              <Typography color="text.secondary">
                {item.quantity}x{item.unitPrice} ل.س.ج
              </Typography>
            </Box>
          ))}
        </Box>

        <Typography variant="h6" sx={{ fontWeight: 800 }}>
          الإجمالي: {order.total} ل.س.ج
        </Typography>

        <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", mt: 0.5 }}>
          <Button
            variant="contained"
            disabled={isUpdating || isLocked}
            onClick={() => updateStatus(order._id, ORDER_STATUS.CONFIRMED)}
            sx={{
              flex: 1,
              minWidth: 140,
              bgcolor: "#2e7d32",
              borderRadius: 10,
              py: 1.2,
              "&:hover": { bgcolor: "#1b5e20" },
            }}
          >
            تأكيد الطلب
          </Button>
          <Button
            variant="outlined"
            color="error"
            disabled={isUpdating || isLocked}
            onClick={() => updateStatus(order._id, ORDER_STATUS.CANCELLED)}
            sx={{ flex: 1, minWidth: 140, borderRadius: 10, py: 1.2 }}
          >
            إلغاء الطلب
          </Button>
        </Box>
      </Box>
    );
  };

  return (
    <Box sx={{ bgcolor: brand.pageBg }}>
      <Container
        fixed
        sx={{ pt: { xs: 3, md: 5 }, minHeight: "60vh", display: "flex", flexDirection: "column", gap: 2 }}
      >
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, fontSize: { xs: 24, md: 34 } }}>
          إدارة الطلبات
        </Typography>

        {!loading && orders.length > 0 && (
          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 1 }}>
            {(["all", ...Object.values(ORDER_STATUS)] as ("all" | OrderStatus)[]).map((s) => {
              const count = s === "all" ? orders.length : orders.filter((o) => getStatus(o) === s).length;
              const selected = filter === s;
              return (
                <Chip
                  key={s}
                  clickable
                  onClick={() => setFilter(s)}
                  label={`${s === "all" ? "الكل" : s} (${count})`}
                  sx={{
                    fontWeight: 700,
                    bgcolor: selected ? brand.ink : "#fff",
                    color: selected ? "#fff" : brand.ink,
                    border: `1px solid ${brand.ink}`,
                    "&:hover": { bgcolor: selected ? brand.inkHover : "#f0f0f0" },
                  }}
                />
              );
            })}
          </Box>
        )}

        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
            <CircularProgress sx={{ color: brand.ink }} />
          </Box>
        ) : orders.length === 0 ? (
          <Typography color="text.secondary">لا توجد طلبات حتى الآن</Typography>
        ) : filteredOrders.length === 0 ? (
          <Typography color="text.secondary">لا توجد طلبات في هذا التصنيف</Typography>
        ) : (
          filteredOrders.map(renderOrder)
        )}
      </Container>
      <Footer />
      <FriendlyToast
        open={toast.open}
        message={toast.message}
        onClose={() => setToast((t) => ({ ...t, open: false }))}
      />
    </Box>
  );
};

export default AdminOrdersPage;