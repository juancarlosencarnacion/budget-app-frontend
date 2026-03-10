import { Routes, Route } from "react-router-dom";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import Dashboard from "../pages/Dashboard";
import Categories from "../pages/Categories";
import Expenses from "../pages/Expenses";

import PrivateRoute from "../routes/PrivateRoute";

import PublicRoute from "../routes/PublicRoute";
import MainLayout from "../layouts/MainLayout";

import { AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom";
import PageTransition from "../layouts/PageTransition";
export default function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/login"
          element={
            <PublicRoute>
              <PageTransition>
                <Login />
              </PageTransition>
            </PublicRoute>
          }
        />

        <Route
          path="/register"
          element={
            <PublicRoute>
              <PageTransition>
                <Register />
              </PageTransition>
            </PublicRoute>
          }
        />

        {/* PRIVATE ROUTES WITH LAYOUT */}
        <Route
          element={
            <PrivateRoute>
              <MainLayout />
            </PrivateRoute>
          }
        >
          <Route path="/" element={<Dashboard />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/expenses" element={<Expenses />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}
