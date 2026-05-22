import clsx from "clsx";

/**
 * SectionHeader — card title row with optional icon, badge, and copy button slot.
 */
export default function SectionHeader({ icon: Icon, title, badge, children, className }) {
  return (
    <div className={clsx("flex items-center justify-between gap-3 mb-5", className)}>
      <div className="flex items-center gap-2.5">
        {Icon && (
          <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/5 shrink-0">
            <Icon className="w-4 h-4 text-brand-400" />
          </div>
        )}
        <h3 className="font-semibold text-white">{title}</h3>
        {badge && badge}
      </div>
      {children && <div className="flex items-center gap-1">{children}</div>}
    </div>
  );
}
