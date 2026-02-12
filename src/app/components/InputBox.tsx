'use client';

import { useThemeMount } from "@/hooks/useThemeMount";

interface ThemedInputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export default function InputBox({ className = '', ...props }: ThemedInputProps) {
    const { theme, mounted } = useThemeMount();
    
    const inputClasses = mounted && theme === 'dark'
      ? `w-[400px] p-4 bg-gray-600 border border-gray-600 placeholder-gray-100 text-white focus:ring-blue-500 focus:border-blue-500 border rounded-xl text-base`
      : `w-[400px] p-4 text-gray-900 border border-gray-500 rounded-xl bg-gray-50 text-base focus:ring-blue-500 focus:border-cyan-500`;

    // Use a base style that works for both themes during hydration
    const baseClasses = 'w-[400px] p-4 border rounded-xl text-base focus:ring-blue-500 bg-gray-50 dark:bg-gray-600 text-gray-900 dark:text-white border-gray-500 dark:border-gray-600 placeholder-gray-700 dark:placeholder-gray-100';
    
    return ( <input className={`${mounted ? inputClasses : baseClasses} ${className}`} {...props} /> );
}