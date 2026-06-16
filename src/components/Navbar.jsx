import { Link } from "react-router-dom";





const Navbar = () => {
  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

        <Link
          to="/"
          className="text-xl font-bold text-slate-900"
        >
          RecruitPro
        </Link>

        <nav className="flex gap-8">
          <Link
            to="/"
            className="text-slate-600 hover:text-slate-900"
          >
            Jobs
          </Link>

          <a
            href="#"
            className="text-slate-600 hover:text-slate-900"
          >
            About
          </a>

          <a
            href="#"
            className="text-slate-600 hover:text-slate-900"
          >
            Contact
          </a>
        </nav>

      </div>
    </header>
  );
};

export default Navbar;