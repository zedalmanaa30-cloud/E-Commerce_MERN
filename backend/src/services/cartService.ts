import { findArea } from "../constants/areas";
import { cartModel } from "../models/cartModel";
import { IOrderItem, orderModel } from "../models/orderModel";
import productModel from "../models/productModel";


interface CreateCartForUser {
  userId: string;
}

const createCartForUser = async ({ userId }: CreateCartForUser) => {
  const cart = await cartModel.create({ userId, totalAmount: 0 });
  await cart.save();
  return cart;
};

interface GetActiveCartForUser {
  userId: string;
  populateProduct?: boolean;
}
export const getActiveCartForUser = async ({
  userId,
  populateProduct,
}: GetActiveCartForUser) => {
  let cart;
  if (populateProduct) {
    cart = await cartModel
      .findOne({ userId, status: "active" })
      .populate("items.product");
  } else {
    cart = await cartModel.findOne({ userId, status: "active" });
  }
  if (!cart) {
    cart = await createCartForUser({ userId });
  }
  return cart;
};
interface ClearCart {
  userId: string;
}
export const clearCart = async ({ userId }: ClearCart) => {
  const cart = await getActiveCartForUser({ userId });
  cart.items = [];
  cart.totalAmount = 0;
  await cart.save();
  return {
    data: await getActiveCartForUser({ userId, populateProduct: true }),
    statusCode: 200,
  };
};
interface AddItemToCart {
  productId: any;
  userId: string;
  quantity: string;
  color: string;
  size: string;
}
export const addItemToCart = async ({
  productId,
  userId,
  quantity,
  color,
  size,
}: AddItemToCart) => {
  const cart = await getActiveCartForUser({ userId });
  const existsInCart = cart.items.find(
    (p) =>
      p.product.toString() === productId && p.color === color && p.size === size,
  );
  if (existsInCart) {
    return {
      data: { message: "product already exists in cart" },
      statusCode: 400,
    };
  }
  const product = await productModel.findById(productId);

  if (!product) {
    return { data: "product not found", statusCode: 400 };
  }
  if (!product.images.has(color) || !product.sizes.includes(size)) {
    return { data: "color or size not available", statusCode: 400 };
  }
  if (product.stock < Number(quantity)) {
    return { data: "not enough stock", statusCode: 400 };
  }
  cart.totalAmount += product.price * Number(quantity);
  cart.items.push({
    product: productId,
    color,
    size,
    unitPrice: product.price,
    quantity: Number(quantity),
  });
  await cart.save();
  return {
    data: await getActiveCartForUser({ userId, populateProduct: true }),
    statusCode: 200,
  };
};
interface updateItemInCart {
  productId: any;
  userId: string;
  quantity: string;
  color: string;
  size: string;
}
export const updateItemInCart = async ({
  productId,
  userId,
  quantity,
  color,
  size,
}: updateItemInCart) => {
  const cart = await getActiveCartForUser({ userId });
  const existsInCart = cart.items.find(
    (p) =>
      p.product.toString() === productId && p.color === color && p.size === size,
  );
  if (!existsInCart) {
    return { data: { message: "product not exists in cart" }, statusCode: 400 };
  }
  const product = await productModel.findById(productId);

  if (!product) {
    return { data: "product not found", statusCode: 400 };
  }
  if (product.stock < Number(quantity)) {
    return { data: "not enough stock", statusCode: 400 };
  }

  const otherCartItems = cart.items.filter(
    (p) =>
      !(
        p.product.toString() === productId &&
        p.color === color &&
        p.size === size
      ),
  );
  let total = otherCartItems.reduce((sum, product) => {
    sum += product.unitPrice * product.quantity;
    return sum;
  }, 0);
  existsInCart.quantity = Number(quantity);
  total += existsInCart.unitPrice * existsInCart.quantity;
  cart.totalAmount = total;
  await cart.save();
  return {
    data: await getActiveCartForUser({ userId, populateProduct: true }),
    statusCode: 200,
  };
};
interface DeleteItemFromCart {
  productId: any;
  userId: string;
  color: string;
  size: string;
}
export const deleteItemFromCart = async ({
  productId,
  userId,
  color,
  size,
}: DeleteItemFromCart) => {
  const cart = await getActiveCartForUser({ userId });
  const existsInCart = cart.items.find(
    (p) =>
      p.product.toString() === productId && p.color === color && p.size === size,
  );
  if (!existsInCart) {
    return { data: { message: "product not exists in cart" }, statusCode: 400 };
  }
  const otherCartItems = cart.items.filter(
    (p) =>
      !(
        p.product.toString() === productId &&
        p.color === color &&
        p.size === size
      ),
  );
  const total = otherCartItems.reduce((sum, product) => {
    sum += product.unitPrice * product.quantity;
    return sum;
  }, 0);
  cart.items = otherCartItems;
  cart.totalAmount = total;
  await cart.save();
  return {
    data: await getActiveCartForUser({ userId, populateProduct: true }),
    statusCode: 200,
  };
};

interface Checkout {
  userId: string;
  fullName: string;
  phoneNumber: string;
  areaId: string;
  orderType: string;
}

export const Checkout = async ({ userId, fullName, phoneNumber, areaId, orderType }: Checkout) => {
  // ---- التحقق من وجود القيم ونوعها ----
  if (!userId) {
    return { data: "المستخدم غير معروف", statusCode: 401 };
  }
  if (
    typeof fullName !== "string" ||
    typeof phoneNumber !== "string" ||
    typeof areaId !== "string" ||
    typeof orderType !== "string"
  ) {
    return { data: "يرجى تعبئة جميع الحقول", statusCode: 400 };
  }

  const cleanFullName = fullName.trim();
  const cleanPhone = phoneNumber.trim();

  // ---- الاسم الثلاثي: 6 محارف على الأقل ----
  if (!cleanFullName) {
    return { data: "الاسم مطلوب", statusCode: 400 };
  }
  if (cleanFullName.length < 6) {
    return { data: "الاسم يجب ألا يقل عن 6 محارف", statusCode: 400 };
  }

  // ---- رقم الهاتف: 10 أرقام بالضبط ----
  if (!cleanPhone) {
    return { data: "رقم الهاتف مطلوب", statusCode: 400 };
  }
  if (!/^\d{10}$/.test(cleanPhone)) {
    return { data: "رقم الهاتف يجب أن يتكون من 10 أرقام", statusCode: 400 };
  }

  // ---- طريقة الاستلام والمنطقة: الرسوم تُحسب هنا ولا تُؤخذ من العميل ----
  if (orderType !== "توصيل" && orderType !== "شحن") {
    return { data: "طريقة الاستلام غير صالحة", statusCode: 400 };
  }
  const area = findArea(orderType, areaId);
  if (!area) {
    return { data: "يرجى اختيار المنطقة", statusCode: 400 };
  }
  const deleveryFee = orderType === "توصيل" ? area.fee : 0;
  const shippingFee = orderType === "شحن" ? area.fee : 0;

  const cart = await getActiveCartForUser({ userId });
  if (cart.items.length === 0) {
    return { data: "العربة فارغة", statusCode: 400 };
  }

  const orderItems: IOrderItem[] = [];
  const reservations: { productId: any; quantity: number; title: string }[] = [];
  let subtotal = 0;
  for (const item of cart.items) {
    const product = await productModel.findById(item.product);

    if (!product) {
      return { data: "product not found", statusCode: 400 };
    }
    const productImage = product.images.get(item.color);
    if (!productImage || !product.sizes.includes(item.size)) {
      return { data: "color or size not available", statusCode: 400 };
    }
    const colorInfo = product.colors.find((c) => c.key === item.color);
    orderItems.push({
      productId: product._id,
      productTitle: product.title,
      productImage,
      quantity: item.quantity,
      unitPrice: product.price,
      size: item.size,
      color: item.color,
      colorLabel: colorInfo?.label ?? item.color,
      colorHex: colorInfo?.hex,
    });
    // الإجمالي من نفس الأسعار المخزنة في بنود الطلب
    subtotal += product.price * item.quantity;
    reservations.push({ productId: product._id, quantity: item.quantity, title: product.title });
  }

  // ---- حجز المخزون (ذري: ينجح فقط إذا الكمية متوفرة) ----
  const reserved: { productId: any; quantity: number }[] = [];
  const rollbackStock = async () => {
    for (const r of reserved) {
      await productModel.updateOne({ _id: r.productId }, { $inc: { stock: r.quantity } });
    }
  };
  for (const r of reservations) {
    const updated = await productModel.findOneAndUpdate(
      { _id: r.productId, stock: { $gte: r.quantity } },
      { $inc: { stock: -r.quantity } }
    );
    if (!updated) {
      await rollbackStock();
      return { data: `الكمية المطلوبة غير متوفرة للمنتج: ${r.title}`, statusCode: 400 };
    }
    reserved.push({ productId: r.productId, quantity: r.quantity });
  }

  try {
    const order = await orderModel.create({
      orderItems,
      total: subtotal + deleveryFee + shippingFee,
      fullName: cleanFullName,
      phoneNumber: cleanPhone,
      address: area.name,
      userId,
      orderType,
      deleveryFee,
      shippingFee,
    });
    cart.status = "completed";
    await cart.save();
    return { data: order, statusCode: 200 };
  } catch (err) {
    await rollbackStock(); // فشل إنشاء الطلب: نعيد المخزون
    throw err;
  }
};