import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ROUTES } from "@/constants/routes";
import { useAuthListener } from "@/hooks/use-auth-listener";
import { Layout } from "@/components/layout/layout";
import { BasketPage } from "@/pages/basket/basket-page";
import { HomePage } from "@/pages/home/home-page";

// Checkout, orders and sign-in pull in Stripe and Firestore, so they load on demand
// and the product grid stays light.
const LoginPage = lazy(() => import("@/pages/login/login-page"));
const OrdersPage = lazy(() => import("@/pages/orders/orders-page"));
const PaymentPage = lazy(() => import("@/pages/payment/payment-page"));

export const App = () => {
  useAuthListener();

  return (
    <BrowserRouter>
      <Suspense>
        <Routes>
          <Route path={ROUTES.login} element={<LoginPage />} />
          <Route element={<Layout />}>
            <Route path={ROUTES.home} element={<HomePage />} />
            <Route path={ROUTES.basket} element={<BasketPage />} />
            <Route path={ROUTES.payment} element={<PaymentPage />} />
            <Route path={ROUTES.orders} element={<OrdersPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};
