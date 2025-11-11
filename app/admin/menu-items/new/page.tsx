import { AdminLayout } from "@/components/admin-layout"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MenuItemForm } from "@/components/menu-item-form"

export default async function NewMenuItemPage() {
  const supabase = await createClient()

  // Get all categories for the form
  const { data: categories } = await supabase.from("categories").select("*").order("display_order")

  return (
    <AdminLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-stone-900">Add New Menu Item</h1>
          <p className="text-stone-600 mt-2">Create a new item for your restaurant menu</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Menu Item Details</CardTitle>
          </CardHeader>
          <CardContent>
            <MenuItemForm categories={categories || []} />
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
