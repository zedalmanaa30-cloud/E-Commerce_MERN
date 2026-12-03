export const FULL_NAME_MIN_LENGTH = 5; // الاسم يجب أن يكون أكبر من 5 محارف
export const PHONE_LENGTH = 10; // الرقم يجب أن يكون 10 أرقام
export const PASSWORD_MIN_LENGTH = 6;

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// كل دالة ترجع "" إذا كانت القيمة صحيحة، أو نص الخطأ إذا كانت خاطئة

export const validateFullName = (value: string): string => {
  const v = value.trim();
  if (!v) return "الاسم مطلوب";
  if (v.length <= FULL_NAME_MIN_LENGTH)
    return `الاسم يجب أن يكون أكبر من ${FULL_NAME_MIN_LENGTH} محارف`;
  return "";
};

export const validatePhone = (value: string): string => {
  const v = value.trim();
  if (!v) return "رقم الهاتف مطلوب";
  if (!/^\d+$/.test(v)) return "الرقم يجب أن يحتوي على أرقام فقط";
  if (v.length !== PHONE_LENGTH)
    return `الرقم يجب أن يكون ${PHONE_LENGTH} أرقام بالضبط`;
  return "";
};

export const validateShortName =
  (label: string, min = 2) =>
  (value: string): string => {
    const v = value.trim();
    if (!v) return `${label} مطلوب`;
    if (v.length < min) return `${label} يجب ألا يقل عن ${min} أحرف`;
    return "";
  };

export const validateEmail = (value: string): string => {
  const v = value.trim();
  if (!v) return "البريد الالكتروني مطلوب";
  if (!emailRegex.test(v)) return "البريد الالكتروني غير صالح";
  return "";
};

export const validatePassword = (value: string): string => {
  if (!value) return "كلمة المرور مطلوبة";
  if (value.length < PASSWORD_MIN_LENGTH)
    return `كلمة المرور يجب ألا تقل عن ${PASSWORD_MIN_LENGTH} محارف`;
  return "";
};

// لصفحة تسجيل الدخول: يكفي ألا تكون فارغة
export const validateRequiredPassword = (value: string): string =>
  value ? "" : "كلمة المرور مطلوبة";

// ---------- المنتجات (للأدمن) ----------
export const validateProductTitle = validateShortName("اسم المنتج", 2);

export const validateProductDescription = (value: string): string =>
  value.trim() ? "" : "وصف المنتج مطلوب";

export const validateProductPrice = (value: string): string => {
  const v = value.trim();
  if (!v) return "السعر مطلوب";
  if (!/^\d+(\.\d+)?$/.test(v)) return "السعر يجب أن يكون رقما";
  if (Number(v) <= 0) return "السعر يجب أن يكون أكبر من 0";
  return "";
};

export const hasErrors = (errors: Record<string, string>): boolean =>
  Object.values(errors).some(Boolean);

export const FRIENDLY_VALIDATION_MESSAGE =
  "عذرًا 😊 يرجى مراجعة الحقول المظللة وتصحيحها ثم المحاولة من جديد";
export const FRIENDLY_SERVER_MESSAGE =
  "عذرًا 🙏 حدث خطأ غير متوقع، حاول مرة أخرى بعد قليل";
