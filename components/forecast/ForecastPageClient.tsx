'use client'

import { useState, useEffect } from 'react'
import ForecastTable from './ForecastTable'
import ForecastFilters from './ForecastFilters'
import ForecastActions from './ForecastActions'
import { useToast } from '@/components/ui/ToastContainer'
import LoadingSpinner from '@/components/ui/LoadingSpinner'

interface ForecastPageClientProps {
  initialEmployees: any[]
  departments: any[]
  roles: any[]
  categories: any[]
}

export default function ForecastPageClient({
  initialEmployees,
  departments,
  roles,
  categories
}: ForecastPageClientProps) {
  const [employees, setEmployees] = useState(initialEmployees)
  const [loading, setLoading] = useState(false)
  const [filters, setFilters] = useState({})
  const { showToast } = useToast()

  // データを再取得
  const fetchEmployees = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, String(value))
      })

      const response = await fetch(`/api/employees?${params}`)
      if (!response.ok) throw new Error('データの取得に失敗しました')
      
      const result = await response.json()
      setEmployees(result.data || result) // APIレスポンスの構造に対応
    } catch (error) {
      showToast('データの取得に失敗しました', 'error')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  // フィルタが変更されたら再取得
  useEffect(() => {
    if (Object.keys(filters).length > 0) {
      fetchEmployees()
    }
  }, [filters])

  const handleFilter = (newFilters: any) => {
    setFilters(newFilters)
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">予実管理</h1>
        <p className="text-gray-600 mt-1">入社者情報の管理と編集</p>
      </div>

      <div className="space-y-4">
        {/* フィルタエリア */}
        <ForecastFilters 
          departments={departments}
          roles={roles}
          onFilter={handleFilter}
          employees={employees}
        />

        {/* アクションエリア */}
        <ForecastActions />

        {/* テーブルエリア */}
        {loading ? (
          <div className="card">
            <LoadingSpinner size="lg" />
          </div>
        ) : (
          <ForecastTable 
            employees={employees}
            categories={categories}
          />
        )}
      </div>
    </div>
  )
}