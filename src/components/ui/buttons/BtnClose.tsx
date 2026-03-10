import { X } from "lucide-react";

interface BtnProps {
  btnFunction: () => void;
}

export default function BtnClose({ btnFunction }: BtnProps) {
  return (
    <div className="absolute top-4 right-4" onClick={btnFunction}>
      <X size={18} className="text-text-secondary cursor-pointer" />
    </div>
  );
}
