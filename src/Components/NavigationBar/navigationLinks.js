export const navigationLinks = [
  { id: 1, name: "Home", path: "/" },
  { id: 2, name: "About Us", path: "/about" },
  {
    id: 3,
    name: "Projects",
    path: "/projects",
    hasDropdown: true,
    dropdownItems: [
      { name: "All Projects", path: "/projects" },
      { name: "Ongoing Projects", path: "/ongoing" },
      { name: "Completed Projects", path: "/completed" },
      { name: "Signet Flagship", path: "/projects/signet" },
    ],
  },
  { id: 4, name: "Channel Partner", path: "/partner" },
  {
    id: 5,
    name: "Views & Media",
    path: "/gallery",
    hasDropdown: true,
    dropdownItems: [
      { name: "Gallery", path: "/gallery" },
      { name: "News & Updates", path: "/news" },
    ],
  },
  { id: 6, name: "Contact Us", path: "/contact" },
];
