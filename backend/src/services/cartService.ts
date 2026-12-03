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
  address: string;
  orderType:string;
  deleveryFee:number;
  shippingFee:number;
}

const isValidFee = (fee: unknown): fee is number =>
  typeof fee === "number" && Number.isFinite(fee) && fee >= 0;

export const Checkout = async ({ userId, fullName, phoneNumber, address ,orderType,deleveryFee,shippingFee}: Checkout) => {
  // ---- التحقق من وجود القيم ونوعها ----
  if (!userId) {
    return { data: "المستخدم غير معروف", statusCode: 401 };
  }
  if (
    typeof fullName !== "string" ||
    typeof phoneNumber !== "string" ||
    typeof address !== "string" ||
    typeof orderType !== "string"
  ) {
    return { data: "يرجى تعبئة جميع الحقول", statusCode: 400 };
  }

  const cleanFullName = fullName.trim();
  const cleanPhone = phoneNumber.trim();
  const cleanAddress = address.trim();

  // ---- الاسم الثلاثي: أكبر من 5 محارف ----
  if (!cleanFullName) {
    return { data: "الاسم مطلوب", statusCode: 400 };
  }
  if (cleanFullName.length <= 5) {
    return { data: "الاسم يجب أن يكون أكبر من 5 محارف", statusCode: 400 };
  }

  // ---- رقم الهاتف: 10 أرقام بالضبط ----
  if (!cleanPhone) {
    return { data: "رقم الهاتف مطلوب", statusCode: 400 };
  }
  if (!/^\d{10}$/.test(cleanPhone)) {
    return { data: "رقم الهاتف يجب أن يتكون من 10 أرقام", statusCode: 400 };
  }

  // ---- العنوان / المنطقة ----
  if (!cleanAddress) {
    return { data: "يرجى اختيار المنطقة", statusCode: 400 };
  }

  // ---- طريقة الاستلام ----
  if (orderType !== "توصيل" && orderType !== "شحن") {
    return { data: "طريقة الاستلام غير صالحة", statusCode: 400 };
  }

  // ---- الرسوم ----
  if (!isValidFee(deleveryFee) || !isValidFee(shippingFee)) {
    return { data: "قيمة الرسوم غير صالحة", statusCode: 400 };
  }
  if (orderType === "توصيل" && shippingFee !== 0) {
    return { data: "رسوم الشحن غير صالحة لطلب توصيل", statusCode: 400 };
  }
  if (orderType === "شحن" && deleveryFee !== 0) {
    return { data: "رسوم التوصيل غير صالحة لطلب شحن", statusCode: 400 };
  }

  const cart = await getActiveCartForUser({ userId });
  if (cart.items.length === 0) {
    return { data: "العربة فارغة", statusCode: 400 };
  }
  const orderItems: IOrderItem[] = [];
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
    const orderItem: IOrderItem = {
      productTitle: product.title,
      productImage,
      quantity: item.quantity,
      unitPrice: product.price,
      size: item.size,
      color: item.color,
      colorLabel: colorInfo?.label ?? item.color,
      colorHex: colorInfo?.hex,
    };
    orderItems.push(orderItem);
  }

  const order = await orderModel.create({
    orderItems,
    total: cart.totalAmount + Number(deleveryFee) + Number(shippingFee),
    fullName: cleanFullName,
    phoneNumber: cleanPhone,
    address: cleanAddress,
    userId,
    orderType,
    deleveryFee,
    shippingFee

  });
  await order.save();
  cart.status = "completed";
  await cart.save();
  return { data: order, statusCode: 200 };
};