import { NavLink } from 'react-router-dom';

interface NavigationProps {
  favoritesCount: number;
  onResetCatalog: () => void;
}

export function Navigation({ favoritesCount, onResetCatalog }: NavigationProps) {
  return (
    <header className="border-b bg-white">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <NavLink
          to="/"
          onClick={onResetCatalog}
          className="text-lg font-bold text-slate-900"
        >
          Каталог товаров
        </NavLink>

        <div className="flex items-center gap-4">
          <NavLink
            to="/"
            onClick={onResetCatalog}
            className={({ isActive }) =>
              isActive
                ? 'font-semibold text-blue-600'
                : 'text-slate-600 hover:text-slate-900'
            }
          >
            Каталог
          </NavLink>

          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              isActive
                ? 'font-semibold text-blue-600'
                : 'text-slate-600 hover:text-slate-900'
            }
          >
            Избранное ({favoritesCount})
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

