import { BrowserRouter } from "react-router-dom";
import "./App.css";
import AppRoutes from "./routes/AppRoutes";

import { useEffect } from "react";
import { useAuthStore } from "./store/auth.store";

import { Toaster } from "sonner";

function App() {
  const login = useAuthStore((s) => s.login);

  useEffect(() => {
    const token = localStorage.getItem("token");
    // const user = localStorage.getItem("user");
    if (token) {
      login(token );
    }
  }, [login]);

  return (
    <>
      <Toaster position="top-right" closeButton richColors />
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </>
  );
}

export default App;
