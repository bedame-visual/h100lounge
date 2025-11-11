import { AdminLayout } from "@/components/admin-layout"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Edit, ArrowLeft } from "lucide-react"
import { notFound } from "next/navigation"

export default async function MenuItemDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  // Get menu item with category
  const { data: menuItem } = await supabase
    .from("menu_items")
    .select(`
      *,
      categories (name)
    `)
    .eq("id", id)
    .single()

  if (!menuItem) {
    notFound()
  }

  return (
    <AdminLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <Button asChild variant="ghost" size="sm">
            <Link href="/admin/menu-items">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Menu Items
            </Link>
          </Button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-stone-900">{menuItem.name}</h1>
            <p className="text-stone-600 mt-2">Menu item details</p>
          </div>
          <Button asChild className="bg-amber-600 hover:bg-amber-700">
            <Link href={`/admin/menu-items/${id}/edit`}>
              <Edit className="h-4 w-4 mr-2" />
              Edit Item
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-stone-600">Name</label>
                  <p className="text-lg font-semibold text-stone-900">{menuItem.name}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-stone-600">Description</label>
                  <p className="text-stone-900">{menuItem.description || "No description provided"}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-stone-600">Price</label>
                    <p className="text-xl font-bold text-amber-600">${menuItem.price}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-stone-600">Category</label>
                    <p className="text-stone-900">{menuItem.categories?.name}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {menuItem.image_url && (
              <Card>
                <CardHeader>
                  <CardTitle>Image</CardTitle>
                </CardHeader>
                <CardContent>
                  <img
                    src={menuItem.image_url || "/placeholder.svg"}
                    alt={menuItem.name}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                </CardContent>
              </Card>
            )}
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Status</CardTitle>
              </CardHeader>
              <CardContent>
                <Badge variant={menuItem.is_available ? "default" : "secondary"} className="text-sm">
                  {menuItem.is_available ? "Available" : "Unavailable"}
                </Badge>
              </CardContent>
            </Card>

            {menuItem.dietary_info && menuItem.dietary_info.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Dietary Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {menuItem.dietary_info.map((info: string) => (
                      <Badge key={info} variant="secondary">
                        {info}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {menuItem.allergens && menuItem.allergens.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Allergens</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {menuItem.allergens.map((allergen: string) => (
                      <Badge key={allergen} variant="outline" className="text-red-600 border-red-200">
                        {allergen}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle>Timestamps</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-stone-600">
                <div>
                  <span className="font-medium">Created:</span> {new Date(menuItem.created_at).toLocaleDateString()}
                </div>
                <div>
                  <span className="font-medium">Updated:</span> {new Date(menuItem.updated_at).toLocaleDateString()}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
