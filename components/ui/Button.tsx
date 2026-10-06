import Link from "next/link";

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  className?: string;
  type?: "button" | "submit";
};

const base =
  "inline-flex items-center justify-center rounded-full px-8 py-3 text-sm font-medium text-[#17202b] bg-[#e2cda0] hover:bg-[#f0dfbb] min-h-12 shadow-[var(--shadow-soft)] transition-[background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]";

export function Button({
  href,
  children,
  className = "",
  type = "button",
}: ButtonProps) {
  if (href) {
    return (
      <Link href={href} className={`${base} ${className}`}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} className={`${base} ${className}`}>
      {children}
    </button>
  );
}
