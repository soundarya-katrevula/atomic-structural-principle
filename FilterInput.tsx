'use client';


import React from 'react';


type Props = {
value: number;
onChange: (v: number) => void;
};


export default function FilterInput({ value, onChange }: Props) {
return (
<div className="flex items-center gap-2">
<label className="text-sm">Sales threshold:</label>
<input
type="number"
value={value}
onChange={(e) => onChange(Number(e.target.value))}
className="border rounded px-2 py-1 w-32"
/>
</div>
);
}