import { useMutation } from "@tanstack/react-query";
import { login } from "../api/auth.api";
import { useAuthStore } from "../store/auth.store";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

// ICONS
import { Wallet, ArrowRight } from "lucide-react";

import { toast } from "sonner";

import InputForm from "../components/form/InputForm";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const loginStore = useAuthStore((s) => s.login);
  const navigate = useNavigate();
  const mutation = useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      toast.success("Welcome back 👋", {
        id: "login",
      });
      loginStore(data.token);
      navigate("/", { replace: true });
    },
    onError: () => {
      toast.error("Invalid credentials", {
        description: "Check your email and password",
      });
    },
  });

  return (
    <div className="flex justify-between text-white h-screen bg-background px-8">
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
          <h1 className="text-3xl font-bold ">Welcome back</h1>
          <p className="mt-2 text-text-secondary ">
            Enter your credentials to access your account
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            mutation.mutate({ email, password });
          }}
          className="w-full max-w-md "
        >
          <div className="flex flex-col mb-5 gap-2">
            <label htmlFor="email" className="">
              Email address
            </label>
            <InputForm
              type="email"
              id="email"
              placeholder="you@example.com"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col mb-5 gap-2">
            <div className="flex justify-between items-center">
              <label htmlFor="password">Password</label>
              <span className="text-span-options text-xs font-bold cursor-pointer">
                Forgot password?
              </span>
            </div>

            <InputForm
              placeholder="Enter your password"
              type="password"
              id="password"
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="off"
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
                Signing in...
              </>
            ) : (
              <>
                Sign in
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </>
            )}
          </button>

          <div className="flex justify-center mt-7 text-text-secondary text-xs gap-1">
            <span className="">Don't have an account?</span>
            <span
              className="hover:text-button-principal/80 transition-all 
                text-button-principal font-medium cursor-pointer"
                onClick={() => navigate("/register")}
            >
              Sign up for free
            </span>
          </div>

          {/* {mutation.isPending && <p>Cargando...</p>} */}
          {/* {mutation.isError && <p>Error de login</p>} */}
        </form>
      </div>
    </div>
  );
}
