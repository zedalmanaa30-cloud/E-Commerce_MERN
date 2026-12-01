import { isTemplateSpan } from "typescript/unstable/ast";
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
}
export const addItemToCart = async ({
  productId,
  userId,
  quantity,
}: AddItemToCart) => {
  const cart = await getActiveCartForUser({ userId });
  const existsInCart = cart.items.find(
    (p) => p.product.toString() === productId,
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
  if (product.stock < Number(quantity)) {
    return { data: "not enough stock", statusCode: 400 };
  }
  cart.totalAmount += product.price * Number(quantity);
  cart.items.push({
    product: productId,
    unitPrice: product.price,
    quantity: Number(quantity),
  });
   await cart.save();
  return { data: await getActiveCartForUser({ userId, populateProduct: true }), statusCode: 200 };
};
interface updateItemInCart {
  productId: any;
  userId: string;
  quantity: string;
}
export const updateItemInCart = async ({
  productId,
  userId,
  quantity,
}: updateItemInCart) => {
  const cart = await getActiveCartForUser({ userId });
  const existsInCart = cart.items.find(
    (p) => p.product.toString() === productId,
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
    (p) => p.product.toString() !== productId,
  );
  let total = otherCartItems.reduce((sum, product) => {
    sum += product.unitPrice * product.quantity;
    return sum;
  }, 0);
  existsInCart.quantity = Number(quantity);
  total += existsInCart.unitPrice * existsInCart.quantity;
  cart.totalAmount = total;
  await cart.save();
  return { data: await getActiveCartForUser({ userId, populateProduct: true }), statusCode: 200 };
};
interface DeleteItemFromCart {
  productId: any;
  userId: string;
}
export const deleteItemFromCart = async ({
  productId,
  userId,
}: DeleteItemFromCart) => {
  const cart = await getActiveCartForUser({ userId });
  const existsInCart = cart.items.find(
    (p) => p.product.toString() === productId,
  );
  if (!existsInCart) {
    return { data: { message: "product not exists in cart" }, statusCode: 400 };
  }
  const otherCartItems = cart.items.filter(
    (p) => p.product.toString() !== productId,
  );
  const total = otherCartItems.reduce((sum, product) => {
    sum += product.unitPrice * product.quantity;
    return sum;
  }, 0);
  cart.items = otherCartItems;
  cart.totalAmount = total;
  await cart.save();
  return { data: await getActiveCartForUser({ userId, populateProduct: true }), statusCode: 200 };
};

interface Checkout {
  userId: string;
  address: string;
}

export const Checkout = async ({ userId, address }: Checkout) => {
  if (!address) {
    return { data: "please add the address", statusCode: 400 };
  }

  const cart = await getActiveCartForUser({ userId });
  const orderItems: IOrderItem[] = [];
  for (const item of cart.items) {
    const product = await productModel.findById(item.product);

    if (!product) {
      return { data: "product not found", statusCode: 400 };
    }
    const orderItem: IOrderItem = {
      productTitle: product.title,
      productImage: product.image,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
    };
    orderItems.push(orderItem);
  }
  const order = await orderModel.create({
    orderItems,
    total: cart.totalAmount,
    address,
    userId,
  });
  await order.save();
  cart.status = "completed";
  await cart.save();
  return { data: order, statusCode: 200 };
};
