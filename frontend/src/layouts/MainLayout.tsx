import { NavLink, Outlet } from "react-router-dom";

export default function MainLayout() {
  const navClass = ({ isActive }: { isActive: boolean }) =>
    `
    px-4
    py-2
    rounded-lg
    text-sm
    font-medium
    transition-all
    ${
      isActive
        ? "bg-white text-black shadow-sm"
        : "text-slate-300 hover:bg-slate-800 hover:text-white"
    }
  `;

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="sticky top-0 z-50 bg-black border-b border-slate-800 shadow-sm">
        <div className="max-w-7xl mx-auto h-20 px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/logo.svg"
              alt="Logo"
              className="h-8 w-auto object-contain"
            />
          </div>

          <div className="flex items-center gap-6">
            <nav className="flex items-center gap-2">
              <NavLink to="/" end className={navClass}>
                Dashboard
              </NavLink>

              <NavLink to="/records" className={navClass}>
                Records
              </NavLink>

              <NavLink to="/import" className={navClass}>
                Import
              </NavLink>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        <Outlet />
      </main>
    </div>
  );
}
