// import React, { useState, useEffect } from "react";
// import { Link, useLocation } from "react-router-dom";
// import { Menu, X, ChevronDown, MenuIcon, XCircle } from "lucide-react";
// import SideHeader from "./SideHeader";
// import MobileMenu from "./MobileMenu";

// const Header = () => {
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [sideMenuOpen, setSideMenuOpen] = useState(false);
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);
//   const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
//   const location = useLocation();

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 50);
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const navItems = [
//     {
//       name: "Home",
//       path: "/",
//       hasDropdown: false,
//     },
//     {
//       name: "Services",
//       path: "/services",
//       hasDropdown: true,
//       dropdownItems: [
//         { name: "Interior Design", path: "/services#interior" },
//         { name: "Exterior Design", path: "/services#exterior" },
//         { name: "Custom Design", path: "/services#custom" },
//         { name: "Concept Planning", path: "/services#planning" },
//         { name: "Project Management", path: "/services#management" },
//       ],
//     },
//     {
//       name: "About",
//       path: "/about",
//       hasDropdown: true,
//       dropdownItems: [
//         { name: "Our Story", path: "/about" },
//         { name: "Team", path: "/team" },
//       ],
//     },
//     {
//       name: "Portfolio",
//       path: "/portfolio",
//       hasDropdown: false,
//     },
//     {
//       name: "Blog",
//       path: "/blog",
//       hasDropdown: false,
//     },
//     {
//       name: "Contact",
//       path: "/contact",
//       hasDropdown: false,
//     },
//   ];

//   return (
//     <header
//       className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
//         isScrolled ? "bg-white shadow-lg" : "bg-transparent"
//       }`}
//     >
//       <div className="container mx-auto px-6">
//         <div className="flex items-center justify-between py-4">
//           {/* Logo */}
//           <Link to="/" className="flex items-center">
//             <div
//               className={`text-2xl font-bold tracking-wider ${
//                 isScrolled ? "text-black" : "text-white"
//               }`}
//             >
//               ARKI
//             </div>
//           </Link>

//           {/* Desktop Navigation */}
//           <nav className="hidden lg:flex items-center space-x-8">
//             {navItems.map((item) => (
//               <div
//                 key={item.name}
//                 className="relative group"
//                 onMouseEnter={() => setActiveDropdown(item.name)}
//                 onMouseLeave={() => setActiveDropdown(null)}
//               >
//                 <Link
//                   to={item.path}
//                   className={`flex items-center space-x-1 text-sm font-medium tracking-wider uppercase transition-colors duration-200 ${
//                     isScrolled
//                       ? "text-gray-700 hover:text-black"
//                       : "text-white hover:text-gray-200"
//                   } ${location.pathname === item.path ? "text-black" : ""}`}
//                 >
//                   <span>{item.name}</span>
//                   {item.hasDropdown && <ChevronDown size={14} />}
//                 </Link>

//                 {/* Dropdown Menu */}
//                 {item.hasDropdown && item.dropdownItems && (
//                   <div
//                     className={`absolute top-full left-0 mt-2 w-56 bg-white shadow-lg border transition-all duration-200 ${
//                       activeDropdown === item.name
//                         ? "opacity-100 visible"
//                         : "opacity-0 invisible"
//                     }`}
//                   >
//                     <div className="py-2">
//                       {item.dropdownItems.map((dropdownItem) => (
//                         <Link
//                           key={dropdownItem.name}
//                           to={dropdownItem.path}
//                           className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-black transition-colors duration-200"
//                         >
//                           {dropdownItem.name}
//                         </Link>
//                       ))}
//                     </div>
//                   </div>
//                 )}
//               </div>
//             ))}

//             <button
//               className="text-gray-700 focus:outline-none"
//               onClick={() => setSideMenuOpen(true)}
//             >
//               <svg
//                 className="w-6 h-6"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d="M4 6h16M4 12h16M4 18h16"
//                 />
//               </svg>
//             </button>
//           </nav>

//           {/* Mobile Menu Button */}
//           <button
//             onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//             className={`lg:hidden p-2 ${
//               isScrolled ? "text-black" : "text-white"
//             }`}
//           >
//             {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
//           </button>

//         </div>
//       </div>

//       <SideHeader
//         isOpen={sideMenuOpen}
//         onClose={() => setSideMenuOpen(false)}
//       />
//       {/* Mobile Menu */}
//       <MobileMenu
//         isOpen={mobileMenuOpen}
//         onClose={() => setMobileMenuOpen(false)}
//       />
//     </header>
//   );
// };

// export default Header;

import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import SideHeader from "./SideHeader";
import MobileMenu from "./MobileMenu";
import { navItems } from "../config/navItems";

import logo from '../assets/logo.png'

const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sideMenuOpen, setSideMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all ${
        isScrolled ? "bg-white shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold tracking-wider">
            {/* <span className={isScrolled ? "text-black" : "text-black"}>
              ARKI
            </span> */}
            <img src={logo} alt="logo" className="w-12 h-16"/>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <div
                key={index}
                className="relative group"
                onMouseEnter={() => setActiveDropdown(item.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {/* <Link
                  to={item.path}
                  className={`flex items-center space-x-1 text-sm font-medium uppercase transition-colors ${
                    isScrolled
                      ? "text-gray-700 hover:text-black"
                      : "text-black hover:text-gray-200"
                  } ${location.pathname === item.path ? "text-black" : ""}`}
                >
                  <span>{item.name}</span>
                  {item.hasDropdown && <ChevronDown size={14} />}
                </Link> */}
                <Link
                  to={item.path}
                  className={`relative flex items-center space-x-1 text-sm font-medium uppercase transition-colors
    ${
      isScrolled
        ? "text-gray-700 hover:text-black"
        : "text-black hover:text-gray-200"
    }
    ${location.pathname === item.path ? "text-black" : ""}`}
                >
                  <span>{item.name}</span>
                  {item.hasDropdown && <ChevronDown size={14} />}

                  {/* Slide Bar */}
                  <span
                    className={`absolute left-0 -bottom-1 h-[1px] bg-black transition-all duration-300
      ${
        location.pathname === item.path || activeDropdown === item.name
          ? "w-full opacity-100"
          : "w-0 opacity-0 group-hover:w-full group-hover:opacity-100"
      }`}
                  />
                </Link>

                {/* Dropdown */}
                {item.hasDropdown && item.dropdownItems && (
                  <div
                    className={`absolute top-full left-0 mt-1 w-56 bg-white shadow-lg border transition ${
                      activeDropdown === item.name
                        ? "opacity-100 visible"
                        : "opacity-0 invisible"
                    }`}
                  >
                    {item.dropdownItems.map((dropdownItem) => (
                      <Link
                        key={dropdownItem.name}
                        to={dropdownItem.path}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        {dropdownItem.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Side Menu Button */}
            <button
              className="hidden xl:block text-gray-700" // was lg:flex
              onClick={() => setSideMenuOpen(true)}
            >
              <Menu size={24} />
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden p-2 ${
              isScrolled ? "text-black" : "text-black"
            }`}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Side Panel */}
      <SideHeader
        isOpen={sideMenuOpen}
        onClose={() => setSideMenuOpen(false)}
      />

      {/* Mobile Nav */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </header>
  );
};

export default Header;
