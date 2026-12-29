import React from "react";
import { NavLink } from "react-router-dom";

/**
 * Generic dashboard sidebar.
 * items: [{ label, to, icon: ReactIconComponent }]
 */
const Sidebar = ({ title, items }) => {
  return (
    <aside className="w-full md:w-60 shrink-0 border-r border-line md:min-h-[calc(100vh-4rem)] bg-paper">
      <div className="px-5 py-6">
        <p className="eyebrow text-crimson mb-4">{title}</p>
        <nav className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible">
          {items.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                  isActive ? "bg-crimson text-paper nav-pill-active" : "text-ink hover:bg-crimson-tint"
                }`
              }
            >
              {Icon && <Icon size={16} />}
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
