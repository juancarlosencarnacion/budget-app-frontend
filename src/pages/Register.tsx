import { useMutation } from "@tanstack/react-query";
import { register } from "../api/auth.api";
import { useAuthStore } from "../store/auth.store";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

// ICONS
import { Wallet, ArrowRight } from "lucide-react";

import { toast } from "sonner";

import InputForm from "../components/form/InputForm";

import type { ApiError } from "../types/auth.types";

import { AxiosError } from "axios";

export default function Register() {
  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const loginStore = useAuthStore((s) => s.login);
  const navigate = useNavigate();
  const mutation = useMutation({
    mutationFn: register,
    onSuccess: (data) => {
      toast.success("Welcome 👋", {
        id: "register",
      });
      loginStore(data.token);
      navigate("/", { replace: true });
    },
    onError: (error: AxiosError<ApiError>) => {
      const data = error?.response?.data;

      const message =
        typeof data === "object"
          ? Object.values(data).join(" • ")
          : "Invalid information";

      toast.error("Registration failed", {
        description: message,
      });
    },
  });

  return (
    <div className="flex justify-between text-white min-h-screen bg-background py-8 px-4">
      {/* <div className=" flex-1"> 
          <div className="absolute inset-0 bg-linear-to-br from-primary/20 via-transparent to-chart-2/10" />
  
  
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-chart-2/10 rounded-full blur-3xl" />
          <div>
            prueba
          </div>
        </div> */}

      {/* RIGHT SIDE */}
      <div className="flex flex-col justify-center items-center flex-1">
        <div className="flex items-center">
          <div className="bg-icon-bg border-icon-border border p-3 rounded-2xl mr-2">
            <Wallet className="text-icon-color" />
          </div>
          <h2 className="font-bold text-2xl">BudgetFlow</h2>
        </div>

        <div className="text-center my-7">
          <h1 className="text-3xl font-bold ">Create your account</h1>
          <p className="mt-2 text-text-secondary ">
            Get started with your free account today
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            const { confirmPassword, ...payload } = form;

            if (payload.password !== confirmPassword) {
              toast.error("Passwords do not match");
              return;
            }

            mutation.mutate({ ...payload });
          }}
          className="w-full max-w-md px-4"
        >
          <div className="flex flex-col mb-4 gap-2">
            <label htmlFor="firstname">First name</label>
            <InputForm
              type="text"
              id="firstname"
              placeholder="John"
              onChange={handleChange}
              autoComplete="given-name"
              required
            />
          </div>

          <div className="flex flex-col mb-4 gap-2">
            <label htmlFor="lastname">Last name</label>

            <InputForm
              type="text"
              id="lastname"
              placeholder="Doe"
              onChange={handleChange}
              autoComplete="family-name"
              required
            />
          </div>

          <div className="flex flex-col mb-4 gap-2">
            <label htmlFor="email">Email address</label>

            <InputForm
              type="email"
              id="email"
              placeholder="you@example.com"
              onChange={handleChange}
              autoComplete="email"
              required
            />
          </div>

          <div className="flex flex-col mb-4 gap-2">
            <label htmlFor="password">Password</label>

            <InputForm
              placeholder="Enter your password"
              type="password"
              id="password"
              onChange={handleChange}
              autoComplete="new-password"
              required
            />
          </div>

          <div className="flex flex-col mb-4 gap-2">
            <label htmlFor="confirmPassword">Confirm password</label>

            <InputForm
              placeholder="Confirm your password"
              type="password"
              id="confirmPassword"
              onChange={handleChange}
              autoComplete="new-password"
              required
            />
          </div>

          <button
            type="submit"
            disabled={mutation.isPending}
            className="
              bg-button-principal w-full text-black rounded-2xl flex 
              justify-center items-center py-3 font-bold gap-2 
              disabled:cursor-not-allowed
              hover:bg-button-principal/90 transition-all 
              shadow-lg shadow-button-principal/25
              duration-200 group
            "
          >
            {mutation.isPending ? (
              <>
                <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                Creating account...
              </>
            ) : (
              <>
                Create account
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </>
            )}
          </button>

          <div className="flex justify-center mt-7 text-text-secondary text-xs gap-1 mx-5">
            <p className="text-center mx-4">
              By creating an account, you agree to our{" "}
              <span
                className="hover:text-button-principal/80 transition-all 
                  text-button-principal font-medium cursor-pointer"
                // onClick={() => navigate("/register")}
              >
                Terms of Service{" "}
              </span>
              and{" "}
              <span
                className="hover:text-button-principal/80 transition-all 
                  text-button-principal font-medium cursor-pointer"
                // onClick={() => navigate("/register")}
              >
                Privacy Policy
              </span>
            </p>
          </div>

          <div className="flex justify-center mt-7 text-text-secondary text-xs gap-1">
            <p className="">
              Already have an account?{" "}
              <Link
                to="/login"
                className="hover:text-button-principal/80 transition-all 
                text-button-principal font-medium cursor-pointer"
              >
                Sign in
              </Link>
            </p>
          </div>

          {/* {mutation.isPending && <p>Cargando...</p>} */}
          {/* {mutation.isError && <p>Error de login</p>} */}
        </form>
      </div>
    </div>
  );
}
