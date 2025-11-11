import { AdminLayout } from "@/components/admin-layout"
import { createClient } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DeleteCategoryButton } from "@/components/delete-category-button"
import Link from "next/link"
import { Plus, Edit } from "lucide-react"

export default async function CategoriesPage() {
  const supabase = await createClient()

  // Get all categories with menu item counts
  const { data: categories } = await supabase
    .from("categories")
    .select(`
      *,
      menu_items (count)
    `)
    .order("display_order")

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Categories</h1>
            <p className="text-color mt-2">Organize your menu items into categories</p>
          </div>
          <Button asChild className="bg-amber-600 hover:bg-amber-700">
            <Link href="/admin/categories/new">
              <Plus className="h-4 w-4 mr-2" />
              Add Category
            </Link>
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Categories ({categories?.length || 0})</CardTitle>
          </CardHeader>
          <CardContent>
            {categories && categories.length > 0 ? (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Display Order</TableHead>
                      <TableHead>Menu Items</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {categories.map((category) => {
                      const itemCount = category.menu_items?.[0]?.count || 0
                      return (
                        <TableRow key={category.id}>
                          <TableCell className="font-medium">{category.name}</TableCell>
                          <TableCell className="max-w-xs truncate">{category.description || "—"}</TableCell>
                          <TableCell>{category.display_order}</TableCell>
                          <TableCell>{itemCount} items</TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button asChild variant="ghost" size="sm">
                                <Link href={`/admin/categories/${category.id}/edit`}>
                                  <Edit className="h-4 w-4" />
                                </Link>
                              </Button>
                              <DeleteCategoryButton
                                categoryId={category.id}
                                categoryName={category.name}
                                hasMenuItems={itemCount > 0}
                              />
                            </div>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-color mb-4">No categories found.</p>
                <Button asChild className="bg-amber-600 hover:bg-amber-700">
                  <Link href="/admin/categories/new">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Your First Category
                  </Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
