"use client";

import {
  Navbar as HeroUINavbar,
  NavbarContent,
  NavbarMenu,
  NavbarMenuToggle,
  NavbarBrand,
  NavbarItem,
  NavbarMenuItem,
} from "@heroui/navbar";
import { Button } from "@heroui/button";
import { Link } from "@heroui/link";
import { link as linkStyles } from "@heroui/theme";
import NextLink from "next/link";
import Image from "next/image";
import clsx from "clsx";
import { useState } from "react";

import { siteConfig } from "@/config/site";
import { ThemeSwitch } from "@/components/theme-switch";
import { useSession } from "next-auth/react";
import LogOutButton from "@/components/log-out-button";

export const Navbar = () => {
  const { data: session } = useSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <HeroUINavbar
      isMenuOpen={isMenuOpen}
      maxWidth="xl"
      position="sticky"
      onMenuOpenChange={setIsMenuOpen}
    >
      <NavbarBrand as="li" className="gap-3 max-w-fit">
        <NextLink className="flex justify-start items-center gap-1" href="/">
          <Image
            alt="Job board Logo"
            className="rounded-lg"
            height={40}
            src="/job_logo.png"
            width={40}
          />
          <p className="pl-2 font-bold text-inherit">Job board</p>
        </NextLink>
      </NavbarBrand>
      <NavbarContent className="basis-1/5 sm:basis-full" justify="center">
        <ul className="hidden lg:flex gap-4 justify-start ml-2">
          {siteConfig.navItems.map((item) =>
            item.protected && !session ? null : (
              <NavbarItem key={item.href}>
                <NextLink
                  className={clsx(
                    linkStyles({ color: "foreground" }),
                    "data-[active=true]:text-primary data-[active=true]:font-medium",
                  )}
                  color="foreground"
                  href={item.href}
                >
                  {item.label}
                </NextLink>
              </NavbarItem>
            ),
          )}
        </ul>
      </NavbarContent>

      <NavbarContent justify="end">
        <ThemeSwitch className="hidden lg:flex" />
        {!session ? (
          <NavbarItem className="hidden lg:flex">
            <Button
              as={Link}
              color="primary"
              href="/auth/signin"
              variant="flat"
            >
              Sign In
            </Button>
          </NavbarItem>
        ) : (
          <NavbarItem className="hidden lg:flex">
            <LogOutButton />
          </NavbarItem>
        )}
      </NavbarContent>

      <NavbarContent className="sm:hidden basis-1 pl-4" justify="end">
        <ThemeSwitch />
        <NavbarMenuToggle />
      </NavbarContent>

      <NavbarMenu>
        <div className="mx-4 mt-2 flex flex-col gap-2">
          {siteConfig.navItems.map((item, index) =>
            item.protected && !session ? null : (
              <NavbarMenuItem key={`${item.label}-${index}`}>
                <Link
                  color="foreground"
                  href={item.href}
                  size="lg"
                  onPress={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </NavbarMenuItem>
            ),
          )}
          {!session ? (
            <NavbarMenuItem>
              <Link
                color="primary"
                href="/auth/signin"
                size="lg"
                onPress={() => setIsMenuOpen(false)}
              >
                Sign In
              </Link>
            </NavbarMenuItem>
          ) : (
            <NavbarMenuItem>
              <div
                onClick={() => setIsMenuOpen(false)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    setIsMenuOpen(false);
                  }
                }}
              >
                <LogOutButton />
              </div>
            </NavbarMenuItem>
          )}
        </div>
      </NavbarMenu>
    </HeroUINavbar>
  );
};
