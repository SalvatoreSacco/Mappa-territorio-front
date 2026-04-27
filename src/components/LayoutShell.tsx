'use client';

import { usePathname } from 'next/navigation';
import NavBar from './NavBar';

export default function LayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLoginPage = pathname === '/login';

  return (
    <>
      <NavBar />
      <div className={`${isLoginPage ? '' : 'pt-12'} flex-1 flex flex-col`}>
        {children}
      </div>
    </>
  );
}
