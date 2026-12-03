export const ORDER_STATUS = {
  PENDING: "قيد التنفيذ",
  CONFIRMED: "تم التأكيد",
  CANCELLED: "ملغي",
} as const;

export type OrderStatus = (typeof ORDER_STATUS)[keyof typeof ORDER_STATUS];

// ألوان شارة الحالة
export const ORDER_STATUS_COLOR: Record<OrderStatus, "warning" | "success" | "error"> = {
  [ORDER_STATUS.PENDING]: "warning",
  [ORDER_STATUS.CONFIRMED]: "success",
  [ORDER_STATUS.CANCELLED]: "error",
};