"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { FileUpload } from "@/components/file-upload"
import { X } from "lucide-react"

interface Category {
  id: string
  name: string
}

interface MenuItemFormProps {
  categories: Category[]
  initialData?: any
  isEditing?: boolean
}

const commonAllergens = ["gluten", "dairy", "eggs", "fish", "shellfish", "nuts", "peanuts", "soy", "sesame"]
const commonDietaryInfo = ["vegetarian", "vegan", "gluten-free", "dairy-free", "nut-free", "low-carb", "keto"]

export function MenuItemForm({ categories, initialData, isEditing = false }: MenuItemFormProps) {
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    description: initialData?.description || "",
    price: initialData?.price || "",
    currency: initialData?.currency || "$",
    category_id: initialData?.category_id || "",
    image_url: initialData?.image_url || "",
    is_available: initialData?.is_available ?? true,
    allergens: initialData?.allergens || [],
    dietary_info: initialData?.dietary_info || [],
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    const supabase = createClient()

    try {
      const submitData = {
        ...formData,
        price: Number.parseFloat(formData.price),
      }

      if (isEditing && initialData?.id) {
        const { error } = await supabase.from("menu_items").update(submitData).eq("id", initialData.id)
        if (error) throw error
      } else {
        const { error } = await supabase.from("menu_items").insert([submitData])
        if (error) throw error
      }

      router.push("/admin/menu-items")
      router.refresh()
    } catch (error: any) {
      setError(error.message)
    } finally {
      setIsLoading(false)
    }
  }

  const addAllergen = (allergen: string) => {
    if (!formData.allergens.includes(allergen)) {
      setFormData({ ...formData, allergens: [...formData.allergens, allergen] })
    }
  }

  const removeAllergen = (allergen: string) => {
    setFormData({ ...formData, allergens: formData.allergens.filter((a) => a !== allergen) })
  }

  const addDietaryInfo = (info: string) => {
    if (!formData.dietary_info.includes(info)) {
      setFormData({ ...formData, dietary_info: [...formData.dietary_info, info] })
    }
  }

  const removeDietaryInfo = (info: string) => {
    setFormData({ ...formData, dietary_info: formData.dietary_info.filter((d) => d !== info) })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="name">Item Name *</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <Label htmlFor="price">Price *</Label>
            <Input
              id="price"
              type="number"
              step="0.01"
              min="0"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              required
            />
          </div>
          <div>
            <Label htmlFor="currency">Currency *</Label>
            <Select value={formData.currency} onValueChange={(value) => setFormData({ ...formData, currency: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="$">$ (Dollar)</SelectItem>
                <SelectItem value="₦">₦ (Naira)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          rows={3}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="category">Category *</Label>
          <Select
            value={formData.category_id}
            onValueChange={(value) => setFormData({ ...formData, category_id: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category.id} value={category.id}>
                  {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <FileUpload
            value={formData.image_url}
            onChange={(url) => setFormData({ ...formData, image_url: url })}
            label="Menu Item Image"
          />
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox
          id="is_available"
          checked={formData.is_available}
          onCheckedChange={(checked) => setFormData({ ...formData, is_available: checked as boolean })}
        />
        <Label htmlFor="is_available">Available for ordering</Label>
      </div>

      {/* Allergens */}
      <div>
        <Label>Allergens</Label>
        <div className="mt-2 space-y-2">
          <div className="flex flex-wrap gap-2">
            {formData.allergens.map((allergen) => (
              <Badge key={allergen} variant="secondary" className="flex items-center gap-1">
                {allergen}
                <button type="button" onClick={() => removeAllergen(allergen)} className="ml-1">
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {commonAllergens
              .filter((allergen) => !formData.allergens.includes(allergen))
              .map((allergen) => (
                <Button key={allergen} type="button" variant="outline" size="sm" onClick={() => addAllergen(allergen)}>
                  + {allergen}
                </Button>
              ))}
          </div>
        </div>
      </div>

      {/* Dietary Info */}
      <div>
        <Label>Dietary Information</Label>
        <div className="mt-2 space-y-2">
          <div className="flex flex-wrap gap-2">
            {formData.dietary_info.map((info) => (
              <Badge key={info} variant="secondary" className="flex items-center gap-1">
                {info}
                <button type="button" onClick={() => removeDietaryInfo(info)} className="ml-1">
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {commonDietaryInfo
              .filter((info) => !formData.dietary_info.includes(info))
              .map((info) => (
                <Button key={info} type="button" variant="outline" size="sm" onClick={() => addDietaryInfo(info)}>
                  + {info}
                </Button>
              ))}
          </div>
        </div>
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}

      <div className="flex gap-4">
        <Button type="submit" disabled={isLoading} className="bg-primary hover:bg-primary/90">
          {isLoading ? "Saving..." : isEditing ? "Update Item" : "Create Item"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.back()}>
          Cancel
        </Button>
      </div>
    </form>
  )
}
