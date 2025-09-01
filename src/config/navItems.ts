// navItems.ts
export const navItems = [
  {
    name: "Home",
    path: "/",
    hasDropdown: false,
  },
  {
    name: "Services",
    path: "/services",
    hasDropdown: true,
    dropdownItems: [
      { name: "Interior Design", path: "/interior" },
      { name: "Exterior Design", path: "/exterior" },
      { name: "Custom Design", path: "/custom" },
      { name: "Concept Planning", path: "/planning" },
      { name: "Project Management", path: "/management" },
    ],
  },
  {
    name: "About",
    path: "/about",
    hasDropdown: true,
    dropdownItems: [
      { name: "Our Story", path: "/about" },
      { name: "Team", path: "/team" },
    ],
  },
  {
    name: "Portfolio",
    path: "/portfolio",
    hasDropdown: false,
  },
  {
    name: "Blog",
    path: "/blog",
    hasDropdown: false,
  },
  {
    name: "Contact",
    path: "/contact",
    hasDropdown: false,
  },
];


