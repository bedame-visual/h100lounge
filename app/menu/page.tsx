import { Footer } from "@/components/footer"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Navigation from "@/components/Hero/navigation"
import { DesktopNav } from "@/components/navigation"

export default async function MenuPage() {
  const supabase = await createClient()

  // Get all categories with their menu items
  const { data: categories } = await supabase
    .from("categories")
    .select(`
      *,
      menu_items (*)
    `)
    .order("display_order")

  return (
    <div className="min-h-screen bg-white dark:bg-stone-950">
      <DesktopNav />
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 pt-38 bg-gradient-to-br from-amber-50 to-amber-50 dark:from-orange-950 dark:to-orange-900">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-stone-900 dark:text-stone-100 mb-6">
            Our <span className="text-amber-600 font-display">Menu.</span>
          </h1>
          <p className="text-lg text-stone-600 dark:text-stone-300 max-w-2xl mx-auto">
            Explore our complete menu featuring fresh ingredients, innovative techniques, and exceptional flavors
            crafted by our talented culinary team.
          </p>
        </div>
      </section>

      {/* Menu Categories */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {categories?.map((category) => (
            <div key={category.id} className="mb-16">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-stone-900 dark:text-stone-100 mb-2">{category.name}</h2>
                {category.description && <p className="text-stone-600 dark:text-stone-300">{category.description}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.menu_items
                  ?.filter((item: any) => item.is_available)
                  .map((item: any) => (
                    <Card
                      key={item.id}
                      className="border-stone-200 dark:border-stone-700 hover:shadow-lg transition-shadow"
                    >
                      {item.image_url && (
                        <div className="relative h-48 w-full overflow-hidden rounded-t-lg">
                          <Image
                            src={item.image_url || "/placeholder.svg"}
                            alt={item.name}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          />
                        </div>
                      )}
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <CardTitle className="text-xl text-stone-900 dark:text-stone-100">{item.name}</CardTitle>
                          <span className="text-lg font-semibold text-amber-600">
                            {item.currency || "$"}
                            {item.price}
                          </span>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-stone-600 dark:text-stone-300 mb-4">{item.description}</p>

                        {/* Dietary Info */}
                        {item.dietary_info && item.dietary_info.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-3">
                            {item.dietary_info.map((info: string) => (
                              <Badge key={info} variant="secondary" className="text-xs">
                                {info}
                              </Badge>
                            ))}
                          </div>
                        )}

                        {/* Allergens */}
                        {item.allergens && item.allergens.length > 0 && (
                          <div className="text-xs text-stone-500 dark:text-stone-400">
                            <span className="font-medium">Contains:</span> {item.allergens.join(", ")}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
              </div>

              {(!category.menu_items || category.menu_items.filter((item: any) => item.is_available).length === 0) && (
                <div className="text-center py-8">
                  <p className="text-stone-600 dark:text-stone-300">
                    No items available in this category at the moment.
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}
