// مناطق التوصيل والشحن ورسومها: المرجع الوحيد للأسعار (السيرفر هو من يحسب الرسوم)
// يجب أن تتطابق id مع الموجودة في الفرونت (deliveryAreas / shippingAreas)
export const deliveryAreas = [
    { id: "area1", name: "المزرعة", fee: 10 },
    { id: "area2", name: "الحمرا", fee: 20 },
    { id: "area3", name: "المهاجرين", fee: 30 },
];

export const shippingAreas = [
    { id: "area1", name: "حلب", fee: 10 },
    { id: "area2", name: "دمشق", fee: 20 },
    { id: "area3", name: "اللاذقية", fee: 30 },
];

export const findArea = (orderType: string, areaId: string) =>
    (orderType === "توصيل" ? deliveryAreas : shippingAreas).find((a) => a.id === areaId);