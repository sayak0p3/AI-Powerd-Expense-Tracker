"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { LayoutDashboard, PenBox, Sun, Moon } from "lucide-react";

export default function HeaderClient() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <>
      {/* Navigation Links */}
      <div className="hidden md:flex items-center space-x-8">
        <SignedOut>
          <a
            href="#features"
            className="text-gray-600 dark:text-gray-300 hover:text-blue-600"
          >
            Features
          </a>
          <a
            href="#testimonials"
            className="text-gray-600 dark:text-gray-300 hover:text-blue-600"
          >
            Testimonials
          </a>
        </SignedOut>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center space-x-4">
        {/* 🌙/☀️ Dark-Light Toggle */}
        <Button
          variant="outline"
          size="icon"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </Button>

        <SignedIn>
          <Link href="/dashboard">
            <Button variant="outline" className="flex items-center gap-2">
              <LayoutDashboard size={18} />
              <span className="hidden md:inline">Dashboard</span>
            </Button>
          </Link>
          <a href="/transaction/create">
            <Button className="flex items-center gap-2">
              <PenBox size={18} />
              <span className="hidden md:inline">Add Transaction</span>
            </Button>
          </a>
        </SignedIn>

        <SignedOut>
          <SignInButton forceRedirectUrl="/dashboard">
            <Button variant="outline">Login</Button>
          </SignInButton>
        </SignedOut>

        <SignedIn>
          <UserButton
            appearance={{
              elements: { avatarBox: "w-10 h-10" },
            }}
          />
        </SignedIn>
      </div>
    </>
  );
}
