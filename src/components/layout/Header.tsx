import { LogOut } from "lucide-react";
import { useAuthStore } from "../../store/auth.store";

// import IconTitleApp from "./IconTitleApp";

// ICONS
import {
  Wallet,
  LayoutDashboard,
  FolderOpen,
  Receipt,
  Bell,
  User,
} from "lucide-react";

import NavLinkItem from "../header/NavLinkItem";
import HeaderButton from "../header/HeaderButton";

const links = [
  { to: "/", label: "Dashboad", icon: <LayoutDashboard size={16} /> },
  { to: "/categories", label: "Categories", icon: <FolderOpen size={16} /> },
  { to: "/expenses", label: "Expenses", icon: <Receipt size={16} /> },
];

export default function Header() {
  const logoutStore = useAuthStore((s) => s.logout);

  //bg-[#0B0D12]
  return (
    <header
      className="
        sticky top-0 right-0 left-0
        text-white py-3 px-3 md:px-8
        w-full
        border-b border-white/10
        bg-[#0B0D12]
        z-50
      "
    >
      <div
        className="
        w-full
          text-white
        3xl:max-w-6xl
        "
      >
        <div className="flex justify-between items-center">
          <div className="flex gap-8">
            {/* Logo */}
            <div className="flex items-center mr-2">
              <div className="bg-icon-bg border-icon-border border p-2.5 rounded-2xl mr-3">
                <Wallet className="text-icon-color" size={18} />
              </div>
              <h2 className="font-bold text-lg sm:text-xl">BudgetFlow</h2>
            </div>

            {/* Links */}
            <nav
              className="
            hidden md:flex justify-center gap-5 bg-[#191d24] 
            py-1 px-1 rounded-2xl text-text-secondary
          "
            >
              {links.map((link) => (
                <NavLinkItem key={link.to} to={link.to} label={link.label}>
                  {link.icon}
                </NavLinkItem>
              ))}
            </nav>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 ">
            <HeaderButton>
              <Bell size={18} />
            </HeaderButton>

            <HeaderButton>
              <User size={18} />
            </HeaderButton>

            <button
              className="cursor-pointer flex justify-center items-center  hover:bg-[#191d24] hover:text-white rounded-full py-2 px-3 text-text-secondary"
              onClick={logoutStore}
            >
              <LogOut size={18} />
              <span className="hidden lg:flex">Logout</span>
            </button>
          </div>
        </div>

        {/* Links */}
        <nav
          className="
          flex md:hidden justify-around items-center  
          bg-[#191d24] py-1 px-1 mt-3 rounded-xl 
          border-t border-white/5
          text-text-secondary
        "
        >
          {links.map((link, index) => (
            <NavLinkItem key={index} to={link.to} label={link.label}>
              {link.icon}
            </NavLinkItem>
          ))}
        </nav>
      </div>
    </header>
  );
}
