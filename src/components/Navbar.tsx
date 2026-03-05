import { Link } from 'react-router-dom';
import { usePageConfig } from '../hooks/usePageConfig';
import { useTheme } from '../hooks/useTheme';
import { useAppConfig } from '../hooks/useAppConfig';

export default function Navbar() {
  const { allPages, isCurrentPage } = usePageConfig();
  const { themes, setTheme } = useTheme();
  const { config } = useAppConfig();

  return (
    <nav >
      <div className="flex justify-between p-10" >
        <h2 >
          {config.nav.brand}
        </h2>

        <ul className='flex gap-5'>
          {allPages.map((page) => (
            <li key={page.id}>
              <Link
                to={page.path}
                className={`nav-link ${isCurrentPage(page.path) ? 'nav-link-active' : ''}`}
              >
                {page.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="theme-switcher flex gap-2">
          {themes.map((theme) => (
            <button
              key={theme.id}
              className='border rounded-xl px-4 py-1 cursor-pointer'
              onClick={() => setTheme(theme.id)}
            >
              {theme.name}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
