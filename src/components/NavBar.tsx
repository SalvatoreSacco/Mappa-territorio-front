'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getToken, removeToken } from '@/lib/auth';

export default function NavBar() {
  const router = useRouter();
  const pathname = usePathname();
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    setLoggedIn(!!getToken());
  }, [pathname]);

  function handleLogout() {
    removeToken();
    setLoggedIn(false);
    router.push('/login');
  }

  const isLoginPage = pathname === '/login';

  if (isLoginPage) return null;

  return (
    <nav className="fixed top-0 left-0 right-0 h-12 bg-white/90 backdrop-blur-sm border-b border-gray-200 z-[9997] flex items-center px-4 gap-6">
      <span className="font-bold text-gray-900 text-sm">MappaBack</span>
      <Link href="/" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">
        Mappa
      </Link>
      <Link href="/operatori" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">
        Operatori
      </Link>
      <div className="ml-auto">
        {loggedIn ? (
          <button
            onClick={handleLogout}
            className="text-sm text-gray-600 hover:text-red-600 transition-colors"
          >
            Esci
          </button>
        ) : (
          <Link href="/login" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">
            Accedi
          </Link>
        )}
      </div>
    </nav>
  );
}
