import React from 'react'
import dynamic from 'next/dynamic'


const SalesPanel = dynamic(() => import('../../components/organisms/SalesPanel'), { ssr: false })


export default function DashboardPage() {
return (
<div className="space-y-6">
<h1 className="text-2xl font-bold">Sales Dashboard</h1>
<SalesPanel />
</div>
)
}