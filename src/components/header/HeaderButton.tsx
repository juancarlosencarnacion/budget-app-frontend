interface ButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export default function HeaderButton({ children, onClick }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className="hover:bg-[#191d24] hover:text-white rounded-full p-3 text-text-secondary cursor-pointer
      hidden sm:flex
    ">
      {children}
    </button>
  );
}
