import { createBrowserRouter } from "react-router-dom";

import { SellerLogin } from "../pages/seller/auth/login";
import { ForgotPassword } from "../pages/seller/auth/forget-password";
import { SellerSignup } from "../pages/seller/auth/seller-signup";
import { DashboardLayout } from "../layout/seller/dashboard-layout";
import ProductPage from "../pages/seller/dashboard/product";
import DashboardPage from "../pages/seller/dashboard/dashboard";
import SettingsPage from "../pages/seller/dashboard/settings";
import ListNewProductPage from "../pages/seller/dashboard/product/components/list-new-product";
import HomePage from "@/pages/buyer/home";
import ProductDetailsPage from "@/pages/buyer/product-detail";
import { WebsiteLayout } from "@/layout/buyer/website-layout";
import CategoryPage from "@/pages/buyer/category-details";
import BuyerSignup from "@/pages/buyer/auth/buyer-signup";
import NotFoundPage from "@/pages/utils/not-found";
import VerifyBuyerSignup from "@/pages/buyer/auth/verify-signup";
import BuyerChatPage from "@/pages/buyer/chat/buyer-chat";
import SellerChatList from "@/pages/seller/chats";
import SellerChatPage from "@/pages/seller/chats/components/seller-chat";
import CommentsListPage from "@/pages/seller/comments";
import CommentReplyPage from "@/pages/seller/comments/components/comment-reply";
import EditProductPage from "@/pages/seller/dashboard/product/components/edit-product";

const router = createBrowserRouter([
  {
    path: "/",
    element: <WebsiteLayout />,
    children: [
      {
        index: true, // "/" route
        element: <HomePage />,
      },
      {
        path: "product/:id",
        element: <ProductDetailsPage />,
      },
      {
        path: "category/:id",
        element: <CategoryPage />,
      },
      {
        path: "buyer-signup",
        element: <BuyerSignup />,
      },
      {
        path: "verify-email/:id",
        element: <VerifyBuyerSignup />,
      },
      {
        path: "seller-login",
        element: <SellerLogin />,
      },
      {
        path: "seller-forget-password",
        element: <ForgotPassword />,
      },
      {
        path: "seller-signup",
        element: <SellerSignup />,
      },
      {
        path: "chat/:roomId",
        element: <BuyerChatPage />,
      },
    ],
  },
  {
    path: "/seller-dashboard",
    element: <DashboardLayout />,
    children: [
      {
        path: "dashboard",
        element: <DashboardPage />,
      },
      {
        path: "products",
        element: <ProductPage />,
      },
      {
        path: "list-product",
        element: <ListNewProductPage />,
      },
      {
        path: "edit-product/:productId",
        element: <EditProductPage />,
      },
      {
        path: "settings",
        element: <SettingsPage />,
      },
      {
        path: "chats",
        element: <SellerChatList />,
      },
      {
        path: "chats/:roomId",
        element: <SellerChatPage />,
      },
      {
        path: "comments",
        element: <CommentsListPage />,
      },
      {
        path: "comments/:commentId",
        element: <CommentReplyPage />,
      },
    ],
  },
  { path: "*", element: <NotFoundPage /> },
]);

export default router;
