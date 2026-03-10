import axios from "axios";
import { toast } from "sonner";

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-EN', {
    style: 'currency',
    currency: 'DOP', // Cambiar a 'USD', 'MXN', etc.
  }).format(amount);
};

export const handleApiError = (error: unknown) => {
    if (!axios.isAxiosError(error)) {
      toast.error("Unexpected error");
      return;
    }

    const data = error.response?.data;

    if (!data) {
      toast.error("Something went wrong");
      return;
    }

    // 🔥 Si viene error global
    if (typeof data.message === "string") {
      toast.error(data.message);
      return;
    }

    // 🔥 Si vienen errores de validación dinámicos
    if (typeof data === "object") {
      const messages = Object.values(data).join("\n");
      toast.error(messages);
      return;
    }

    toast.error("Unexpected error");
  };
