import { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';

const Home = lazy(() => import('../pages/Home'));
const Login = lazy(() => import('../pages/Login'));
const Register = lazy(() => import('../pages/Register'));
const ProductDetail = lazy(() => import('../pages/ProductDetail'));
const Products = lazy(() => import('../pages/Products'));
const Cart = lazy(() => import('../pages/Cart'));
const Checkout = lazy(() => import('../pages/Checkout'));
const OrderList = lazy(() => import('../pages/OrderList'));
const OrderDetail = lazy(() => import('../pages/OrderDetail'));
const Pay = lazy(() => import('../pages/Pay'));
const PayResult = lazy(() => import('../pages/PayResult'));
const Coupon = lazy(() => import('../pages/Coupon'));
const UserCenter = lazy(() => import('../pages/UserCenter'));
const Profile = lazy(() => import('../pages/Profile'));
const Points = lazy(() => import('../pages/Points'));
const Wallet = lazy(() => import('../pages/Wallet'));
const Favorites = lazy(() => import('../pages/Favorites'));
const History = lazy(() => import('../pages/History'));
const NotFound = lazy(() => import('../pages/NotFound'));

const LoadingFallback = () => (
  <div
    style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
    }}
  >
    Loading...
  </div>
);

const withSuspense = (Component: React.LazyExoticComponent<React.FC>) => (
  <Suspense fallback={<LoadingFallback />}>
    <Component />
  </Suspense>
);

export const router = createBrowserRouter([
  {
    path: '/',
    element: withSuspense(Home),
  },
  {
    path: '/login',
    element: withSuspense(Login),
  },
  {
    path: '/register',
    element: withSuspense(Register),
  },
  {
    path: '/product/:id',
    element: withSuspense(ProductDetail),
  },
  {
    path: '/products',
    element: withSuspense(Products),
  },
  {
    path: '/cart',
    element: (
      <ProtectedRoute>
        {withSuspense(Cart)}
      </ProtectedRoute>
    ),
  },
  {
    path: '/checkout',
    element: (
      <ProtectedRoute>
        {withSuspense(Checkout)}
      </ProtectedRoute>
    ),
  },
  {
    path: '/order',
    element: (
      <ProtectedRoute>
        {withSuspense(OrderList)}
      </ProtectedRoute>
    ),
  },
  {
    path: '/order/:id',
    element: (
      <ProtectedRoute>
        {withSuspense(OrderDetail)}
      </ProtectedRoute>
    ),
  },
  {
    path: '/pay/:orderId',
    element: (
      <ProtectedRoute>
        {withSuspense(Pay)}
      </ProtectedRoute>
    ),
  },
  {
    path: '/pay/result/:orderId',
    element: (
      <ProtectedRoute>
        {withSuspense(PayResult)}
      </ProtectedRoute>
    ),
  },
  {
    path: '/coupon',
    element: (
      <ProtectedRoute>
        {withSuspense(Coupon)}
      </ProtectedRoute>
    ),
  },
  {
    path: '/user',
    element: (
      <ProtectedRoute>
        {withSuspense(UserCenter)}
      </ProtectedRoute>
    ),
  },
  {
    path: '/user/profile',
    element: (
      <ProtectedRoute>
        {withSuspense(Profile)}
      </ProtectedRoute>
    ),
  },
  {
    path: '/points',
    element: (
      <ProtectedRoute>
        {withSuspense(Points)}
      </ProtectedRoute>
    ),
  },
  {
    path: '/wallet',
    element: (
      <ProtectedRoute>
        {withSuspense(Wallet)}
      </ProtectedRoute>
    ),
  },
  {
    path: '/favorites',
    element: (
      <ProtectedRoute>
        {withSuspense(Favorites)}
      </ProtectedRoute>
    ),
  },
  {
    path: '/history',
    element: (
      <ProtectedRoute>
        {withSuspense(History)}
      </ProtectedRoute>
    ),
  },
  {
    path: '/404',
    element: withSuspense(NotFound),
  },
  {
    path: '*',
    element: <Navigate to="/404" replace />,
  },
]);
