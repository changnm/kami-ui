import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// rounded-control là radius riêng của theme: khai báo để className="rounded-md" của app đè được nó.
const twMerge = extendTailwindMerge({ extend: { theme: { radius: ['control'] } } });

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
