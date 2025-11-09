'use client';


import React from 'react';


export default function ChartContainer({ children, title }: { children: React.ReactNode; title?: string }) {
return (
<div className="bg-white rounded-lg shadow p-4">
{title && <h3 className="text-lg font-semibold mb-3">{title}</h3>}
<div className="h-72">{children}</div>
</div>
);
}