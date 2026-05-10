export interface ResponseResult<T> {
  code: number;
  message: string;
  data: T;
}

export interface User {
  id: number;
  username: string;
  phone: string;
  email: string;
  status: number;
  avatar: string;
  createTime: Date;
  updateTime: Date;
}

export interface LoginResponse {
  user: User;
  token: string;
}

export interface Product {
  id: number;
  productName: string;
  description: string;
  price: number;
  originalPrice?: number;
  stock: number;
  category: string;
  brand: string;
  imageUrl: string;
  status: number;
  isHot?: boolean;
  isNew?: boolean;
  createTime: string;
  updateTime: string;
}

export interface OrderItem {
  id: number;
  orderId: number;
  productId: number;
  productName: string;
  imageUrl?: string;
  quantity: number;
  price: number;
  totalPrice: number;
}

export interface Order {
  id: number;
  orderNo: string;
  userId: number;
  totalAmount: number;
  orderStatus: number;
  orderStatusDesc: string;
  paymentMethod: string;
  address: string;
  phone: string;
  receiver: string;
  remark: string;
  transactionId: string;
  createTime: string;
  orderItems: OrderItem[];
}

export interface Pay {
  id: number;
  orderId: number;
  userId: number;
  amount: number;
  payMethod: string;
  payStatus: string;
  transactionId: string;
  createTime: string;
  updateTime: string;
}

export interface Stock {
  id: number;
  productId: number;
  quantity: number;
  lockedQuantity: number;
  availableQuantity: number;
  createTime: string;
  updateTime: string;
}

export interface Coupon {
  id: number;
  userId: number;
  couponCode: string;
  name: string;
  type: string;
  value: number;
  minOrderAmount: number;
  status: string;
  templateId: number;
  createTime: string;
  updateTime: string;
}

export interface CouponTemplate {
  id: number;
  name: string;
  type: string;
  value: number;
  minOrderAmount: number;
  totalCount: number;
  issuedCount: number;
  startTime: string;
  endTime: string;
  status: string;
  createTime: string;
  updateTime: string;
}

export interface CartItem {
  id: number;
  productId: number;
  product: Product;
  quantity: number;
  selected: boolean;
}

export interface UserRegisterDTO {
  username: string;
  password: string;
  phone: string;
  email?: string;
}

export interface UserLoginDTO {
  username: string;
  password: string;
}

export interface UserUpdateDTO {
  phone?: string;
  email?: string;
  avatar?: string;
}

export interface ChangePasswordDTO {
  oldPassword: string;
  newPassword: string;
}

export interface OrderCreateDTO {
  userId: number;
  address: string;
  phone: string;
  receiver: string;
  remark?: string;
  orderItems: {
    productId: number;
    quantity: number;
  }[];
}

export interface FlashSaleProduct {
  id: number;
  productId: number;
  productName: string;
  imageUrl: string;
  flashSalePrice: number;
  originalPrice: number;
  stock: number;
  sold: number;
  startTime: string;
  endTime: string;
  sortOrder: number;
  createTime: string;
  updateTime: string;
}
