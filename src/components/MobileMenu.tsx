// import React from "react";
// import { Link } from "react-router-dom";
// import { navItems } from "../config/navItems";

// interface MobileMenuProps {
//   isOpen: boolean;
//   onClose: () => void;
// }

// const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
//   if (!isOpen) return null;

//   return (
//     <div className="lg:hidden bg-white shadow-lg py-4 px-6 absolute top-full left-0 right-0 z-40">
//       <nav className="container mx-auto">
//         {navItems.map((item) => (
//           <div key={item.name} className="py-2">
//             <Link
//               to={item.path}
//               className="block text-gray-700 hover:text-black transition-colors"
//               onClick={onClose}
//             >
//               {item.name}
//             </Link>

//             {item.hasDropdown &&
//               item.dropdownItems?.map((dropdownItem) => (
//                 <Link
//                   key={dropdownItem.name}
//                   to={dropdownItem.path}
//                   className="ml-4 block text-sm text-gray-600 hover:text-black transition-colors"
//                   onClick={onClose}
//                 >
//                   {dropdownItem.name}
//                 </Link>
//               ))}
//           </div>
//         ))}
//       </nav>
//     </div>
//   );
// };

// export default MobileMenu;

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { navItems } from "../config/navItems";
import { ChevronDown, ChevronUp } from "lucide-react";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  if (!isOpen) return null;

  const toggleDropdown = (name: string) => {
    setOpenDropdown((prev) => (prev === name ? null : name));
  };

  return (
    <div className="lg:hidden bg-white shadow-lg py-4 px-6 absolute top-full left-0 right-0 z-40">
      <nav className="container mx-auto space-y-2">
        {navItems.map((item) => (
          <div key={item.name}>
            <button
              onClick={() =>
                item.hasDropdown ? toggleDropdown(item.name) : onClose()
              }
              className="w-full flex justify-between items-center text-left text-gray-700 hover:text-black transition-colors py-2"
            >
              <span>{item.name}</span>
              {item.hasDropdown &&
                (openDropdown === item.name ? (
                  <ChevronUp size={18} />
                ) : (
                  <ChevronDown size={18} />
                ))}
            </button>

            {/* Dropdown Items */}
            {item.hasDropdown && openDropdown === item.name && (
              <div className="ml-4 border-l border-gray-200 pl-3 mt-1 space-y-1 animate-fadeIn">
                {item.dropdownItems?.map((dropdownItem) => (
                  <Link
                    key={dropdownItem.name}
                    to={dropdownItem.path}
                    className="block text-sm text-gray-600 hover:text-black transition-colors py-1"
                    onClick={onClose}
                  >
                    {dropdownItem.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
    </div>
  );
};

export default MobileMenu;
