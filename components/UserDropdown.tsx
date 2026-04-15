"use client";

import { ChevronDown } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { SignOutButton, UserProfile, useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import Link from "next/link";

const UserDropdown = () => {
    const { user, isLoaded } = useUser();

    if (!isLoaded) return null;
    if (!user) return null;

    const initials = user.firstName?.charAt(0) + (user.lastName?.charAt(0) || "");

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2 px-2 h-full py-1.5 cursor-pointer">
                <Avatar className="h-8 w-8">
                    <AvatarImage
                        src={user.imageUrl}
                        alt={user.fullName || "User"}
                        className="grayscale"
                    />
                    <AvatarFallback className="bg-primary/10 text-primary text-sm font-semibold">
                        {initials || "U"}
                    </AvatarFallback>
                </Avatar>
                <div className="hidden md:flex flex-col items-start">
                    <span className="text-sm font-medium">
                        {user.fullName || "Utilisateur"}
                    </span>
                    <span className="text-xs text-muted-foreground">
                        {user.primaryEmailAddress?.emailAddress}
                    </span>
                </div>
                <ChevronDown className="h-3.5 w-3.5 text-muted-foreground hidden md:block" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
                <Link href="/user-profile">
                    <DropdownMenuItem
                        className="cursor-pointer"
                    >
                        Mon Profil
                    </DropdownMenuItem>
                </Link>
                <DropdownMenuItem className="cursor-pointer">
                    Paramètres
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <SignOutButton redirectUrl="/">
                    <DropdownMenuItem className="text-destructive cursor-pointer">
                        Déconnexion
                    </DropdownMenuItem>
                </SignOutButton>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

export default UserDropdown