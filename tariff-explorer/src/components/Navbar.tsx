'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Navbar = () => {
  const pathname = usePathname();

  const isActive = (path: string) => {
    return pathname === path ? 'text-blue-600 font-medium' : 'text-gray-600 hover:text-gray-900';
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-10">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <span className="bg-blue-600 text-white font-bold rounded-md p-1.5 mr-2">GT</span>
              <span className="font-semibold text-gray-900 text-lg">Global Tariffs Explorer</span>
            </Link>
          </div>

          <div className="hidden md:flex md:items-center md:space-x-6">
            <Link href="/" className={`px-2 py-1 rounded-md ${isActive('/')}`}>
              Home
            </Link>
            <Link href="/calculator" className={`px-2 py-1 rounded-md ${isActive('/calculator')}`}>
              Calculator
            </Link>
            <Link href="/about" className={`px-2 py-1 rounded-md ${isActive('/about')}`}>
              About
            </Link>
            <Link href="/data" className={`px-2 py-1 rounded-md ${isActive('/data')}`}>
              Data Sources
            </Link>
            <Link href="/admin" className={`px-2 py-1 rounded-md ${isActive('/admin')}`}>
              Admin
            </Link>
          </div>

          <div className="md:hidden">
            <button
              type="button"
              className="bg-white p-2 rounded-md text-gray-500 hover:text-gray-600 focus:outline-none"
              aria-label="Open menu"
            >
              <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu - normally would use state to toggle visibility */}
        <div className="hidden md:hidden pb-3">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link href="/" className={`block px-3 py-2 rounded-md ${isActive('/') ? 'bg-blue-50 text-blue-600' : 'text-gray-600'}`}>
              Home
            </Link>
            <Link href="/calculator" className={`block px-3 py-2 rounded-md ${isActive('/calculator') ? 'bg-blue-50 text-blue-600' : 'text-gray-600'}`}>
              Calculator
            </Link>
            <Link href="/about" className={`block px-3 py-2 rounded-md ${isActive('/about') ? 'bg-blue-50 text-blue-600' : 'text-gray-600'}`}>
              About
            </Link>
            <Link href="/data" className={`block px-3 py-2 rounded-md ${isActive('/data') ? 'bg-blue-50 text-blue-600' : 'text-gray-600'}`}>
              Data Sources
            </Link>
            <Link href="/admin" className={`block px-3 py-2 rounded-md ${isActive('/admin') ? 'bg-blue-50 text-blue-600' : 'text-gray-600'}`}>
              Admin
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar; 