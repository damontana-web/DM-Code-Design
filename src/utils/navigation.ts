// An array of links for navigation bar
const navBarLinks = [
  { name: "About", url: "/about/" },
  { name: "Work", url: "/portfolio/" },
  { name: "Services", url: "/services/" },
  // { name: "Blog", url: "/blog/" }, // hidden for now (2026-12)
  { name: "Contact", url: "/contact/" },
];
// An array of links for footer
const footerLinks = [
  {
    section: "Work",
    links: [
      { name: "Portfolio", url: "/portfolio/" },
      { name: "Services", url: "/services/" },
      // { name: "Blog", url: "/blog/" }, // hidden for now (2026-12)
    ],
  },
  {
    section: "Get in touch",
    links: [
      { name: "Contact", url: "/contact/" },
      { name: "About", url: "/about/" },
    ],
  },
];
// An object of links for social icons
const socialLinks = {
  behance: "https://www.behance.net/damontana",
  instagram: "https://www.instagram.com/damontana.studio/",
  dribbble: "https://dribbble.com/damontana",
  linkedin: "https://www.linkedin.com/in/damontana/",
  github: "https://github.com/damontana-web",
};

export default {
  navBarLinks,
  footerLinks,
  socialLinks,
};
