import clsx from "clsx";

const VARIANTS = {
  brand:  "badge-brand",
  violet: "badge-violet",
  green:  "badge-green",
  red:    "badge-red",
  yellow: "badge-yellow",
  gray:   "badge-gray",
};

export default function Badge({ children, variant = "gray", className }) {
  return (
    <span className={clsx(VARIANTS[variant] ?? VARIANTS.gray, className)}>
      {children}
    </span>
  );
}
