"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
// import { Button } from "@/components/ui/button"
// import { Menu, X } from "lucide-react"
import { useEffect, useState } from "react"
import { ThemeToggle } from "@/components/theme-toggle"
// import MenuToggle from '@/components/ui/menuToggle'
import Custombtn from "./CustomButton/Custombtn"

const navigation = [
  { name: "Home", href: "/" },
  { name: "Fish", href: "/fish" },
  { name: "Drink", href: "/drink" },
  { name: "Menu", href: "/menu" },
  { name: "Contact", href: "/contact" },
]

export function DesktopNav() {
  const pathname = usePathname()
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
    <nav className={`w-full max-md:hidden fixed bg-background top-0 z-50 ${scrolled ? 'backdrop-blur supports-[backdrop-filter]:bg-background/65 border-b border-border' : ''}`}>
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center h-20 px-4 sm:px-8 lg:px-10 py-10">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-foreground lg:w-42">
            h-100
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-base font-medium transition-colors hover:!text-foreground ${
                  pathname === item.href ? "text-foreground" : "text-neutral"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="desktop-componet-wrap flex items-center gap-3">
            <ThemeToggle />
            <Custombtn 
              text="Make a Reservation"
              styles='flex-row-reversed bg-amber-600 text-background text-sm mx-auto'
              type='link'
              href='/contact'
            >
              <svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke-width="2" width="24" height="24" color="#000000" className="fill-transparent stroke-[#000] size-4">
                <path className="cls-6376396cc3a86d32eae6f0dc-1" d="M19.64,21.25c-2.54,2.55-8.38.83-13-3.84S.2,6.9,2.75,4.36L5.53,1.57,10.9,6.94l-2,2A2.18,2.18,0,0,0,8.9,12L12,15.1a2.18,2.18,0,0,0,3.07,0l2-2,5.37,5.37Z"></path>
              </svg>
            </Custombtn>
          </div>

          {/* Mobile menu button and theme toggle */}
          <div className="md:hidden relative right-15">
            <ThemeToggle />
          </div>
          {/* <MenuToggle isOpen={isOpen} setIsOpen={setIsOpen} /> */}
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className={`md:hidden mobile-nav transition-all bg-background/70 h-screen ${isOpen ? 'scale-y-100' : 'scale-y-0'}`} onClick={() => setIsOpen(false)}>
            <div className="w-full h-[52vh] px-4 pt-10 pb-3 space-y-1 bg-background border-b border-border">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`block px-3 py-1.5 text-[17px] font-medium transition-colors hover:text-foreground rounded-md ${
                    pathname === item.href ? "text-foreground" : "text-color"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              ))}

              <Link href='/menu' className="flex items-center justify-center gap-3 w-full mt-12 bg-accent rounded-full text-center px-3 py-4 text-sm font-semibold text-foreground hover:bg-accent/80 transition-colors" onClick={() => setIsOpen(false)}>
                <svg id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke-width="1.5" width="24" height="24" color="#000000" className="fill-transparent stroke-foreground size-4">
                  <path className="cls-6376396cc3a86d32eae6f0dc-1" d="M19.64,21.25c-2.54,2.55-8.38.83-13-3.84S.2,6.9,2.75,4.36L5.53,1.57,10.9,6.94l-2,2A2.18,2.18,0,0,0,8.9,12L12,15.1a2.18,2.18,0,0,0,3.07,0l2-2,5.37,5.37Z"></path>
                </svg>
                Reserve a Table
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
 