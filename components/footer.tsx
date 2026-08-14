import Link from "next/link";
import { Dumbbell } from "lucide-react";
import { FaInstagram, FaYoutube, FaTwitter } from "react-icons/fa";
import { navLinks } from "@/constants";

const Footer = () => {
  return (
    <footer className="border-t border-gray-100 bg-gray-50 mt-20">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          {/* Brand */}
          <div className="max-w-xs">
            <Link href="/" className="flex items-center gap-2 mb-3">
              <div className="bg-black rounded-lg p-1.5">
                <Dumbbell className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg tracking-tight">FitTrack</span>
            </Link>
            <p className="text-sm text-gray-500">
              Simple, effective workouts to help you build strength, stay consistent, and reach your fitness goals.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <h4 className="text-sm font-semibold mb-3 text-gray-900">Navigate</h4>
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-gray-500 hover:text-black transition-colors w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

         {/* Social */}
         <div>
         <h4 className="text-sm font-semibold mb-3 text-gray-900">Follow</h4>
         <div className="flex gap-3">
           <a href="#" className="p-2 rounded-full bg-white border border-gray-200 hover:bg-black hover:text-white hover:border-black transition-colors">
           <FaInstagram className="w-4 h-4" />
          </a>
         <a href="#" className="p-2 rounded-full bg-white border border-gray-200 hover:bg-black hover:text-white hover:border-black transition-colors">
        <FaTwitter className="w-4 h-4" />
           </a>
         <a href="#" className="p-2 rounded-full bg-white border border-gray-200 hover:bg-black hover:text-white hover:border-black transition-colors">
         <FaYoutube className="w-4 h-4" />
    </a>
  </div>
</div>
        <div className="border-t border-gray-200 mt-10 pt-6 text-center text-xs text-gray-400">
          © {new Date().getFullYear()} FitTrack. Built for learning purposes.
        </div>
      </div>
      </div>
    </footer>
  );
};

export default Footer;