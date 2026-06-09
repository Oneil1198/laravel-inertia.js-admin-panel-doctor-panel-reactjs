import { Link } from '@inertiajs/react';

export default function Sidebar({ activePage }) {
  return (
    <aside className="w-[290px] bg-white border-r">
      <ul className="p-4 space-y-2">

        <li>
          <Link
            href="/admin/dashboard"
            className={activePage === 'dashboard'
              ? 'font-bold text-blue-600'
              : 'text-gray-600'}
          >
            Dashboard
          </Link>
        </li>

        <li>
          <Link
            href="/admin/products"
            className={activePage === 'products'
              ? 'font-bold text-blue-600'
              : 'text-gray-600'}
          >
            Products
          </Link>
        </li>

        <li>
          <Link
            href="/admin/profile"
            className={activePage === 'profile'
              ? 'font-bold text-blue-600'
              : 'text-gray-600'}
          >
            Profile
          </Link>
        </li>

      </ul>
    </aside>
  );
}
