import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google"
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "@/components/ui/sonner";

const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  title: "Cabinet Dentaire | Soins Dentaires Modernes & Professionnels",
  description: "Cabinet dentaire moderne offrant des soins de qualité : consultations, implants, orthodontie, blanchiment et urgences dentaires. Prenez rendez-vous facilement en ligne.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fontSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ClerkProvider>
            {children}
            <Toaster />
        </ClerkProvider>
      </body>
    </html>
  );
}
