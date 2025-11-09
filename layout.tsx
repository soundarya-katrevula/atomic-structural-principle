import './globals.css'
import React from 'react'


export const metadata = {
title: 'Sales Dashboard',
description: 'Simple sales dashboard using Next.js 15, TypeScript, Tailwind and Recharts'
}


export default function RootLayout({ children }: { children: React.ReactNode }) {
return (
<html lang="en">
<body>
<main className="container mx-auto p-6">{children}</main>
</body>
</html>
)
}