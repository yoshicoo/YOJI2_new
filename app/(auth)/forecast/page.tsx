import { createClient } from '@/lib/supabase/server'
import ForecastPageClient from '@/components/forecast/ForecastPageClient'

export default async function ForecastPage() {
  const supabase = await createClient()
  
  // 初期データを取得
  const [employeesRes, departmentsRes, rolesRes, categoriesRes] = await Promise.all([
    supabase.from('employees').select('*').order('created_at', { ascending: false }).limit(25),
    supabase.from('departments').select('*').eq('is_active', true).order('display_order'),
    supabase.from('roles').select('*').eq('is_active', true).order('display_order'),
    supabase.from('categories').select('*, fields (*)').eq('is_active', true).order('display_order')
  ])

  return (
    <ForecastPageClient
      initialEmployees={employeesRes.data || []}
      departments={departmentsRes.data || []}
      roles={rolesRes.data || []}
      categories={categoriesRes.data || []}
    />
  )
}