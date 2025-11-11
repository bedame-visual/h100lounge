import { AdminLayout } from "@/components/admin-layout"
import { createClient } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { DeleteMenuItemButton } from "@/components/delete-menu-item-button"
import Link from "next/link"
import { Plus, Edit, Eye } from "lucide-react"

export default async function MenuItemsPage() {
  const supabase = await createClient()

  // Get all menu items with their categories
  const { data: menuItems } = await supabase
    .from("menu_items")
    .select(`
      *,
      categories (name)
    `)
    .order("name")

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-stone-900 dark:text-stone-100">Menu Items</h1>
            <p className="text-stone-600 dark:text-stone-300 mt-2">Manage your restaurant's menu items</p>
          </div>
          <Button asChild className="bg-amber-600 hover:bg-amber-700">
            <Link href="/admin/menu-items/new">
              <Plus className="h-4 w-4 mr-2" />
              Add Menu Item
            </Link>
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Menu Items ({menuItems?.length || 0})</CardTitle>
          </CardHeader>
          <CardContent>
            {menuItems && menuItems.length > 0 ? (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Dietary Info</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {menuItems.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{item.name}</div>
                            <div className="text-sm text-stone-500 dark:text-stone-400 max-w-xs truncate">
                              {item.description}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{item.categories?.name}</Badge>
                        </TableCell>
                        <TableCell className="font-medium">
                          {item.currency || "$"}
                          {item.price}
                        </TableCell>
                        <TableCell>
                          <Badge variant={item.is_available ? "default" : "secondary"}>
                            {item.is_available ? "Available" : "Unavailable"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {item.dietary_info?.slice(0, 2).map((info: string) => (
                              <Badge key={info} variant="secondary" className="text-xs">
                                {info}
                              </Badge>
                            ))}
                            {item.dietary_info && item.dietary_info.length > 2 && (
                              <Badge variant="secondary" className="text-xs">
                                +{item.dietary_info.length - 2}
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button asChild variant="ghost" size="sm">
                              <Link href={`/admin/menu-items/${item.id}`}>
                                <Eye className="h-4 w-4" />
                              </Link>
                            </Button>
                            <Button asChild variant="ghost" size="sm">
                              <Link href={`/admin/menu-items/${item.id}/edit`}>
                                <Edit className="h-4 w-4" />
                              </Link>
                            </Button>
                            <DeleteMenuItemButton itemId={item.id} itemName={item.name} />
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-stone-600 dark:text-stone-300 mb-4">No menu items found.</p>
                <Button asChild className="bg-amber-600 hover:bg-amber-700">
                  <Link href="/admin/menu-items/new">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Your First Menu Item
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
