export default function Footer() {
  return (
    <footer 
      className="
        mt-16  pt-6 
        text-center text-sm text-text-secondary
        border-t border-white/5
      "
    >
      <span>
        © {new Date().getFullYear()} · Created by{" "}
        <span className="text-white/80 font-medium">Juan Carlos Encarnación</span>
      </span>
    </footer>
  );
}
