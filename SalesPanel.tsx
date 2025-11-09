'use client';


import React, { useMemo, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import ChartContainer from '../molecules/ChartContainer';
import FilterInput from '../atoms/FilterInput';
import { YearSales, allYears } from '../../lib/mockData';


const COLORS = ['#8884d8', '#82ca9d', '#ffc658'];


export default function SalesPanel() {
const [year, setYear] = useState<keyof typeof allYears>(2024);
const [threshold, setThreshold] = useState<number>(0);
const [type, setType] = useState<'line' | 'bar' | 'pie'>('line');


const data = useMemo(() => allYears[year].filter(d => d.value >= threshold), [year, threshold]);


return (
<div className="space-y-4">
<div className="flex items-center justify-between">
<div className="flex gap-3 items-center">
<select value={String(year)} onChange={(e) => setYear(Number(e.target.value) as any)} className="border rounded p-1">
<option value={2024}>2024</option>
<option value={2023}>2023</option>
<option value={2022}>2022</option>
</select>


<FilterInput value={threshold} onChange={setThreshold} />
</div>


<div className="flex gap-2">
<button className={`px-3 py-1 rounded ${type === 'line' ? 'bg-indigo-600 text-white' : 'bg-white border'}`} onClick={() => setType('line')}>Line</button>
<button className={`px-3 py-1 rounded ${type === 'bar' ? 'bg-indigo-600 text-white' : 'bg-white border'}`} onClick={() => setType('bar')}>Bar</button>
<button className={`px-3 py-1 rounded ${type === 'pie' ? 'bg-indigo-600 text-white' : 'bg-white border'}`} onClick={() => setType('pie')}>Pie</button>
</div>
</div>


<ChartContainer title={`Sales ${year}`}>
<ResponsiveContainer width="100%" height="100%">
{type === 'line' && (
<LineChart data={data}>
<CartesianGrid strokeDasharray="3 3" />
<XAxis dataKey="month" />
<YAxis />
<Tooltip />
<Line type="monotone" dataKey="value" stroke="#8884d8" strokeWidth={2} />
</LineChart>
)}


{type === 'bar' && (
<BarChart data={data}>
<CartesianGrid strokeDasharray="3 3" />
<XAxis dataKey="month" />
<YAxis />
<Tooltip />
<Bar dataKey="value" fill="#82ca9d" />
</BarChart>
)}


{type === 'pie' && (
<PieChart>
<Pie data={data} dataKey="value" nameKey="month" outerRadius={80} fill="#8884d8">
{data.map((_, i) => (
<Cell key={i} fill={COLORS[i % COLORS.length]} />
))}
</Pie>
<Tooltip />
</PieChart>
)}
</ResponsiveContainer>
</ChartContainer>
</div>
}