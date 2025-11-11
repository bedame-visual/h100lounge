import { AdminLayout } from "@/components/admin-layout"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MenuItemForm } from "@/components/menu-item-form"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { notFound } from "next/navigation"

export default async function EditMenuItemPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  // Get menu item
  const { data: menuItem } = await supabase.from("menu_items").select("*").eq("id", id).single()

  if (!menuItem) {
    notFound()
  }

  // Get all categories for the form
  const { data: categories } = await supabase.from("categories").select("*").order("display_order")

  return (
    <AdminLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <Button asChild variant="ghost" size="sm">
            <Link href={`/admin/menu-items/${id}`}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Item
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-stone-900">Edit Menu Item</h1>
            <p className="text-stone-600 mt-2">Update the details for "{menuItem.name}"</p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Menu Item Details</CardTitle>
          </CardHeader>
          <CardContent>
            <MenuItemForm categories={categories || []} initialData={menuItem} isEditing={true} />
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
