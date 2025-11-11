import type React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { LogOut, Home, Menu, BarChart3, Users } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ThemeToggle } from "@/components/theme-toggle"

// const navigation = [
//   { name: "Dashboard", href: "/admin", icon: Home },
//   { name: "Menu Items", href: "/admin/menu-items", icon: Menu },
//   { name: "Categories", href: "/admin/categories", icon: BarChart3 },
// ]

export async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/auth/login")
  }

  // Get user profile
  const { data: profile } = await supabase.from("admin_profiles").select("*").eq("id", user.id).single()

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-border fixed top-0 w-full z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <Link href="/admin" className="text-2xl font-bold text-foreground">
                h100
              </Link>
            </div>

            <div className="max-md:hidden admin-profile-wrapper flex items-center gap-6">
              <div className="hero-top-desc desc-glassEffect text-foreground text-center mx-auto py-2 px-4 rounded-full flex items-center justify-center gap-2">
                <div className='size-1.5 bg-amber-600 rounded-full beam-ball'></div>
                <p className="text-[12px] font-semibold text-foreground">Admin Dashboard</p>
              </div>
              <span className="text-sm text-color font-medium">Welcome, <span className="text-amber-600 font-semibold">{profile?.full_name || user.email}</span></span>
            </div>

            <div className="max-md:hidden flex items-center gap-4">
              <ThemeToggle />
              <form action="/auth/signout" method="post">
                <Button variant="outline" size="sm" type="submit">
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </Button>
              </form>
            </div>

            {/* DROPDOWN */}
            <div className="md:hidden flex items-center justify-center gap-3">
              <ThemeToggle />
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Menu className="size-5" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 z-70" align="end" forceMount>
                  <div className="flex items-center justify-start gap-2 p-2">
                    <div className="flex flex-col space-y-1 leading-none">
                      <p className="font-medium">Admin Dashboard</p>
                      <p className="w-[200px] truncate text-sm text-muted-foreground">Welcome, {profile?.full_name || user.email}</p>
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/admin/menu-items" className="cursor-pointer">
                      <Menu className="mr-2 h-4 w-4" />
                      Manage Menu
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/admin/categories" className="cursor-pointer">
                      <BarChart3 className="mr-2 h-4 w-4" />
                      Manage Categories
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/" target="_blank" className="cursor-pointer">
                      <Users className="mr-2 h-4 w-4" />
                      View Site
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="cursor-pointer">
                    <form action="/auth/signout" method="post">
                      <button type="submit" className="cursor-pointer flex items-center justify-center mx-auto">
                        <LogOut className="h-4 w-4 mr-2" />
                        Sign Out
                      </button>
                    </form>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      {/* <div className="md:hidden bg-white border-b border-stone-200">
        <div className="px-4 py-2">
          <nav className="flex space-x-4">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className="flex items-center gap-2 text-sm font-medium text-stone-600 hover:text-amber-600 transition-colors"
                >
                  <Icon className="h-4 w-4" />
                  {item.name}
                </Link>
              )
            })}
          </nav>
        </div>
      </div> */}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-30">{children}</main>
    </div>
  )
}
