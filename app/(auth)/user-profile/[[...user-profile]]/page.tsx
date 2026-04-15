"use client";

import GradientButton from "@/components/GradientButton";
import { UserProfile } from "@clerk/nextjs";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const Loader = () => (
    <div className="flex items-center justify-center h-screen bg-gray-50">
        <div className="relative flex items-center justify-center">
            <div className="absolute h-16 w-16 animate-ping rounded-full bg-blue-400 opacity-20"></div>
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600"></div>
            <span className="absolute -bottom-8 text-sm font-medium text-gray-500 tracking-widest uppercase">
                Chargement
            </span>
        </div>
    </div>
);

const UserProfilePage = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="flex flex-col items-center gap-6">
      <Link href="/">
        <GradientButton icon={ArrowLeft}>
          Back Home
        </GradientButton>
      </Link>

      <UserProfile />
    </div>
  );
};

export default UserProfilePage;