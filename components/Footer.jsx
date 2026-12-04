/**
 * Name: [Xzander Perez]
 * Date: December 4, 2026
 * Description: This component creates the footer for the Internet Movies Rental Company (IMR) 
 * website. It includes a short description of the company, useful links, business hours, 
 * and contact information. The footer is organized into different sections and adjusts to 
 * different screen sizes, making it easy for users to find important information.
 */

export default function Footer() {
  return (
    <footer
      id="footer-contact"
      className="bg-slate-950 border-t border-slate-800 text-slate-400 mt-auto"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Column 1: Company Information */}
          <div>
            <div className="flex items-center gap-2.5 text-white font-bold text-lg mb-3">
              <span className="px-2 py-0.5 rounded bg-amber-500 text-slate-950 font-black text-sm">
                IMR
              </span>
              <span>Internet Movies Rental Co.</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Internal catalog management portal for the Internet Movies Rental Company. 
              Designed to keep our rental inventory accurate, searchable, and up to date 
              for staff and members.
            </p>
          </div>

          {/* Column 2: Quick Links & Operations */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-3">
              Operations &amp; Support
            </h3>
            <ul className="space-y-2 text-sm">
              <li>Catalog Hours: Mon – Sun, 24/7 Digital Access</li>
              <li>Admin Desk: Mon – Fri, 9:00 AM – 6:00 PM MST</li>
              <li>Database Policy: Verified Staff Entries Only</li>
            </ul>
          </div>

          {/* Column 3: Contact Information */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-3">
              Contact Us
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <span className="text-slate-300 font-medium">Address:</span> 400 Cinema Way NW, Calgary, AB
              </li>
              <li>
                <span className="text-slate-300 font-medium">Phone:</span> (403) 555-0194
              </li>
              <li>
                <span className="text-slate-300 font-medium">Email:</span> support@imr-rentals.example.com
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-slate-800/80 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Internet Movies Rental Company (IMR). All rights reserved.</p>
          <p className="mt-2 sm:mt-0">Internal Database Portal v1.0</p>
        </div>
      </div>
    </footer>
  );
}