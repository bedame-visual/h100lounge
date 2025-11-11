'use client'

import './AdminNav.css'
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { LogOut } from "lucide-react";
// import { useTheme } from "next-themes"
// import { createClient } from "@/lib/supabase/server";
// import { redirect, usePathname } from "next/navigation"
import { ThemeToggle } from "@/components/theme-toggle"
import MenuToggle from '@/components/ui/menuToggle'

// import AdminProfile from './AdminProfile'

const navigation = [
  { name: "Manage Menu", href: "/" },
  { name: "Manage Categories", href: "/fish" },
  { name: "View Site", href: "/drink" },
//   { name: "Menu", href: "/menu" },
]

export default async function AdminNav() {
    // const { theme, setTheme } = useTheme();
    // const pathname = usePathname()
    const [isOpen, setIsOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false);
    const SCROLL_THRESHOLD = 70; // Adjust the scroll height at which header toggles to black

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > SCROLL_THRESHOLD);
    };
    window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header className={`w-full md:hidden fixed bg-background top-0 z-50 ${scrolled ? 'backdrop-blur supports-[backdrop-filter]:bg-background/65 border-b border-border' : ''}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <Link href="/" className="text-2xl font-bold text-stone-900">
                        h100
                    </Link>

                    <div className="desktop max-md:hidden">
                        {/* <AdminProfile /> */}
                        {/* <div className="Admin-profile flex items-center justify-center border-t border-border">
                            <div className="hero-top-desc desc-glassEffect text-white text-center mb-6 mx-auto rounded-full flex items-center justify-center gap-2">
                                <div className='size-2 bg-amber-600 rounded-full beam-ball'></div>
                                <p>Admin Dashboard</p>
                            </div>
                            <span className="text-sm font-semibold text-stone-600">Welcome, {profile?.full_name || user.email}</span>
                        </div> */}
                    </div>

                    <div className="flex items-center gap-4">
                        {/* Mobile menu button and theme toggle */}
                        <ThemeToggle />
                        <div className="md:hidden relative right-15">
                            <MenuToggle isOpen={isOpen} setIsOpen={setIsOpen} />
                        </div>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {isOpen && (
                <div className={`md:hidden mobile-nav transition-all bg-background/70 h-screen ${isOpen ? 'scale-y-100' : 'scale-y-0'}`} onClick={() => setIsOpen(false)}>
                    <div className="w-full h-[52vh] px-4 pt-10 pb-3 space-y-1 bg-background border-b border-border">
                        {navigation.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`block px-3 py-1.5 text-[17px] font-medium transition-colors hover:text-foreground rounded-md `}
                                onClick={() => setIsOpen(false)}
                                >
                                {item.name}
                            </Link>
                        ))}

                        {/* <AdminProfile /> */}
                        {/* <div className="Admin-profile flex items-center justify-center flex-col mt-5 border-t border-border">
                            <div className="hero-top-desc desc-glassEffect text-white text-center mb-6 mx-auto rounded-full flex items-center justify-center gap-2">
                                <div className='size-2 bg-amber-600 rounded-full beam-ball'></div>
                                <p>Admin Dashboard</p>
                            </div>
                            <span className="text-sm font-semibold text-stone-600">Welcome, {profile?.full_name || user.email}</span>
                        </div> */}

                        <form action="/auth/signout" method="post">
                            <Button variant="outline" size="sm" type="submit" className="w-full mt-12 bg-accent rounded-full text-center px-3 py-4 text-sm font-semibold text-foreground hover:bg-accent/80 transition-colors" onClick={() => setIsOpen(false)}>
                                <LogOut className="h-4 w-4 mr-1" />
                                Sign Out
                            </Button>
                        </form>
                    </div>
                </div>
                )}
            </div>
        </header>
    )
}