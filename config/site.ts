export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "Next.js + HeroUI",
  description: "Make beautiful websites regardless of your design experience.",
  navItems: [
    {
      label: "Home",
      href: "/",
      protected: false,
    },
    {
      label: "Browse Jobs",
      href: "/jobs",
      protected: false,
    },
    {
      label: "Post a Job",
      href: "/jobs/post",
      protected: true,
    },
    {
      label: "Dashboard",
      href: "/dashboard",
      protected: true,
    },
  ],
  navMenuItems: [
    {
      label: "Profile",
      href: "/profile",
    },
    {
      label: "Logout",
      href: "/logout",
    },
  ],
};
