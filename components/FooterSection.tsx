"use client";

import { footerLinks } from "@/lib/utils";
import Image from "next/image";

const FooterSection = () => {
  return (
    <footer className="bg-foreground text-background/70 py-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-5 gap-8 mb-12">
          <div className="md:col-span-1">
            <Image
              src="/images/logo.png"
              alt="Logo"
              width={180}
              height={180}
              className="object-contain"
            />
            <p className="text-sm leading-relaxed">
              Modern clinic management software for dental professionals.
            </p>
          </div>

          {
            Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="text-background font-semibold text-sm mb-4">{category}</h4>
                <ul className="space-y-2">
                  {links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm hover:text-background transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))
        }
        </div>

        <div className="border-t border-background/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm">© 2026 DentalCare. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-sm hover:text-background transition-colors">Twitter</a>
            <a href="#" className="text-sm hover:text-background transition-colors">LinkedIn</a>
            <a href="#" className="text-sm hover:text-background transition-colors">GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
