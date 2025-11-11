import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { LogOut, Menu, Users, BarChart3 } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ThemeToggle } from "@/components/theme-toggle"
import Custombtn from "@/components/CustomButton/Custombtn"

export default async function AdminDashboard() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Get user profile
  const { data: profile } = await supabase.from("admin_profiles").select("*").eq("id", user.id).single()

  // Get some basic stats
  const { count: menuItemsCount } = await supabase.from("menu_items").select("*", { count: "exact", head: true })

  const { count: categoriesCount } = await supabase.from("categories").select("*", { count: "exact", head: true })

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-border fixed top-0 w-full z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <Link href="/" className="text-2xl font-bold text-foreground">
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

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-30">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-color mt-2">Manage your restaurant's menu and content</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Menu Items</CardTitle>
              <Menu className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{menuItemsCount || 0}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Categories</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{categoriesCount || 0}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Admin Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1</div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Menu className="h-5 w-5 text-amber-600" />
                Manage Menu Items
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-color mb-4">Add, edit, or remove menu items and update pricing.</p>
              <Custombtn 
                  text="Manage Menu"
                  styles='mt-4 max-w-120 rounded-sm bg-amber-600 text-background text-sm mx-auto'
                  type='link'
                  href='/admin/menu-items'
                >
                  
                </Custombtn>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-amber-600" />
                Manage Categories
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-color mb-4">Organize menu items by creating and managing categories.</p>
              <Button asChild variant="outline" className="w-full bg-transparent py-5.5">
                <Link href="/admin/categories">Manage Categories</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-amber-600" />
                View Website
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-color mb-4">Preview how your restaurant website looks to customers.</p>
              <Button asChild variant="outline" className="w-full bg-transparent py-5.5">
                <Link href="/" target="_blank">
                  View Site
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
