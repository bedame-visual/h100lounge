import { createClient } from "@/lib/supabase/server";
import { redirect, usePathname } from "next/navigation"

export default async function AdminProfile() {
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
        <div className="Admin-profile flex items-center justify-center border-t border-border">
            <div className="hero-top-desc desc-glassEffect text-white text-center mb-6 mx-auto rounded-full flex items-center justify-center gap-2">
                <div className='size-2 bg-amber-600 rounded-full beam-ball'></div>
                <p>Admin Dashboard</p>
            </div>
            <span className="text-sm font-semibold text-stone-600">Welcome, {profile?.full_name || user.email}</span>
        </div>
    )
}