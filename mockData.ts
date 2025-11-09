export type YearSales = {
month: string;
value: number;
};


export const sales2024: YearSales[] = [
{ month: 'Jan', value: 12000 },
{ month: 'Feb', value: 15000 },
{ month: 'Mar', value: 18000 },
{ month: 'Apr', value: 14000 },
{ month: 'May', value: 17000 },
{ month: 'Jun', value: 20000 }
];


export const sales2023: YearSales[] = [
{ month: 'Jan', value: 9000 },
{ month: 'Feb', value: 11000 },
{ month: 'Mar', value: 10000 },
{ month: 'Apr', value: 12000 },
{ month: 'May', value: 13000 },
{ month: 'Jun', value: 12500 }
];


export const sales2022: YearSales[] = [
{ month: 'Jan', value: 7000 },
{ month: 'Feb', value: 8000 },
{ month: 'Mar', value: 9000 },
{ month: 'Apr', value: 7500 },
{ month: 'May', value: 8200 },
{ month: 'Jun', value: 9400 }
];


export const allYears = {
2024: sales2024,
2023: sales2023,
2022: sales2022
};