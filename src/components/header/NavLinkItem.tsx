import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";

interface LinkProps {
  to: string;
  label: string;
  children: ReactNode;
}

export default function NavLinkItem({ to, label, children }: LinkProps) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex gap-1 justify-center items-center text-sm py-2 px-4 rounded-2xl
          ${isActive ? "text-white bg-[#0D1014]" : ""}`
      }
    >
      {children}
      <span>{label}</span>
    </NavLink>
  );
}
