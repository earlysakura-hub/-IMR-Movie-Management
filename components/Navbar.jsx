/**
 * Name: [Xzander Perez]
 * Date: December 4, 2026
 * Description: This component creates the top navigation bar for the 
 * Internet Movies Rental Company (IMR) website. It shows the company name, 
 * different navigation links, and the user's role. It has a simple dark design 
 * that works on different screen sizes and makes it easy for users to move around 
 * the website.
 */

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full bg-slate-950/95 backdrop-blur border-b border-slate-800 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo and Company Name */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-lg bg-amber-500 flex items-center justify-center text-slate-950 font-black text-lg tracking-tighter group-hover:bg-amber-400 transition-colors">
            IMR
          </div>
          <div>
            <span className="font-bold text-lg tracking-tight block leading-none">
              Internet Movies Rental
            </span>
            <span className="text-[11px] text-slate-400 uppercase tracking-widest">
              Catalog Portal
            </span>
          </div>
        </Link>

        {/* Static Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <Link href="/" className="text-amber-400 font-semibold">
            Movie Catalog
          </Link>
          <a href="#catalog-controls" className="hover:text-white transition-colors">
            Manage Inventory
          </a>
          <a href="#footer-contact" className="hover:text-white transition-colors">
            Company Info
          </a>
        </nav>

        {/* Placeholder Auth Status Badge (Frontend Only) */}
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-900 border border-slate-700 text-slate-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            Staff Mode (Preview)
          </span>
        </div>

      </div>
    </header>
  );
}