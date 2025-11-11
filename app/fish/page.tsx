import { Footer } from "@/components/footer"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

import Navigation from "@/components/Hero/navigation"
import { DesktopNav } from "@/components/navigation"

export default async function FishPage() {
  const supabase = await createClient()

  const { data: fishItems } = await supabase
    .from("menu_items")
    .select(`
      *,
      categories!inner (id, name)
    `)
    .eq("categories.name", "Fish")
    .eq("is_available", true)
    .order("name")

  return (
    <div className="min-h-screen bg-white dark:bg-stone-950">
      <DesktopNav />
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 pt-38 bg-gradient-to-br from-amber-50 to-stone-50 dark:from-amber-950 dark:to-purple-900">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-stone-900 dark:text-stone-100 mb-6">
            Fresh <span className="text-amber-600 font-display">Seafood.</span>
          </h1>
          <p className="text-lg text-stone-600 dark:text-stone-300 max-w-2xl mx-auto">
            Discover our daily selection of the finest fish and seafood, sourced fresh and prepared with culinary
            expertise.
          </p>
        </div>
      </section>

      {/* Menu Items */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {fishItems?.map((item) => (
              <Card key={item.id} className="border-stone-200 dark:border-stone-700 hover:shadow-lg transition-shadow">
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

          {(!fishItems || fishItems.length === 0) && (
            <div className="text-center py-12">
              <p className="text-stone-600 dark:text-stone-300">No fish items available at the moment.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}
