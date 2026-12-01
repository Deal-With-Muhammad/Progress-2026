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
import { Kbd } from "@heroui/kbd";
import { Link } from "@heroui/link";
import { Input } from "@heroui/input";
import { link as linkStyles } from "@heroui/theme";
import NextLink from "next/link";
import clsx from "clsx";
import { FaMapMarkerAlt } from "react-icons/fa";

import { siteConfig } from "@/config/site";
import { ThemeSwitch } from "@/components/theme-switch";
import {
  TwitterIcon,
  GithubIcon,
  DiscordIcon,
  HeartFilledIcon,
  SearchIcon,
  Logo,
} from "@/components/icons";
import type { LocationData } from "@/types";

interface NavbarProps {
  onLocationClick: () => void;
  currentLocation: LocationData | null;
}

export default function Navbar({
  onLocationClick,
  currentLocation,
}: NavbarProps) {
  return (
    <HeroUINavbar maxWidth="xl" position="sticky">
      <NavbarContent className="basis-1/5 sm:basis-full" justify="start">
        <NavbarBrand as="li" className="max-w-fit">
          <NextLink
            aria-label="Progress home"
            className="flex items-center gap-2.5"
            href="/"
          >
            <Logo className="rounded-[9px]" size={32} />
            <span className="hidden font-semibold sm:inline">Progress</span>
          </NextLink>
        </NavbarBrand>
      </NavbarContent>
      <NavbarContent
        className="hidden sm:flex basis-1/5 sm:basis-full"
        justify="end"
      >
        <NavbarItem className="hidden sm:flex gap-2">
          <Link
            isExternal
            aria-label="Source code on GitHub"
            href={siteConfig.links.repo}
          >
            <GithubIcon className="text-default-500" />
          </Link>
          <ThemeSwitch />
        </NavbarItem>
        <Button onClick={onLocationClick} className="flex items-center gap-2">
          <FaMapMarkerAlt className=" h-6 text-default-500" />
          <span className="font-medium text-default-500 ">Location</span>
        </Button>
        {/* Google-style menu of every DWM tool, from dealwithmuhammad.com/dwm-apps.js */}
        <dwm-apps current="progress" />
      </NavbarContent>

      <NavbarContent className="sm:hidden basis-1 pl-4" justify="end">
        <Link
            isExternal
            aria-label="Source code on GitHub"
            href={siteConfig.links.repo}
          >
          <GithubIcon className="text-default-500" />
        </Link>
        <ThemeSwitch />
        <Button onClick={onLocationClick} className="flex items-center gap-2">
          <FaMapMarkerAlt className=" h-6 text-default-500" />
          <span className="font-medium text-default-500 ">Location</span>
        </Button>
        <dwm-apps current="progress" />
      </NavbarContent>
    </HeroUINavbar>
  );
}
