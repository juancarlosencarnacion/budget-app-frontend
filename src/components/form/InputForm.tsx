import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
}

// type AutoComplete = "email" | "current-password" | "new-password" | "off";

export default function InputForm({ id, type, autoComplete, ...props }: InputProps) {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";

  return (
    <div className="relative">
      <input
        id={id}
        type={isPassword && showPassword ? "text" : type}
        {...props}
        className="w-full bg-[#181B1F] py-3 px-5 rounded-2xl border border-[#1F2226]"
        autoComplete={autoComplete}
      />

      {isPassword && (
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-6 top-4 cursor-pointer transition-all"
        >
          {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
        </button>
      )}
    </div>
  );
}
