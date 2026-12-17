import { NavLink } from "react-router-dom";
import { LogOut } from "lucide-react";
import { menuFor, ROLE_LABELS } from "@/lib/menu";

export const Logo = ({ dark = true }) => (
  <div className="flex items-center gap-3">
    <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-slate-900 p-1">
      <img
        src="/logo11.png"
        alt="SCRAPFLOW Logo"
        className="h-full w-full object-contain"
      />
    </div>
    <div className="leading-tight">
      <span
        className={`block text-xl font-black tracking-tight ${
          dark ? "text-white" : "text-slate-900"
        }`}
      >
        SCRAP<span className="text-[#FFCA20]">FLOW</span>
      </span>
      <span
        className={`block text-[10px] font-bold uppercase tracking-wider ${
          dark ? "text-slate-400" : "text-slate-500"
        }`}
      >
        by SunBrook
      </span>
    </div>
  </div>
);

export const SidebarContent = ({ user, onLogout, onNavigate }) => (
  <div className="flex h-full flex-col bg-slate-950 px-4 py-8 text-white">
    <div className="px-1">
      <Logo />
    </div>

    <p className="mt-10 px-3 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
      Operations
    </p>

    <nav
      className="mt-3 flex flex-1 flex-col gap-1.5 overflow-y-auto"
      data-testid="sidebar-nav"
    >
      {menuFor(user).map(({ key, label, icon: Icon }) => (
        <NavLink
          key={key}
          to={`/dashboard/${key}`}
          onClick={onNavigate}
          data-testid={`nav-${key}`}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold transition-all ${
              isActive
                ? "bg-[#FFCA20] text-slate-950 shadow-sm"
                : "text-slate-400 hover:bg-slate-900 hover:text-white"
            }`
          }
        >
          <Icon className="h-[18px] w-[18px] shrink-0" />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>

    <div className="mt-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-3.5">
      <p
        className="truncate text-sm font-extrabold text-white"
        data-testid="sidebar-user-name"
      >
        {user.name}
      </p>
      <p className="truncate text-xs text-slate-400">{user.email}</p>
      <span
        className="mt-2.5 inline-block rounded-full bg-[#FFCA20]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#FFCA20]"
        data-testid="sidebar-user-role"
      >
        {ROLE_LABELS[user.role]}
      </span>
      <button
        type="button"
        onClick={onLogout}
        data-testid="logout-btn"
        className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#FFCA20] py-2 text-sm font-black text-slate-950 transition hover:bg-[#f5be0f] cursor-pointer"
      >
        <LogOut className="h-4 w-4" /> Log out
      </button>
    </div>
  </div>
);