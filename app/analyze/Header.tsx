'use client';

import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="flex items-center">
            <div className="text-2xl font-bold text-indigo-600" style={{fontFamily: 'Pacifico, serif'}}>
              WebAnalyzer
            </div>
          </Link>
          <nav className="flex space-x-8">
            <Link href="/" className="text-gray-700 hover:text-indigo-600 font-medium cursor-pointer">Dashboard</Link>
            <Link href="/analyze" className="text-indigo-600 font-medium cursor-pointer">Analyze</Link>
            <Link href="/compare" className="text-gray-700 hover:text-indigo-600 font-medium cursor-pointer">Compare</Link>
            <Link href="/reports" className="text-gray-700 hover:text-indigo-600 font-medium cursor-pointer">Reports</Link>
          </nav>
        </div>
      </div>
    </header>
  );
}