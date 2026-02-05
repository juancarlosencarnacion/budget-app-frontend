import { LogOut } from "lucide-react";
import { useAuthStore } from "../store/auth.store";

export default function Header() {
  const logoutStore = useAuthStore((s) => s.logout);
  
  return (
    <header className="bg-black text-white flex justify-evenly">
      <h1>Budget App</h1>
      <button className="hover:cursor-pointer" onClick={logoutStore}>
        <LogOut />
      </button>
    </header>
  );
}
