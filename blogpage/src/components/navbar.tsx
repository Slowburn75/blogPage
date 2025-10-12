"use client";

import { Link } from "@heroui/link";
import {
  Navbar as HeroUINavbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenuToggle,
} from "@heroui/navbar";
import clsx from "clsx";
import { siteConfig } from "@/config/site";
import { ThemeSwitch } from "@/components/theme-switch";
import { Logo } from "@/components/icons";
import { link as linkStyles } from "@heroui/theme";

export const Navbar = () => {
  return (
    <HeroUINavbar maxWidth="xl" position="sticky" className="px-4">
      {/* Left: Logo */}
      <NavbarBrand>
        <Link href="/" className="flex items-center gap-2">
          <Logo />
          <p className="font-bold text-lg text-inherit">ACME</p>
        </Link>
      </NavbarBrand>

      {/* Center: Nav Links */}
      <NavbarContent className="hidden lg:flex justify-center flex-1 gap-6">
        {siteConfig.navItems.map((item) => (
          <NavbarItem key={item.href}>
            <Link
              href={item.href}
              className={clsx(
                linkStyles({ color: "foreground" }),
                "data-[active=true]:text-primary data-[active=true]:font-medium"
              )}
              color="foreground"
            >
              {item.label}
            </Link>
          </NavbarItem>
        ))}
      </NavbarContent>

      {/* Right: Theme Switch & Menu Toggle */}
      <NavbarContent justify="end">
        <ThemeSwitch />
        <div className="lg:hidden">
          <NavbarMenuToggle />
        </div>
      </NavbarContent>
    </HeroUINavbar>
  );
};
