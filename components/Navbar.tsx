"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Menu, User, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { SignInButton, SignUpButton, useUser } from "@clerk/nextjs";
import { Avatar, AvatarFallback } from "./ui/avatar";
import UserDropdown from "./UserDropdown";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const links = ["Features", "How It Works", "Pricing", "Testimonials"];
  const { user } = useUser();

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border"
    >
      <div className="container mx-auto flex items-center justify-between h-16 px-4 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/images/logo.png"
            alt="Logo"
            width={180}
            height={180}
            className="object-contain"
          />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {
            links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {link}
              </a>
            ))
          }
        </div>

        {
          user ? (
            <UserDropdown />
          ) : (
            <div className="hidden md:flex items-center gap-3">
              <SignInButton
                mode="modal"
                forceRedirectUrl={"/sign-in"}
              >
                <Button variant="ghost" size="sm" className="cursor-pointer">
                  Log In
                </Button>
              </SignInButton>
              <SignUpButton 
                mode="modal" 
                forceRedirectUrl={"/sign-in"}
              >
                <Button size="sm" className="cursor-pointer">Sign Up</Button>
              </SignUpButton>
            </div>
          )
        }

        <button
          className="md:hidden text-foreground"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {
        isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="md:hidden bg-background border-b border-border px-4 pb-4"
          >
            {
              links.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
                  className="block py-2 text-sm text-muted-foreground hover:text-foreground"
                  onClick={() => setIsOpen(false)}
                >
                  {link}
                </a>
              ))
            }
            <div className="flex flex-col gap-2 mt-3">
              <Button variant="ghost" size="sm">Log In</Button>
              <Button size="sm">Sign Up</Button>
            </div>
          </motion.div>
        )
      }
    </motion.nav>
  );
};

export default Navbar;